// ============================================================================
// COPYRIGHT YEAR
// ============================================================================
// The footer year is written at build time. The site is static, so without a
// new deploy it would stay on the old year after January 1st: the browser
// moves it forward when needed (never back, in case a visitor's clock is
// wrong). Chile's time zone in both places - GitHub builds run in UTC, which
// is already in the new year hours before Osorno.
// ============================================================================
export const currentYear = () =>
  Number(new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "America/Santiago" }).format(new Date()));

export function initCopyrightYear() {
  const el = document.querySelector("[data-copyright-year]");
  if (el && currentYear() > Number(el.textContent)) el.textContent = String(currentYear());
}
