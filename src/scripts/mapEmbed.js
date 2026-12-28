// ============================================================================
// CLICK-TO-LOAD MAP
// ============================================================================
// The Google Maps iframe in ContactSection waits inside a <template>, so the
// browser makes no request to Google until the visitor presses the button.
// Then the template's content replaces the placeholder. Without JS the button
// is hidden and the "Ver en Google Maps" link next to it does the job.
// ============================================================================
export function initMapEmbed() {
  const frame = document.querySelector("[data-map]");
  const button = frame?.querySelector("[data-map-load]");
  const template = frame?.querySelector("[data-map-template]");
  if (!button || !template) return;

  button.addEventListener("click", () => {
    const map = template.content.cloneNode(true);
    frame.replaceChildren(map);
    // The button that had focus is gone: keep keyboard users in place.
    frame.querySelector("iframe")?.focus({ preventScroll: true });
  });
}
