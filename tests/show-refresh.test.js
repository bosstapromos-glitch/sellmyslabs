import test from "node:test";
import assert from "node:assert/strict";
import { importCalendar, SOURCE } from "../lib/show-import";
import { readSnapshot, writeSnapshot } from "../lib/show-store";
import { fetchCalendar, refreshDirectory } from "../lib/show-refresh";
import { combineShowSources } from "../lib/card-shows";

const today = "2027-01-01";
const first = "Friday, January 1, 2027";
const last = "Friday, January 15, 2027";
function calendar(count = 30) {
  const rows = Array.from({length: count}, (_, i) => `
    <div class="carousel-item">
      <br><strong><a href="CardShows.cfm?MODE=VIEW&amp;ID=${i+1}">Trade &amp; Collect</a></strong><br><br>
      ${i === 0 ? first : last}<br>${i ? '<i class="fa-clock"></i> 9 AM<br>' : ""}
      <i class="fa-location-dot"></i> Hall<br>Boise, ID, United States
    </div>`);
  return '<div id="carouselShows"><div class="carousel-inner">' + rows.join("") + '</div></div>';
}
const html = calendar();
const history = {id: "30-2026-12-30", title: "Past", date:"2026-12-30"};
const previous = {
  fetchedAt: "2026-12-31", coverageThrough: "2027-01-14",
  shows: [history, {id:"canceled", date: today, title:"Old"},
    {id:"1-" + today, date:today, title:"Trade & Collect", location:"Boise, ID, United States",
      venue:"Hall", website:"https://organizer.example/"}],
};

test("calendar advances, archives past dates, removes cancellations and preserves only matching links", () => {
  const data = importCalendar(html, today, previous);
  assert.equal(data.shows.length, 31);
  assert.equal(data.coverageThrough, "2027-01-15");
  assert.equal(data.shows[0], history);
  assert.equal(data.shows[1].website,"https://organizer.example/");
  assert.equal(data.shows[1].time, "");
  assert.equal(data.shows[2].time, "9 AM");
  assert.equal(data.shows[2].state, "Idaho");
  assert.equal(data.shows[2].url, SOURCE + "?MODE=VIEW&ID=2");
  assert.ok(!data.shows.some(s => s.id === "canceled"));
  assert.ok(!importCalendar(html.replace("Hall","Park"), today, previous).shows[1].website);
  assert.equal(combineShowSources({shows:[], importedOn:null},data).shows.length,31);
});

test("incomplete, duplicated, untrusted, stale or implausibly sparse data never reaches storage", async () => {
  let writes = 0;
  for (const page of ["", html.slice(0,-6), calendar(3), html.replace("ID=3","ID=2"),
      html.replace("CardShows.cfm","https://example.org/CardShows.cfm"),
      html.replace("Hall","<script>bad()</script>"), html.replace(first,"invalid"),
      html.replaceAll(last,first), html.replace(first,"Friday, December 25, 2026")]) {
    await assert.rejects(refreshDirectory("fixture", {
      today, read: async () => ({snapshot:previous}), scrape: async () => page, write: async () => writes++,
    }));
  }
  assert.equal(writes,0);
  assert.throws(() => importCalendar(html, today, {...previous, fetchedAt:"2027-01-02"}));
  assert.throws(() => importCalendar(html, today, {...previous, shows: Array.from({length: 80},
    (_,i)=>({id:String(i),date:today}))}));
});

test("only the fixed public page is requested from Firecrawl and upstream errors fail closed", async () => {
  const value = await fetchCalendar("fixture", async (url, config) => {
    assert.equal(url,"https://api.firecrawl.dev/v2/scrape");
    assert.equal(config.redirect,"error");
    assert.equal(config.headers.Authorization,"Bearer fixture");
    assert.deepEqual(JSON.parse(config.body),{url:SOURCE,formats:["rawHtml"],onlyMainContent:false,maxAge:0,timeout:35000});
    return Response.json({success:true,data:{rawHtml:html,metadata:{statusCode:200}}});
  });
  assert.equal(value,html);
  await assert.rejects(fetchCalendar("fixture", async () => new Response("private error",{status:429})), /Show source unavailable/);
  await assert.rejects(fetchCalendar("fixture", async () => Response.json({success:true,data:{metadata:{statusCode:403}}})));
});

test("the private snapshot round trips, rejects corruption and uses conditional writes", async () => {
  const data = importCalendar(html,today,previous);
  const initial = await readSnapshot(async () => null);
  assert.equal(initial.etag,null);
  let bytes;
  await writeSnapshot(data,null,async (path, body, opts) => {
    assert.equal(path,"directory/tcdb-v1.json.gz");
    assert.equal(opts.access,"private");
    assert.equal(opts.allowOverwrite,false);
    bytes = body;
  });
  const saved = await readSnapshot(async (path, opts) => {
    assert.equal(opts.useCache,false);
    assert.equal(opts.access,"private");
    return {statusCode:200,blob:{etag:"version",size:bytes.length},stream:new Response(bytes).body};
  });
  assert.deepEqual(saved.snapshot,data);
  assert.equal(saved.storedDay,today);
  await assert.rejects(writeSnapshot(data,saved.etag,async (_,body,opts)=>{
    assert.equal(opts.ifMatch,"version");
    throw Error("conflict");
  }),/conflict/);
  await assert.rejects(readSnapshot(async () => ({statusCode:200,blob:{etag:"v",size:1},stream:new Response("x").body})));
});

test("reruns skip the source after publishing and storage outages fail before scraping", async () => {
  let state = { snapshot:previous, etag:"v1" }, requests = 0;
  const deps = { today, read:async()=>state, scrape:async()=>{requests++;return html;},
    write:async (snapshot,etag)=>{
      assert.equal(etag,"v1");
      state = {snapshot,etag:"v2",storedDay:today};
    }};
  for(let i=0;i<2;i++)
    assert.deepEqual(await refreshDirectory("fixture",deps),{through:"2027-01-15",days:14,needsRefresh:false});
  await assert.rejects(refreshDirectory("fixture",{...deps,read:async()=>{throw Error("offline");}}));
  assert.equal(requests,1);
});
