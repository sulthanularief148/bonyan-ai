/** Opens the assistant from anywhere on the page, with a question if there is one. */
export const ASK = "bonatech:ask";
export const ask = (question = "") => window.dispatchEvent(new CustomEvent(ASK, { detail: question }));
