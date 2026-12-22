# Xuliang Yu

Academic homepage of Xuliang Yu, Zhejiang University.

**Website:** https://dingdongd.github.io/

## Features

Explore a sunny pixel town with the arrow keys, WASD, or touch. Walk to a door or select a building to read the corresponding section, and press Escape to return. The navigation and scrolling page also provide direct access to the complete academic profile.

English-only profile with Times New Roman typography, light / dark themes, searchable publications, research experience, open-source projects and responsive / print layouts. This static site has no build dependencies. GitHub Pages serves the main branch root.

## Meadow encounters

Walk north or south through tall grass, or use **Explore grass**. Direct trips to buildings skip battles. Choose an elemental move (1), Soft Strike (2) or a Field Ball (3). Soft Strike keeps the wild pet at 1 HP or more. A Field Ball always catches a pet at 25 HP or less. Escape returns to town.

**My pets** lets you switch partners. The collection and selected partner are saved locally in this browser. No account is required. The encounter rules and original sprite art are in meadow.js and meadow-art.js.

## Visitor map

The [visitor map](https://dingdongd.github.io/#visitors) uses a local pixel map and public [Abacus](https://v2.jasoncameron.dev/abacus/) counters. Each visible homepage load on the production domain increments the total and a daily counter in Hangzhou time. In-page navigation does not add views. Browsers requesting Do Not Track or Global Privacy Control read counts without increasing page views. These are approximate page loads. Public counters can be inflated, blocked or unavailable.

Read a daily count at `https://abacus.jasoncameron.dev/get/dingdongd.github.io/atlas-v1-day-YYYY-MM-DD`. The total uses `atlas-v1-views`. No historical traffic was imported. Only visits after deployment can be counted.

Selecting **Find my flag** contacts [Country.is](https://country.is/) for the visitor's public IP and approximate country or region. The address stays in memory on the page and is masked by default. Selecting **Add stamp** separately increments the corresponding public continent count. The page sends no raw IP, country, city or device identifier in the counter key. Network services receive the source IP of requests they serve.

The land outline comes from [Natural Earth via World Atlas](https://github.com/topojson/world-atlas). The private star uses [approximate country centers](https://github.com/google/dspl/blob/master/samples/google/canonical/countries.csv) positioned on a stylized map. No GPS permissions are needed.

## Update content

- content.js: publications, publisher PDF URLs, education, experience and projects.
- index.html: biography, research focus and page structure.
- YuXuliang_CV_EN.pdf: English CV linked from the profile and the town's Home window.
- style.css: layout and themes.
- town.js: original player sprite, navigation, collision grid and building dialogs.
- app.js: theme switch, publication search and filtering.

## RKNN-HilbertFlow

The [3D demo](hilbertflow.html) adapts [RKNN-HilbertFlow](https://github.com/DingdongD/RKNN-HilbertFlow/tree/aa209c179dabfdaa70fc5cff04375ae6e3905de8). The project license is included in the demo and preview source. The lazy-loaded office.js preview renders a subset of Office 29 using replayed selections and partition updates. The full demo includes three S3DIS scenes, saved segmentation predictions and recorded RK3588 measurements. It runs locally in the browser without a live inference service.

## Publication archive

Edit the `publications` array in `content.js`. Set `year` to the conference edition or journal publication year, even if the acceptance arrived earlier. The archive builds its year filters, counts and date range from these records. It sorts years newest first, preserves the order of entries within each year and labels future years as Upcoming.

Link to a single year with [2026 publications](https://dingdongd.github.io/?year=2026#publications). When changing the data, update the version of `content.js` in `index.html` so returning visitors receive the new file.

## Publication links

Publication entries link to external sources including IEEE Xplore, ACM Digital Library, ACL Anthology and OpenReview. The repository hosts no paper PDFs.

CurveExit (AAAI 2027) is marked PDF pending publication until an official publisher link is available.

HIMAS is listed in the ICCAD 2026 conference program. Its supplied manuscript DOI, 10.1145/3831252.3833960, returned DOI Not Found when checked on 2026-12-08. The entry is marked PDF pending publication, with a conference-program link, until a working publisher link is available.

DentalVoice author position follows the final ACL publication record (third author). Other author roles follow the supplied CV.
