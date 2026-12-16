# FuelPilot site: page backlog

Written 2026-12-10 from a research session. The weekly page task reads this file, builds the next
unticked item whose facts it can verify, and ticks it off. Items marked [UNVERIFIED] in the source
notes must be checked against a primary source before they are published.

## Rules
- One page a week at most. A page whose data cannot be confirmed slips a week.
- Every data row needs a source link and a "checked" date. No vehicle specs, tax rates or rules from memory.
- No HERE prices or other in-app price data on the website until HERE agrees in writing.
- Competitor prices are re-read from the vendor's own page on the day of publishing.
- No invented users, reviews, savings figures or statistics.
- Pages that name a competitor or state a legal rule go on a branch with a pull request, not straight to main.

## Done (2026-12-10)
- [x] /tools/gas-vs-diesel-towing-cost-calculator/
- [x] /tools/rv-fuel-cost-calculator/
- [x] /tools/cargo-van-cost-per-mile-calculator/
- [x] /tools/fuel-stops-calculator/

## Waiting on David
- [ ] /rv-friendly-gas-stations/ directory (needs his hand-checked RV-lane station list)

## Twelve-week calendar


Each item is a body file in `_build/pages/`, an entry in `SITE`, a build, and one commit. Week 1 also carries the build changes in 2.3. Every Monday: refresh EIA prices, rebuild data pages, ping IndexNow. Titles get " | FuelPilot" appended.

| Week of | URL | Page title |
|---|---|---|
| Dec 14 | `/tools/u-haul-gas-calculator/` | U-Haul gas cost calculator: 10, 15, 20 and 26 ft trucks (DONE 2026-12-10) |
| | `/blog/irs-mileage-rate-2027/` | IRS mileage rate 2027: the rate, a calculator and what fuel alone costs (waiting: the IRS had not announced the 2027 rate on 2026-12-10) |
| | `/rv-friendly-gas-stations/` | Gas stations with RV lanes: the hand-checked list by state and interstate |
| Dec 21 | `/rv-friendly-gas-stations/i-75/` | RV-friendly gas stations on I-75, Michigan to Florida |
| | `/rv-friendly-gas-stations/i-95/` | RV-friendly gas stations on I-95, Maine to Florida |
| | `/ifta/due-dates-2027/` | IFTA due dates 2027: the Q4 return is due February 1 (DONE 2026-12-10) |
| Dec 28 | `/ifta/rates/2027-q1/` | IFTA fuel tax rates, 1st quarter 2027: every state and what changed |
| | `/data/fuel-tax-changes-january-2027/` | Fuel taxes that changed on January 1, 2027, state by state |
| | `/range/ram-2500/` | Ram 2500 fuel tank size and towing range, 2017 to 2027 |
| Jan 4 | `/range/ford-super-duty/` | Ford F-250 and F-350 fuel tank size and towing range, 2017 to 2027 |
| | `/tools/ifta-calculator/` | Free IFTA calculator: tax by state from your miles and gallons |
| | `/data/gas-vs-diesel-towing-cost/` | Gas or diesel: what towing costs per mile this week |
| Jan 11 | `/weigh-stations/rvs/` | Do RVs have to stop at weigh stations? All 50 states |
| | `/moving-trucks/u-haul-26-ft/` | 26 ft U-Haul: MPG, gas tank size, range and fill-up cost |
| | `/tools/rv-fuel-cost-calculator/` | RV fuel cost calculator: Class A, B, C and towables |
| Jan 18 | `/range/chevy-silverado-2500hd/` | Silverado and Sierra 2500HD fuel tank size and towing range |
| | `/blog/does-u-haul-take-diesel/` | Does a U-Haul take diesel or regular gas? Every size, plus Penske and Budget (DONE 2026-12-10) |
| | `/blog/best-apps-for-hot-shot-trucking/` | The best apps for hot shot trucking in 2027 |
| Jan 25 | `/ifta/trip-sheet/` | Free IFTA mileage and fuel trip sheet: Excel, Google Sheets, PDF |
| | `/blog/diesel-discount-apps-and-cards/` | Mudflap vs Open Roads vs Upside vs GasBuddy: diesel discounts for pickups and RVs |
| | `/weigh-stations/u-haul/` | Do U-Hauls have to stop at weigh stations? State by state |
| Feb 1 | `/data/longest-gaps-between-gas-stations/` | The longest stretches without gas on US interstates |
| | `/range/rv/` | How far can an RV go on a tank? Class A, B and C by chassis |
| | `/rv-friendly-gas-stations/by-chain/` | Which Pilot, Flying J and Love's have RV lanes? |
| Feb 8 | `/interstates/i-75/` | I-75 fuel guide: fuel tax by state, long gaps and RV lanes |
| | `/interstates/i-95/` | I-95 fuel guide: fuel tax by state, long gaps and RV lanes |
| | `/fuel-tax/` | Gas and diesel tax by state, 2027 |
| Feb 15 | `/tools/cargo-van-cost-per-mile-calculator/` | Cargo van and Sprinter cost per mile calculator |
| | `/range/ford-f-150/` | Ford F-150 fuel tank size, towing MPG and towing range by engine |
| | `/weigh-stations/florida/`, `/california/`, `/georgia/`, `/texas/` | Weigh station rules in [State]: RVs, U-Hauls and hot shots |
| Feb 22 | `/fuel-stop-planner/` | Fuel stop planner: gas and diesel stops planned for the whole trip (DONE 2026-12-16) |
| | `/moving-trucks/` plus `/u-haul-20-ft/`, `/u-haul-15-ft/` | Moving truck gas mileage: U-Haul vs Penske vs Budget (hub); [size] U-Haul: MPG, tank size and range |
| | `/blog/is-trucker-path-worth-it/` | Is Trucker Path worth it? What each plan costs in 2027 |
| Mar 1 | `/interstates/i-80/` | I-80 fuel guide: truck stops, fuel tax by state and long gaps |
| | `/data/towing-cost-index/` | FuelPilot Towing Cost Index: cost per 100 miles by rig and region |
| | `/routes/florida-to-michigan/`, `/florida-to-ontario/`, `/florida-to-new-york/`, `/arizona-to-minnesota/` | [A] to [B] fuel cost: car, towing and motorhome |

Backlog for weeks 13 to 24: targets 34, 39, 44 to 50 from the list; remaining weigh-station states; `/ifta/rates/2027-q2/` (late March); Memorial Day and hurricane pieces (May); RV-lane state pages.

Rules for the agent: no page ships without a source link per data row and a "checked" date; competitor prices are re-read from the vendor's page on the day of publishing; a page whose data cannot be confirmed slips a week.



## The 50 page targets


Odds: H = likely top 5 within 3 to 6 months if done well, M = top 10 plausible, L = long tail and AI answers only.

**Template D: RV-lane directory (unique data)**

| # | URL | Odds | Data needed |
|---|---|---|---|
| 1 | `/rv-friendly-gas-stations/i-75/` | H | David's list, exit numbers, verified dates |
| 2 | `/rv-friendly-gas-stations/i-95/` | H | Same |
| 4 | `/rv-friendly-gas-stations/` (hub: by state, by interstate, how the list is checked) | H | Same |
| 11 | `/rv-friendly-gas-stations/by-chain/` (Pilot, Flying J, Love's, Buc-ee's policy) | H | List plus each chain's published policy, quoted and linked |
| 27 | `/rv-friendly-gas-stations/florida/` (then any state with 10+ stations) | M | Same |
| 39 | `/blog/truck-stops-with-rv-dump-stations/` | M-L | Chain pages; OSM `amenity=sanitary_dump_station` |

**Template A: calculators**

| # | URL | Odds | Data needed |
|---|---|---|---|
| 3 | `/tools/u-haul-gas-calculator/` | H | U-Haul's published tank and MPG per size; EIA gas price |
| 10 | `/tools/rv-fuel-cost-calculator/` | M | MPG ranges by class with sources |
| 13 | `/tools/ifta-calculator/` | M | IFTA quarterly matrix |
| 29 | `/tools/cargo-van-cost-per-mile-calculator/` | H | Reuse hot shot calculator with van defaults |
| 45 | `/tools/diesel-cost-per-mile-calculator/` (gas vs diesel) | M-L | EIA prices |

**Template B: rental trucks**

| # | URL | Odds | Data needed |
|---|---|---|---|
| 9 | `/moving-trucks/u-haul-26-ft/` | H | uhaul.com specs; clearance; fuel type |
| 14 | `/blog/does-u-haul-take-diesel/` | H | U-Haul, Penske, Budget fuel type by size |
| 32 | `/moving-trucks/u-haul-20-ft/` | H | Same |
| 33 | `/moving-trucks/u-haul-15-ft/` | H | Same |
| 43 | `/moving-trucks/` (U-Haul vs Penske vs Budget MPG and tank table) | M | All three companies' pages |
| 44 | `/moving-trucks/penske-26-ft/` | M | Penske specs |

**Template C: tank size and range**

| # | URL | Odds | Data needed |
|---|---|---|---|
| 7 | `/range/ram-2500/` | H | Ram spec sheets by year, cab, bed, engine; 2 or 3 cited tow tests |
| 8 | `/range/ford-super-duty/` (F-250 and F-350) | H | Ford spec sheets |
| 19 | `/range/chevy-silverado-2500hd/` (with Sierra) | H | GM spec sheets |
| 20 | `/range/rv/` (Class A, B, C by chassis) | M | Chassis maker tank sizes |
| 28 | `/range/ford-f-150/` | M | fueleconomy.gov plus Ford tank options |
| 47 | `/range/semi-truck/` (full, half, quarter tank) | M | Pure math table |
| 48 | `/range/ram-1500/` | M-L | fueleconomy.gov plus Ram |
| 49 | `/range/toyota-tundra/` | M-L | fueleconomy.gov plus Toyota |

**Template E: weigh-station rules**

| # | URL | Odds | Data needed |
|---|---|---|---|
| 6 | `/weigh-stations/rvs/` (50-state table) | M-H | Each state's statute or DOT page, cited per row |
| 18 | `/weigh-stations/u-haul/` | H | Same table, rental-truck column |
| 26 | `/weigh-stations/hot-shots/` (with IFTA and DOT-number thresholds) | M-H | Same table plus federal thresholds |
| 30 | `/weigh-stations/florida/` | M | Statute text; agricultural inspection stations note |
| 37 | `/weigh-stations/california/` | M | Same |
| 38 | `/weigh-stations/georgia/` | M | Same |

**Template F: IFTA, tax, mileage**

| # | URL | Odds | Data needed |
|---|---|---|---|
| 5 | `/ifta/rates/2027-q1/` | M-H | IFTA matrix Q1 2027 and Q4 2026 |
| 12 | `/ifta/due-dates-2027/` | M-H | IFTA rules; calendar |
| 21 | `/ifta/trip-sheet/` (Excel, Sheets, PDF download) | M | None beyond the template |
| 36 | `/fuel-tax/` (gas and diesel tax by state 2027) | L-M | IFTA matrix; EIA state tax table |
| 41 | `/blog/irs-mileage-rate-2027/` | L | IRS notice. Timing is the only edge |
| 46 | `/ifta/how-to-file/texas/` (then GA, IL, CA, PA, NJ) | M | State comptroller instructions |

**Template G: interstate fuel guides**

| # | URL | Odds | Data needed |
|---|---|---|---|
| 24 | `/interstates/i-75/` | M | Miles per state, state taxes, gaps, RV-lane stations |
| 25 | `/interstates/i-95/` | M | Same |
| 42 | `/interstates/i-80/` | L-M | Same plus truck-stop counts |

**Template H: comparisons**

| # | URL | Odds | Data needed |
|---|---|---|---|
| 16 | `/blog/best-apps-for-hot-shot-trucking/` | H | Current prices from each vendor |
| 22 | `/blog/diesel-discount-apps-and-cards/` (Mudflap, Open Roads, Upside, GasBuddy) | M | Vendor terms |
| 31 | `/blog/is-trucker-path-worth-it/` | M | Trucker Path plan prices |
| 50 | `/blog/gasbuddy-alternatives/` | M-L | Vendor facts |

**Template I: data studies (also the PR assets)**

| # | URL | Odds | Data needed |
|---|---|---|---|
| 15 | `/data/longest-gaps-between-gas-stations/` | M-H | OSM fuel stations and interstate exits |
| 17 | `/data/gas-vs-diesel-towing-cost/` (weekly) | M | EIA weekly; cited MPG pairs |
| 23 | `/data/fuel-tax-changes-january-2027/` | M-H | IFTA matrix diff |
| 34 | `/data/state-line-fuel-tax-gaps/` | M | IFTA matrix; state adjacency |
| 40 | `/data/towing-cost-index/` (weekly, by region) | M | EIA weekly PADD prices |

**Template J: product-intent landing page**

| # | URL | Odds | Data needed |
|---|---|---|---|
| 35 | `/fuel-stop-planner/` (covers "gas stop planner for road trip", "rv fuel stop planner", "cheap gas route planner") | M-L | None. The home page and `/towing/` do not use these exact phrases in title or H1 [REPO] |



## Data sources and licences


| Source | Gives | Licence and limits | Status |
|---|---|---|---|
| EIA Weekly Gasoline and Diesel Fuel Update, and the EIA open data API (`eia.gov/petroleum/gasdiesel/`, `eia.gov/opendata/`) | Weekly retail gas for US, PADD regions, a handful of states and cities; diesel for US, PADD regions and California only | US government work, free reuse with credit; free API key | [MK] UNVERIFIED today. The site already uses it weekly [REPO] |
| IRS standard mileage rates (`irs.gov/tax-professionals/standard-mileage-rates`) | Annual rate | Public domain | [MK]; 2026 rate 72.5 cents is on the site [REPO] |
| IFTA, Inc. tax rate matrix (`iftach.org`) | Per-jurisdiction rate by fuel type, each quarter, with surcharges | Rates are facts; site terms not read | [MK] UNVERIFIED |
| fueleconomy.gov downloads and web services | MPG for light-duty vehicles since 1984 | Public domain. **No vehicles over 8,500 lb GVWR (F-250, Ram 2500, Silverado 2500), no motorhomes, no tank-size field** | [MK] UNVERIFIED; fetch was blocked |
| Manufacturer spec sheets and owner manuals | Tank size by year, cab, bed, engine | Facts are not copyrightable; cite and link, do not copy layouts | Build-time lookup |
| The app's own tank-size database | Tank sizes for common trucks, vans, semis | First-party, if its source allows reuse | [MEM] requested Nov 27; not in my Nov 24 repo copy. Ask |
| OpenStreetMap via Overpass or QLever | Fuel stations, interstate exits, dump stations, weigh stations | ODbL: credit "© OpenStreetMap contributors"; tables and maps made from it can carry any licence, a re-published database must stay ODbL | [REPO]: app already imports weigh stations this way. That file has 1,508 points, only 67 named, and includes vet scales and grain scales, so it is **not** directory-ready |
| BTS National Transportation Atlas Database (`geodata.bts.gov`) | Truck stop parking locations and space counts | Public domain | [MK] UNVERIFIED |
| FHWA Interstate Route Log and Finder List | Miles of each interstate per state | Public domain | [MK] UNVERIFIED |
| AAA (`gasprices.aaa.com`) | Daily state averages including diesel | Proprietary. Quoting one figure with credit is normal press practice; mirroring the table daily is a terms risk | [MK] UNVERIFIED. Do not scrape |
| HERE Fuel Prices API (`docs.here.com/fuel-prices`) | Station prices | Contract. Developer data terms usually restrict storing, redistributing and showing data outside the licensed app | **Not read. Treat as "no public display" until HERE says otherwise** |
| GasBuddy, Fuelly, AllStays | Prices, owner MPG, RV POIs | Proprietary | Do not scrape. Link to them |
| U-Haul, Penske, Budget truck pages | Tank size, MPG estimate, fuel type | Facts; cite | Build-time lookup |
| DOE/ORNL towing study | MPG loss when towing | Public domain | Already cited on site [REPO] |

#### 2.2 Designs

**a) RV-lane directory: publish it.** Reasons: it matches live demand exactly; nobody else has a clean free list; a public list earns links and AI citations that an in-app list cannot; and facts cannot be protected by keeping them in an app anyway. What stays app-only: live prices, "which of these can I reach with my tank", routing, and the fallback logic.

- Per row: brand, interstate and exit, city, state, side of highway, status ("gas RV lane confirmed" or "RV lane, gas unconfirmed", the two tags the app already uses [MEM]), month last checked, how checked (visited, chain-published, driver report).
- Pages: hub, one per interstate, one per state with 10 or more stations. Fewer than 10: fold into the hub.
- Add a printable PDF, a CSV download, a static SVG map drawn at build time (the CSP forbids map tiles), a "report a station" mailto link, and a dated changelog.
- Licence line: "Free to use with a link to fuelpilotapp.com (CC BY 4.0)". This turns copying into links.
- Schema: `ItemList` of `GasStation`, plus `Dataset` on the hub.
- The terms page already disclaims the list [REPO `terms.html`]; link it from every directory page.

**b) Tank and range pages (`/range/…`).** One page per truck line covering 2017 to 2027. Table of tank size by year, cab, bed and engine with the spec-sheet link in each row. Range tables: unloaded (EPA figure where one exists) and towing at 8, 10, 12 MPG with a 25% reserve. Two or three published tow tests, each cited. The towing-range calculator prefilled for that truck. Split into per-year pages only when Search Console shows impressions for a year.

**c) Rental-truck pages (`/moving-trucks/…`).** Tank size, the company's MPG estimate, fuel type, height clearance, full-tank range, cost per 100 miles at this week's EIA price, the refuel charge if the truck comes back short, and "which pumps fit a 26-footer with a car trailer" linking to the RV-lane directory.

**d) Weigh-station rules (`/weigh-stations/…`).** A single JSON table: state, weight threshold, who must stop (commercial only, any vehicle over X lb, rental trucks), statute citation and link, date checked. It renders the RV hub, the U-Haul hub, the hot shot hub and each state page. Every page carries "not legal advice; signs and officers control". Do not publish a state until its row has a primary-source link.

**e) IFTA and fuel tax (`/ifta/…`, `/fuel-tax/…`).** Quarterly rate page generated from the matrix with a "what changed since last quarter" diff and a CSV. The calculator takes miles and gallons by state and returns tax owed or credit per state, with CSV export, all in the browser. The national tax table shows what each state's tax adds to a 30, 80 and 150 gallon fill.

**f) Interstate guides (`/interstates/…`).** By state along the road: miles in the state, gas and diesel tax, the longest gap between fuel exits, RV-lane stations from the list, and why the next state is cheaper or dearer (the tax gap). No station prices. A "see live prices on this road in the app" button.

**g) Route pages (`/routes/…`).** Only corridors where the page adds something: states crossed and their taxes, the longest gap, RV-lane stations, stop count by tank size, and cost for five rigs at EIA regional prices. Distances from an OpenStreetMap router, computed once and stored. Start with snowbird corridors. Any page without at least three unique data blocks stays `noindex`.

**h) Truck-stop and weigh-station location directories.** Not recommended now. iExit, Trucker Path, AllStays and the chains own listings [MK], and the OSM weigh-station data is too rough [REPO]. Revisit truck stops with the BTS dataset after the above is live.

**i) "Diesel prices by state today".** Do not build (finding 7).

**Guardrails.** Google's spam policy on scaled content targets mass pages made mainly to rank [MK; `developers.google.com/search/docs/essentials/spam-policies`]. Keep to roughly 120 pages in the first 12 weeks, every one with a sourced data table and a checked date, and prune pages with zero impressions after 90 days.

#### 2.3 Build changes needed first [REPO]

| Problem in `_build/build.py` | Fix |
|---|---|
| `PUBLISHED` is one date for every post | Per-page published and modified dates |
| `sitemap.xml` and the page list in `llms.txt` are edited by hand | Generate both from `SITE` |
| `CALC_PAGES` is a fixed set of three | Any page containing a `data-calc` form gets the script policy |
| One `og.png` for all pages | Build a per-page image (title plus the key number) with Python; also a 1000×1500 Pinterest version |
| No RSS | Add `/feed.xml` |
| CSP `default-src 'none'` blocks `fetch` of same-origin JSON | Add `connect-src 'self'` on tool pages, or ship data as a `.js` file |
| No data-driven templates | `_build/data/*.json` plus one template per page family; each record carries `source_url` and `checked` |
| No embeddable version of the tools | `/embed/<tool>/` pages without header and footer. GitHub Pages sends no `X-Frame-Options` [LIVE], so iframes work |
| IndexNow key file exists but nothing pings | Script or GitHub Action that pings changed URLs on each push |
| `.well-known/` holds only `security.txt` | Add `apple-app-site-association` and `assetlinks.json` so route and directory pages can open the app. Needs an app build; batch it with the next one [MEM: he wants fixes batched per build] |



## Verification queue


1. Page one for each of the 50 targets; drop any where every result is an exact-match page on a major site.
2. HERE Fuel Prices terms and HERE platform terms on caching and display.
3. EIA reuse policy; which states and regions the weekly diesel series covers.
4. fueleconomy.gov: no heavy-duty pickups, no tank field.
5. AAA gas prices site terms.
6. iftach.org matrix location, Q1 2027 status, terms; IFTA weekend due-date rule.
7. U-Haul, Penske, Budget truck specs.
8. Google spam policies wording on scaled content and widget links.
9. HARO's current owner and price; Qwoted and Featured free-tier limits.
10. Pinterest RSS auto-publish; YouTube API private-upload rule.
11. Dates: Florida RV SuperShow 2027, Quartzsite, Mid-America Trucking Show.
12. Live AI-answer check of the ten prompts in section 5.

