const MODULE_ID = "wng-core_chn";
const ITEMS_PACK = "wng-core.items";

Hooks.once("babele.init", babele => {
  babele.register({
    module: MODULE_ID,
    dir: "translation/cn",
    lang: "cn"
  });
  babele.registerConverters({
    wngCoreChinesePotency(value, translations) {
      if (!translations) return value;
      const entries = Array.isArray(value) ? value : value?.list;
      if (!Array.isArray(entries)) return value;
      const list = entries.map((entry, index) => {
        const description = translations[index];
        return typeof description === "string" ? { ...entry, description } : entry;
      });
      return Array.isArray(value) ? list : { ...value, list };
    }
  });
});

Hooks.once("ready", () => {
  if (game.i18n.lang !== "cn") return;

  const config = game.wng?.config;
  const tooltips = game.i18n.translations.WNG_CORE_CHN?.Tooltips;
  if (!config || !tooltips) return;

  for (const [field, translations] of Object.entries(tooltips)) {
    if (config[field]) Object.assign(config[field], translations);
  }
});

// Keyword names double as identifiers in W&G's lookups and actor automation.
Hooks.on("renderCompendium", (app, html) => {
  if (game.i18n.lang !== "cn" || app.collection?.collection !== ITEMS_PACK) return;

  for (const row of html.querySelectorAll("[data-entry-id]")) {
    const key = `WNG_CORE_CHN.KeywordLabels.${row.dataset.entryId}`;
    if (!game.i18n.has(key, false)) continue;

    const label = row.querySelector(".entry-name");
    if (!label) continue;
    const originalName = app.collection.index.get(row.dataset.entryId)?.name;
    label.textContent = game.i18n.localize(key);
    if (originalName) label.title = originalName;
  }
});
