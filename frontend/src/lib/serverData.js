// Blog and portfolio content that server.js put into the page, so it is in the HTML and shows without a loading spinner.
// On the server it is set just before each render; in the browser it is read from a <script> tag in the page.
let current = null;
export const setServerData = (data) => { current = data; };

export function serverData(key) {
  if (typeof window === "undefined") return current?.[key];
  if (!current) {
    try { current = JSON.parse(document.getElementById("page-data")?.textContent || "{}"); } catch { current = {}; }
  }
  return current[key];
}
