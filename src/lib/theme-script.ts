export const THEME_KEY = "bonatech:theme";
/** Runs before the first paint, so the page never flashes in the wrong theme. Follows the device until the visitor chooses. */
export const THEME_SCRIPT = `(function(){var t;try{t=localStorage.getItem("${THEME_KEY}")}catch(e){}if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=t})()`;

