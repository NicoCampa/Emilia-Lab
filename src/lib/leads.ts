export const criteria = {
  buy: "Buyer wants to buy a property.",
  rent: "Potential tenant looking for a rental.",
  sell: "Owner wants to sell a property.",
  review: "Other, missing information, conflicting or unclear intent.",
};
export type Intent = keyof typeof criteria;
export function localIntent(text: string): Intent {
  const intents: Intent[] = [];
  if (
    /\b(compr(?:are|erei|o|iamo|a)|acquist\w*|buy\w*|purchas\w*)\b/i.test(text)
  )
    intents.push("buy");
  if (/\b(affitt\w*|locazione|rent\w*|lease)\b/i.test(text))
    intents.push("rent");
  if (/\b(vend\w*|sell\w*|valuation|valutazione)\b/i.test(text))
    intents.push("sell");
  return intents.length === 1 &&
    !/\b(no|non|not|don.t|senza|without)\b/i.test(text)
    ? intents[0]
    : "review";
}
export function readDecision(answer: unknown) {
  if (
    !answer ||
    typeof answer !== "object" ||
    !("choice" in answer) ||
    !("confidence" in answer) ||
    typeof answer.choice !== "string" ||
    !Object.hasOwn(criteria, answer.choice) ||
    typeof answer.confidence !== "number" ||
    !Number.isFinite(answer.confidence) ||
    answer.confidence < 0 ||
    answer.confidence > 1
  )
    throw Error("Invalid choice");
  return {
    intent:
      answer.confidence < 0.8 ? ("review" as const) : (answer.choice as Intent),
    confidence: answer.confidence,
  };
}
