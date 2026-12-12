import { CATEGORIES, GRADERS, ITEM_TYPES } from "./site";

export const DRAFT_KEY = "sms-request-draft-v2";
export const emptyCard = () => ({
  itemType: "",
  condition: "",
  name: "",
  category: "",
  grader: "",
  grade: "",
  cert: "",
  quantity: 1,
  asking: "",
});
export const emptyDraft = () => ({
  id: "",
  saleMethod: "direct",
  name: "",
  email: "",
  phone: "",
  contactPreference: "",
  notes: "",
  askingTotal: "",
  cards: [emptyCard()],
  consent: false,
  website: "",
});
const text = (value, limit) =>
  typeof value === "string" ? value.slice(0, limit) : "";

// Drafts may be incomplete, old, or corrupted. Never trust browser storage as form state.
export function restoreDraft(raw, makeId) {
  let saved;
  try {
    saved = JSON.parse(raw);
  } catch {
    saved = null;
  }
  if (!saved || typeof saved !== "object" || Array.isArray(saved))
    return { ...emptyDraft(), id: makeId() };
  const cards = Array.isArray(saved.cards)
    ? saved.cards
        .slice(0, 50)
        .filter((c) => c && typeof c === "object" && !Array.isArray(c))
        .map((c) => ({
          ...emptyCard(),
          itemType: ITEM_TYPES.includes(c.itemType)
            ? c.itemType
            : c.itemType === undefined
              ? "Graded card"
              : "",
          category: CATEGORIES.includes(c.category) ? c.category : "",
          grader: GRADERS.includes(c.grader) ? c.grader : "",
          name: text(c.name, 180),
          condition: text(c.condition, 500),
          grade: text(c.grade, 30),
          cert: text(c.cert, 80),
          asking: text(c.asking, 20),
          quantity:
            c.quantity === ""
              ? ""
              : Number.isInteger(Number(c.quantity)) &&
                  Number(c.quantity) > 0 &&
                  Number(c.quantity) <= 10000
                ? Number(c.quantity)
                : 1,
        }))
    : [];
  return {
    ...emptyDraft(),
    id:
      typeof saved.id === "string" &&
      /^[a-f\d]{8}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{12}$/i.test(
        saved.id,
      )
        ? saved.id
        : makeId(),
    saleMethod: saved.saleMethod === "consignment" ? "consignment" : "direct",
    name: text(saved.name, 120),
    email: text(saved.email, 254),
    phone: text(saved.phone, 40),
    contactPreference: ["call", "text", "email"].includes(
      saved.contactPreference,
    )
      ? saved.contactPreference
      : "",
    notes: text(saved.notes, 4000),
    askingTotal: text(saved.askingTotal, 20),
    cards: cards.length ? cards : [emptyCard()],
  };
}

export const hasDraftContent = (draft) =>
  Boolean(
    draft.saleMethod === "consignment" ||
      draft.name ||
      draft.email ||
      draft.phone ||
      draft.contactPreference ||
      draft.notes ||
      draft.askingTotal ||
      draft.cards.some(
        (c) =>
          c.itemType ||
          c.category ||
          c.name ||
          c.grade ||
          c.cert ||
          c.asking ||
          c.condition,
      ),
  );

// A method-only visit is different from a collection the seller has started.
export function hasCollectionDetails(draft, photoCount = 0) {
  return photoCount > 0 || draft.cards.length > 1 ||
    draft.cards.some(card => card.quantity !== 1) ||
    hasDraftContent({ ...draft, saleMethod: "direct" });
}

export function initialSaleMethod(draft, method, photoCount) {
  if (!["direct", "consignment"].includes(method) || hasCollectionDetails(draft, photoCount))
    return draft.saleMethod;
  return method;
}
