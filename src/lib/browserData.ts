export const languageStorageKey = "emilia-language:remembered";
export const previousLanguageStorageKey = "emilia-language";
export const progressStorageKey = "emilia-learning:remembered";
export const previousProgressStorageKey = "emilia-learning:v1";
export const progressStorageEvent = "emilia-learning-change";

export function forgetLanguage() {
  localStorage.removeItem(languageStorageKey);
  localStorage.removeItem(previousLanguageStorageKey);
}
