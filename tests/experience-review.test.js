import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { PGlite } from "@electric-sql/pglite";
import { emptyDraft, initialSaleMethod, hasCollectionDetails } from "../lib/draft";
import { pendingApproval } from "../lib/customer-records";
import { INBOX_SQL, inboxLabel } from "../lib/inbox";

test("explicit sale links respect populated collections, even photo-only drafts", () => {
  const draft = { ...emptyDraft(), saleMethod: "consignment" };
  assert.equal(hasCollectionDetails(draft), false);
  assert.equal(initialSaleMethod(draft, "direct", 0), "direct");
  assert.equal(initialSaleMethod(draft, "other", 0), "consignment");
  assert.equal(initialSaleMethod(draft, "direct", 1), "consignment");
  draft.cards[0].quantity = 3;
  assert.equal(initialSaleMethod(draft, "direct", 0), "consignment");
  draft.cards[0].quantity = 1;
  draft.cards[0].cert = "1234";
  assert.equal(initialSaleMethod(draft, "direct", 0), "consignment");
  assert.equal(initialSaleMethod(emptyDraft(), "consignment", 0), "consignment");
});

test("email state never replaces a seller decision or consignment status", () => {
  for (const status of ["Counter received", "Seller declined", "Paid", "Agreed", "Closed"]) {
    assert.equal(inboxLabel({status, offer_email_status: "sent"}), status);
  }
  assert.equal(inboxLabel({status: "New", sale_method: "consignment", offer_email_status: "sent"}), "New");
  assert.equal(inboxLabel({status: "New", offer_email_status: "pending"}), "Offer queued");
  assert.equal(inboxLabel({status: "Reviewing", offer_email_status: "sending"}), "Sending offer");
});

test("inbox only shows current matching email, without sending private data to the list", async () => {
  const db = new PGlite();
  try {
    await db.exec(await readFile(new URL("../scripts/schema.sql", import.meta.url), "utf8"));
    const id = randomUUID();
    await db.query(`INSERT INTO submissions (id,seller_name,email,cards,offer,offer_version)
      VALUES ($1,'Sample','a@example.com','[]',40,2),($2,'Other','b@example.com','[]',NULL,0)`, [id,randomUUID()]);
    await db.query(`INSERT INTO offer_emails (id,submission_id,version,amount,payload,status)
      VALUES ($2,$1,1,40,'{}','failed'), ($3,$1,2,40,'{}','sent')`, [id,randomUUID(),randomUUID()]);
    const current = async () => {
      const {rows} = await db.query(INBOX_SQL);
      assert.equal(rows.length, 2);
      assert.equal(inboxLabel(rows.find(row => row.id !== id)), "New");
      return rows.find(row => row.id === id);
    };
    const row = await current();
    assert.equal(row.status, "New");
    assert.equal(inboxLabel(row), "Offer sent");
    for (const key of ["email","offer","payload","provider_id","internal_notes"]) assert.ok(!(key in row));
    await db.exec("UPDATE offer_emails SET status='sending', locked_until=now()-interval '1 minute' WHERE version=2");
    assert.equal(inboxLabel(await current()), "Email failed");
    await db.exec("UPDATE submissions SET offer=55 WHERE offer_version=2");
    assert.equal(inboxLabel(await current()), "New");
  } finally {
    await db.close();
  }
});

test("the seller shortcut only points to an open, unanswered approval", () => {
  const approval = { isCurrent: true, url: "/example" };
  const request = { stage: "Buyer offer ready to review", consignmentApprovals: [approval] };
  assert.equal(pendingApproval(request), approval);
  assert.equal(pendingApproval({...request, closed: true}), null);
  assert.equal(pendingApproval({...request, stage: "Payment sent"}), null);
  for (const fields of [{isCurrent:false}, {acceptedAt:"date"}, {respondedAt:"date"}, {url:null}]) {
    assert.equal(pendingApproval({...request, consignmentApprovals:[{...approval,...fields}]}), null);
  }
});
