// Treat punctuation as boundaries without relying on ASCII-only \b.
function words(text: string) {
  return text
    .toLowerCase()
    .normalize("NFC")
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    .trim();
}

export function matchesTerm(text: string, terms: string[]) {
  const haystack = " " + words(text) + " ";
  return terms.some((term) => {
    const needle = words(term);
    return needle.length > 0 && haystack.includes(" " + needle + " ");
  });
}
