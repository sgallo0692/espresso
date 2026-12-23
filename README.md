# Pod Scout

[Search 306 Nespresso pods](https://espresso-a6v.pages.dev/) by name, flavor or machine. Each result shows the approximate caffeine in one brew, its serving size and a separate taste intensity rating when available. Pod Scout is an independent guide.

- [Compare the Vertuo, Original and Professional caffeine charts](https://espresso-a6v.pages.dev/nespresso-caffeine-chart/)
- [Check 25 earlier and newer recipes by sleeve weight](https://espresso-a6v.pages.dev/nespresso-caffeine-changes/)
- [Calculate caffeine for a combination of pods](https://espresso-a6v.pages.dev/nespresso-caffeine-calculator/)
- [Download the data with source links](https://espresso-a6v.pages.dev/pod-scout-caffeine.csv)

## About the figures

240 entries have a caffeine value. Unknown amounts are excluded from totals. Serving sizes and coffee weights matter when two sources report different numbers. Each profile links to its references, including [Nespresso](https://www.nespresso.com/tw/en/faq-product-information) and [Alvin Bunk’s capsule charts](https://docs.google.com/spreadsheets/d/1kZJCdTmqQla2ha3DDYyixQDIUuf9wLvt3122akBkhgM/edit#gid=0).

## Updating the site

The repository root is served as a static site. Update `data.js` with the source and brew size, then review the guide text in `tools/build.mjs` and `tools/comparisons.mjs`. Check any affected figures in the phone charts and homepage copy.

Run `node tools/build.mjs` and `node tools/check.mjs` from the repository root. Preview with `python3 -m http.server 8341 --bind 127.0.0.1` at [localhost](http://127.0.0.1:8341/). Commit the generated HTML, CSV and sitemap with the source. Cloudflare Pages publishes the main branch.
