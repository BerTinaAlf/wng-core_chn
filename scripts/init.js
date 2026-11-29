const MODULE_ID = "wng-core_chn";

Hooks.once("babele.init", babele => {
  babele.register({
    module: MODULE_ID,
    dir: "translation/cn",
    lang: "cn"
  });
});
