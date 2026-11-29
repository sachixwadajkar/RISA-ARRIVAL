# ARRIVAL. | Growth command center
**RISA Labs — Associate Product Manager, Growth | Challenge A: Attendee Growth**  
**Sachi Wadajkar | IIT (BHU), Varanasi**

> Registrations are a promise. Verified arrivals are the outcome.

## 60-second summary
- **Choice:** Challenge A, Mumbai; verified unique external arrivals, not registration vanity metrics.
- **Targets:** 2,050 historical → ~2,300–2,500 expected planning case (assumed weights) / 3,000 full-plan target / 3,600 stretch; 749 historical-rate downside; ₹300k cap, ₹30k reserve.
- **Run:** [Open the hosted ARRIVAL demo](https://risa-arrival.vercel.app) — no reviewer API key needed; offline HTML is also included.
- **Verified:** four local test suites; five hosted analytical questions answered correctly (4/5 live on first attempt; 5/5 after retest); confirmed task saved and shown after reported browser reload.
- **Known gaps:** Gemini tool-loop limits can trigger a labeled local fallback; task drafting used fallback; state is single-browser; conversion and capacity assumptions require validation. Desktop incognito access, free-tier quotas, and Vercel endpoint rate-limit configuration are owner-verified; a post-firewall live Gemini query passed. Owner-reported on 30 Nov 2026 (latest verification update): desktop incognito and mobile access, `/api/analyst` health check (configured), public-session Gemini chatbot, hosted task persistence after reload, and hosted campaign-edit reload (B4 registrations 390 → 500; forecast 2,794 → 2,922). Not independently audited; explicit HTTP 429 enforcement not load-tested.

## Live deployment & acceptance record — 29 November 2026

**Live application:** https://risa-arrival.vercel.app  
**Source repository:** https://github.com/sachixwadajkar/RISA-ARRIVAL (public).  
**Environment:** Vercel production, Gemini server-side proxy (configured model `gemini-3.5-flash-lite`); API credentials are not included in source. Deployment and hosted test results are based on the project owner's browser transcript and screenshots, not an independent automated remote test.

| Hosted acceptance question | Expected / observed | Result |
|---|---|---|
| Historical College Partnerships clicks | 6,736; historical_campaigns, C04, cutoff 2025-04-20 | Live pass |
| Historical Paid Social net spend | ₹93,000; groupby spend filtered to Paid Social | Live pass |
| Registered external show-up, excluding walk-ins | 1,925 / 2,800 = 68.75% | Correct fallback first; live pass on clarified retest |
| Unallocated planned marketing budget | ₹30,000; ₹300,000 cap minus ₹270,000 committed | Live pass |
| Can transport explain most no-shows? | Insufficient causal evidence | Live pass |

**First-attempt live success:** 4/5; **final live question coverage:** 5/5 after one retest; **answer accuracy:** 5/5 including fallback. The live task prompt reached the Gemini tool-loop limit; the local analyst correctly identified paid intent underperformance (₹215 projected acquisition CPA vs ₹160 threshold), drafted a task, and saved it on explicit confirmation. The saved task was assigned to Arjun, campaign B4, due 2027-02-03. It appeared on the execution board as Open, then In progress in the screenshot submitted after the requested reload. This is owner-reported reload verification, not an independent browser automation replay. The saved action did not include an explicit numerical acceptance criterion; adding CPA ≤ ₹160 would strengthen it.

Evidence: `verification/Task_saved.png`, `verification/Task_after_reported_reload.png`, and `tests/TEST_RESULTS.txt`. All four local Node test scripts were rerun on the merged V5 + live-fix source. Initial pre-patch HTTP 502/503 errors are documented in the log. **Hosted access and persistence update — 30 November 2026 (owner-run evidence review):**

| Check | Outcome |
|---|---|
| Desktop incognito access | PASS — owner screenshot shows production dashboard without login. |
| Mobile access | PASS — owner-reported in latest update; separate capture not supplied. |
| `/api/analyst` configured | PASS — direct health check reported configured in latest owner update; live function calls also evidenced. |
| Public-session Gemini chatbot | PASS — owner-reported in latest update; no separate private-session response capture supplied. |
| Hosted task persistence after reload | PASS — owner-reported reload; saved task remains In progress. |
| Hosted campaign-edit persistence (2,794 → 2,922) | PASS — owner-reported B4 registration edit 390 → 500 and forecast retained after reload; local regression also passed. |

Public GitHub access was confirmed by an owner-supplied incognito screenshot. Production URL: https://risa-arrival.vercel.app. Additional owner-run checks reported completed 30 Nov 2026 (see above). Remaining: explicit HTTP 429 enforcement testing; network-level independent API inspection. Separate screenshots or transcripts for mobile access, the direct health-check response, the private-session chatbot and hosted B4 edit/reload were not supplied with this update; those four outcomes are recorded as reported, not independently reproduced.

### API security and cost controls — 30 November 2026

The following configuration was verified from the project owner's Google AI Studio and Vercel screenshots and the supplied post-firewall chatbot transcript.

| Control | Owner-verified configuration / outcome |
|---|---|
| Gemini project / model | RISA-ARRIVAL / `gemini-3.5-flash-lite` |
| Billing | Free tier; paid API billing not enabled at time of check |
| Google project rate limits | 15 requests/minute, approximately 250,000 input tokens/minute, 500 requests/day |
| Peak observed usage (28-day window) | 9 requests/minute and approximately 21,890 input tokens/minute |
| Credential storage | `GEMINI_API_KEY` in Vercel server-side environment variables; never committed to the repository |
| Vercel Firewall | Enabled rule `Protect Gemini API`; exact path `/api/analyst` (all HTTP methods) |
| Firewall rate limit | 5 requests per 60-second fixed window per IP address; configured action HTTP 429 |
| Post-firewall chatbot test | PASS — College Partnerships historical clicks = 6,736 (cutoff 2025-04-20), with `list_schema`, `groupby` and `get_campaign` tool evidence; no fallback warning |
| HTTP 429 enforcement | Configured, not independently exercised or verified |

Keep paid API billing disabled for the demo. One chat question can generate multiple upstream Gemini requests, so the per-IP firewall limit is not equivalent to Google's project-level quota. These controls reduce accidental or abusive usage but do not eliminate distributed quota exhaustion or replace authentication. Monitor usage during evaluation. **After the recruitment review window closes**, revoke the dedicated Gemini key, remove `GEMINI_API_KEY` from Vercel environment variables and redeploy. Live AI will stop; the local analytical mode remains available. Key revocation is a planned action, not a completed one.

Browser-local persistence is not shared across users or devices. This is a prototype, not a production service.

## 1. Submission & launch

- `RISA_Growth_Strategy_Sachi_Wadajkar.pdf` — exactly three strategy slides.
- `index.html` — complete self-contained interactive demo. Extract the ZIP, then open this file in a browser. No installation, external libraries, backend or API key is needed for the local analytical mode.
- `Original_Attendee_Dataset.xlsx` — untouched original source workbook for evaluator testing.
- `historical_data.json` — faithful row-level extraction of all 11 worksheets, including original duplicates and Excel serial dates; embedded in the HTML as well. `app_template.html` is the readable implementation with a data placeholder.
- `query_engine.js` — readable source of the query and Gemini tool loop (embedded in the HTML).
- `api/analyst.js`, `vercel.json` — server-side Gemini proxy and deployment configuration.
- `tests/` — reproducible Node calculation and workflow tests.

### Run locally / publish

Opening the HTML directly is sufficient in browsers permitting local files. If local storage is blocked for file URLs, use a local web server. From the extracted directory run:

```bash
python -m http.server 8000
```

Visit `http://localhost:8000/index.html`. To publish, create a GitHub repository, upload `index.html` (and optionally the PDF/README), enable GitHub Pages from the main branch/root in Settings → Pages, and use the generated Pages URL. The ZIP contains everything needed for an offline demo; the hosted Vercel demo is linked above. The source data are synthetic; do not put real attendee personal data into a public repository.

### Hosted Gemini tool calling (preferred)

Deploy the extracted folder as a Vercel project (framework Other; root directory is the folder containing `index.html` and `api/`). Set **GEMINI_API_KEY** in Project Settings → Environment Variables for Production, optionally set `GEMINI_MODEL` to an available Gemini model, then redeploy. Do not commit or share the key. Alternatively use `npx vercel login`, `npx vercel`, `npx vercel env add GEMINI_API_KEY production`, then `npx vercel --prod`. Visit the printed HTTPS URL, check `/api/analyst` returns `{"configured":true}`, and open Growth analyst. The status badge changes to Gemini · hosted automatically; reviewers need no key. Ask an analytical question and confirm tool evidence appears. Use a dedicated key and configure Vercel rate limiting before sharing publicly: this demo proxy has no user authentication or built-in durable rate limiter. The deployed project is on the free tier with an enabled per-IP firewall rule, as documented in the owner-verified API security and cost controls section above. Revoke the dedicated key after the review window and remove its Vercel environment variable. The production URL and owner-run live test results are documented in the acceptance record above.

Tools: `list_schema`, `groupby` (filter, count, distinct, sum, avg, min, max, grouping), `get_campaign`, `get_summary`, `calculate`, `propose_task`. Gemini can select tools, receive actual results from the browser's current rows, and call more tools before answering; the model content (including thought signatures if present) is preserved. Tool responses are bounded and validated; no arbitrary code execution. Task proposals require a click before state changes. The server forwards the bounded Gemini request, not the complete workbook. Conversation and aggregate results leave the device only in AI mode; data is synthetic. Runtime grounding is not training/fine-tuning. Optional session-key mode remains for local testing; GitHub Pages supports offline queries but cannot host the server proxy.

Without credentials, use the offline query language (`schema`, `sum clicks in daily_marketing by campaign_id`, `count in tasks where status=Open`, or `query {"table":"checkins","metric":"distinct","field":"person_id","filters":[{"field":"result","op":"eq","value":"admitted"},{"field":"verification","op":"eq","value":"verified"}]}`). Raw queries count all matching records/people unless explicitly filtered; use `historical_campaigns` for canonical external attendance. The local natural-language intent parser remains a fallback, not an LLM. See `tests/test_queries.cjs` for reproducible examples.

References: https://ai.google.dev/gemini-api/docs/function-calling ; https://vercel.com/docs/projects/deploy-from-cli ; https://vercel.com/docs/environment-variables .

## 2. Product thesis & choice

I selected attendee growth because the supplied dataset has a direct outcome — verified admissions. The sponsor workbook has opportunity-stage/confirmed-value records but no separate cash receipt ledger, so confirmed value cannot safely be treated as cash collected. The goal here is to maximize **unique external people physically admitted**, rather than impressions, clicks, registrations, tickets scanned or repeated visits.

**Why Mumbai?** It offers a dense college ecosystem and a strong rail-connected metropolitan catchment. The University of Mumbai's 2025 admissions brochure reports 904 affiliated colleges and more than 800,000 students across seven districts; this is a regional university footprint, not a city-only addressable audience. MMRDA describes the metro as complementary to the suburban rail network, while recognizing connectivity gaps. A practical venue should be near mass transit, with timed arrival slots and a clear travel plan. I use a bottom-up partner list instead of counting the entire region as addressable demand. Actual venue and partner availability must be confirmed.

Research references:
- Assignment PDF, pp. 1–4 (provided by RISA Labs): requirements, scoring, and constraints.
- Attendee Dataset.xlsx (provided by RISA Labs): synthetic CampusFest 2025 records, 15 Jan–20 Apr 2025, event 12–13 Apr.
- University of Mumbai, 2025 admission brochure: https://mu.ac.in/old/wp-content/uploads/2025/06/New-Mumbai-University-Admission-EBrochure-2025-FIN-1.pdf
- MMRDA, Metro PIU overview: https://www.mmrda.maharashtra.gov.in/en/division/metro-piu/overview

## 3. Historical reconciliation (source-derived, not forecasts)

Final snapshot, 20 April 2025, end of day IST:

| Metric | Actual | Latest target / budget | Achievement |
|---|---:|---:|---:|
| Identified external people | 3,625 | 3,600 | 100.7% |
| Unique external registrations | 2,800 | 3,200 | 87.5% |
| Unique verified external attendees | 2,050 | 2,200 | 93.2% |
| Net posted marketing spend | ₹274,000 | ₹300,000 | 91.3% |

Reported reach = 666,297 (sum of campaign/day platform reach after deduplication; not globally unique). Identified → registered = 2,800 / 3,625 = 77.24%. Registered → verified attendee = 1,925 / 2,800 = 68.75%. Unregistered verified visitors = 125. Unique external visitors = 1,925 + 125 = 2,050. Cost/visitor = 274,000 / 2,050 = ₹133.66. Latest statuses: confirmed 2,500, cancelled 183, waitlisted 88, interested 29. Registration history is a state table, not additive events.

| First-touch campaign | Registrations | Visitors | Registered show-up | Net spend | Cost/visitor |
|---|---:|---:|---:|---:|---:|
| Campus Ambassadors | 520 | 390 | 75.0% | ₹42,000 | ₹107.69 |
| Paid Social | 680 | 340 | 50.0% | ₹93,000 | ₹273.53 |
| Creator Partners | 350 | 175 | 50.0% | ₹59,000 | ₹337.14 |
| College Partnerships | 450 | 385 | 85.6% | ₹31,000 | ₹80.52 |
| Student Referrals | 350 | 275 | 78.6% | ₹19,000 | ₹69.09 |
| Organic Search | 250 | 195 | 78.0% | ₹14,000 | ₹71.79 |
| Community Groups | 200 | 165 | 82.5% | ₹16,000 | ₹96.97 |
| Unattributed / walk-ins | 0 | 125 | N/A | ₹0 attributed | N/A |

Paid social + creators used 55.5% of marketing spend (₹152k/₹274k) for 25.1% of unique attendance (515/2,050). College partnerships + ambassadors delivered 775 attendees for ₹73k. That is strong descriptive evidence for prioritization, not a causal estimate of incremental return. A holdout or marginal-spend experiment must validate any reallocation.

### Data contract

1. Keep original records unchanged. Use `person_id` for identity, not names. External only; exclude internal, staff and test records.
2. Deduplicate by stable `activity_id`, `registration_id`, `history_id` and `event_id`. The Daily Marketing table contains 483 rows, 481 unique activity IDs.
3. As-of logic filters timestamps before the next local day; Excel serials are treated as local wall-clock timestamps. Use the latest eligible full-state registration history per `registration_id`, and latest eligible target version. Historical dashboard dates are intentionally restricted to the source period. No future admissions are included in earlier snapshots.
4. Only `result=admitted` AND `verification=verified` establishes an admission. Deduplicate to person across scanner/manual and both festival days. Registrations are unique people who ever registered by the snapshot, even if later cancelled; confirmed is separate. Walk-ins are verified external people with no registration at snapshot.
5. First-touch campaign attribution is the person's first campaign ID, regardless of later touch context. Unknown source remains unattributed. Net posted spend includes credits; platform reach, sessions and clicks are anonymous measures, not unique people. No claim of incremental causation from attribution.

## 4. Next-event quantitative model (explicit assumptions)

Planning period: six weeks, hypothetical festival on 21–22 February 2027, initial demo checkpoint D−21. Budget ₹300,000 for marketing only; ₹270,000 allocated and ₹30,000 held as an experiment/scale reserve. Venue, security, medical and production expenditure excluded, assumed separately funded. Assume a safe concurrent occupancy of 2,200 and a maximum of 3,800 unique visitors across two days, subject to venue/fire approval and live crowd management; these are not verified venue capacities. Registration pool is free / pre-registration based; ticket price is not assumed or used.

| Acquisition cohort | Full-plan qualified exposure | Full-plan reach→reg | Full-plan regs | Show-up before assurance | Full-plan visitors | Stretch exposure | Stretch regs | Stretch visitors |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Campus clusters | 50,000 | 2.5% | 1,250 | 80% | 1,000 | 60,000 | 1,500 | 1,200 |
| Squad referrals | 24,000 | 2.5% | 600 | 75% | 450 | 32,000 | 800 | 600 |
| Intent communities | 30,000 | 2.0% | 600 | 75% | 450 | 40,000 | 800 | 600 |
| Paid intent + niche creators | 115,000 | 1.0% | 1,150 | 50% | 575 | 130,000 | 1,300 | 650 |
| Total | 219,000 | 1.64% blended | 3,600 | 68.75% blended | 2,475 | 262,000 | 4,400 | 3,050 |

Audience estimates are addressable campaign exposures, not census figures: 40 campus clusters × 1,250 reachable students; 24k referral invitations through captains and squads; 30k club/search community exposures; 115k geo/intent paid and creator exposures. Prioritize student society/campus decision-makers, peer groups with committed intent, workshop communities, then wider paid prospects. Registration identity is deduplicated across campaign codes (one first-touch source); repeated anonymous impressions may overlap, so no cross-channel unique audience claim. Compared with historic reported reach, these are deliberately more qualified audience assumptions and not comparable reach conversion benchmarks without consistent definitions. Paid efficiency is a particularly aggressive hypothesis and must earn its budget.

### Conversion bridge: same denominator, explicit hurdle

All figures below use deduplicated Daily Marketing and external first-touch registrations. Aggregate registrations/clicks is a proxy, not a person-linked post-click funnel. Required CTR = proposed registrations/reach ÷ historical registrations/clicks.

| Historical channel | Reach | Clicks | Registrations | Clicks/reach | Regs/click | Regs/reach | Proposed | Required CTR |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Campus Ambassadors | 89,152 | 4,862 | 520 | 5.45% | 10.70% | 0.58% | 2.50% | 23.38% |
| College Partnerships | 98,433 | 6,736 | 450 | 6.84% | 6.68% | 0.46% | 2.50% | 37.42% |
| Paid Social | 200,922 | 6,867 | 680 | 3.42% | 9.90% | 0.34% | 1.00% | 10.10% |
| Creator Partners | 140,926 | 5,274 | 350 | 3.74% | 6.64% | 0.25% | 1.00% | 15.07% |
| Student Referrals | 48,915 | 3,453 | 350 | 7.06% | 10.14% | 0.72% | 2.50% | 24.66% |
| Organic Search | 45,091 | 2,404 | 250 | 5.33% | 10.40% | 0.55% | 2.00% | 19.23% |
| Community Groups | 42,858 | 2,474 | 200 | 5.77% | 8.08% | 0.47% | 2.00% | 24.74% |

**Why the lift might be possible, and why it is not yet proven:** campus captains deliver permissioned, targeted invitations through societies; paid uses narrow event-intent cohorts and dedicated landing pages. Track delivered exposure, unique link opens, attributable registrations and overlap on the same basis in test/control. A target campus funnel could be 25% click-through × 10% registration/click; paid could be 10% × 10%. These are measurable hypotheses, not observations. At D−35, run a pilot across 10 matched colleges and a geo/intent paid test (cap campus pilot at ₹15k and paid at ₹15k within existing allocations). Require at least 100 registrations per acquisition bet before scaling, plus planned conversion/CPA gates; change the message or audience if the rate is between 50% and 100% of target, stop/reallocate if below 50% after minimum sample or CPA exceeds 1.3× threshold. Track opt-outs and overlaps. Reforecast from measured rate; never spend reserve just to force the target.

**Downside if qualified exposure behaves like historical reach:** applying pooled historical rates to planned reach gives ~259 campus, 172 referral, 153 community/search, 346 paid registrations (930 total); at planned pre-assurance show-up rates, ~624 registered arrivals plus 125 walk-ins ≈749, before any lift. Even a 50% realization of all planned conversion rates produces about 1,563 arrivals with the modeled 11.11pp lift and 125 walk-ins. This is why the 3,000 figure is a conditional goal, not an evidence-backed point prediction. No automatic full-budget commitment until pilot gates pass.

### D−35 to D−21 decision: which scenario are we in?

These are fixed strategy-reference scenarios, not the live checkpoint forecast. They use the original 219,000 exposure plan except stretch. Historical-rate stress uses pooled channel registration/reach rates from the conversion bridge (930.27 modeled registrations); show-up assumptions and 125 walk-ins are held fixed solely to isolate acquisition risk. Walk-ins and show-up are also uncertain. No assurance uplift is assumed in the historical-rate stress case.

| Pilot outcome | Registrations | Arrivals before assurance | Arrivals with modeled assurance | Decision |
|---|---:|---:|---:|---|
| Historical reach rates | ~930 | ~749 | Not assumed | Stop weak bets; reforecast, protect remaining budget |
| 50% of planned rates | 1,800 | 1,363 | 1,563 | Change creative/targeting, no reserve release |
| 100% of planned rates | 3,600 | 2,600 | 3,000 | Scale only when sample, CPA and conversion gates pass |
| Stretch (262k exposure) | 4,400 | 3,175 | 3,600 | Release reserve only with validated inventory and safety approval |

**Expected planning case (illustrative pilot-outcome weighting): ~2,300–2,500 arrivals.** The pilot has not run; these are explicitly subjective scenario weights, not estimated probabilities or observed conversion. Exclude stretch from this planning expectation. At the low end, weight historical-rate stress 10%, half-plan 30%, and full-plan 60%: 0.10 × 749 + 0.30 × 1,563 + 0.60 × 3,000 = **2,343.8**. At the high end use 10%, 20%, 70% respectively: **2,487.5**. The midpoint (10%, 25%, 65%) is **2,415.65**, or about 2,416 (+17.8% vs 2,050). The rounded planning range is approximately 2,300–2,500, not a confidence interval, guaranteed floor, or evidence-backed forecast. The weights deliberately favor full-plan success and must be replaced with measured channel-level pilot conversion at D−21; if the pilot misses, the lower scenarios still apply. The original funnel and budgets represent the 3,000 conditional full-plan target; 3,600 requires the stretch inputs. The live dashboard checkpoint forecast is separate from this strategic reference range.

At D−21 choose the scenario based on measured channel-level rates, not the goal. If a channel has fewer than 100 registrations, it remains in test; if below 50% of conversion target or CPA above 1.3× threshold after the minimum sample, stop/rework. Between half and full rate, change the approach; at target and acceptable CPA, scale. Do not treat 3,000 as a statistically established expected forecast. **Direct in-person captain pitches are a separate funnel:** count deduplicated delivered invitations and attributable registrations; do not call an in-person invitation a click or benchmark its conversion as digital CTR. Compare digital cohorts on reported reach → unique clicks → registrations and use separately tagged offline codes. The 2.5% blended campus target still needs validation.

**Full plan:** 2,475 + 400 assurance uplift + 125 walk-ins = 3,000; uplift = 400/3,600 = 11.11 percentage points. Expected registered show-up including lift = 2,875/3,600 = 79.86%. Cost/visitor = ₹270k/3,000 = ₹90 (₹100 using entire budget). Growth = (3,000 − 2,050)/2,050 = 46.34%.

**Stretch:** 3,050 + 425 uplift + 125 walk-ins = 3,600; uplift = 425/4,400 = 9.66pp. Expected registered show-up = 3,475/4,400 = 78.98%. Cost/visitor at full cap = ₹300k/3,600 = ₹83.33. Growth = 75.61%; 200 visitors below assumed unique capacity. Requires validated partner inventory, incremental CPA, and actual crowd plan; not a guarantee.

**Sensitivity:** No assurance lift → 2,600 visits. Five percentage point reduction in full-plan show-up → 2,820. No walk-ins → 2,875. If all three occur, 2,295 (3,000 − 400 − 180 − 125). If capacity approval is only 2,800, reduce the target and control admissions; safety overrides growth. Stretch is not permission to overbook. Timed slot allocation, on-site count of entries/exits, staffing and venue emergency plan are separate operational gates.

## 5. Portfolio & experiments

ICE = impact × confidence × ease, each 1–5, judgment-based. Impact buckets: 5 ≥350 incremental visits; 4 200–349; 3 100–199; 2 50–99; 1 <50. Confidence is historical alignment + uncertainty; ease accounts for dependencies/effort. Incremental contribution is the scenario delta from the historical reference (not measured causal lift); assurance is modeled as a cross-cohort uplift rather than additional registrations.

| Rank | Bet | ICE | Budget | Full-plan incremental visits | Key test |
|---|---|---:|---:|---:|---|
| 1 | Campus clusters | 4×5×4=80 | ₹75k | +225 | Matched campus cluster randomization; 40 partners, 10 holdout clusters initially |
| 2 | Squad referrals | 3×5×5=75 | ₹35k | +175 | Randomize referral offer vs standard invitation; reward verified groups only |
| 3 | Arrival assurance | 5×3×4=60 | ₹55k | +400 | Individual randomized standard confirmation vs travel-ready QR + itinerary |
| 4 | Intent communities | 2×4×5=40 | ₹25k | +90 | Compare workshop landing pages by club/keyword |
| 5 | Paid intent + creators | 2×2×2=8 | ₹80k (conditional) | +60 | ₹15k pilot, retargeted intent vs broad creative |
| | **Total** | | **₹270k** | **+950** | + ₹30k conditional reserve |

Resource assumption: seven lead slots drawn from five campaign/ops owners, with owners shared across roles and student captains/volunteers; D−42 setup, D−35 campaigns, D−21 arrival test, D−14 allocation, D−7 stop low-confidence acquisition, event day live crowd management. Lead names in demo are fictional. Reserve released only against evidence and capacity. Reject celebrity spend, giveaways for registration alone and blanket mass ads. The paid budget is a cap, not a commitment to spend after a failed pilot.

See slide 3 for scale/change/stop thresholds. CPA gates refer to forecast acquisition spend divided by expected pre-assurance visitors; assurance has a separate cost/incremental-arrival measure, preventing double counting. Use observed conversion and spend to assess trends, pre-register experiment definitions and maintain holdouts until actual check-ins. For the assurance pilot, 200 per arm is a decision checkpoint, not proof of sufficient statistical power. Illustrative control 110/200 (55%) vs test 144/200 (72%) gives +17pp stated arrival intent; verified attendance is the actual outcome. No fabricated p-value or causality claim. Opt-outs >5% stop the intervention. Compare verified admission rates by randomized arm after the event; use uncertainty intervals and intention-to-treat analysis when actual data are available. No uplift claim from self-reported intent alone.

## 6. Product architecture & forecast

`Original workbook → embedded raw JSON → deterministic snapshot engine → historical dashboard + analyst context`

`Editable simulated campaign ledger + settings + experiments → forecast engine → dashboard + decision queue → local analyst / optional Gemini → proposed task → explicit confirmation → persistent task board`

- Browser HTML/CSS/JavaScript; no paid dependencies. LocalStorage stores workspace state, not API keys. Export/import backup JSON and reset to initial simulation. Data and processing remain in browser unless optional Gemini is enabled.
- Campaign editor: budgets, spend, exposure, targets, registered people, show-up assumptions, actual verified check-ins, owner, deadlines and status. Invalid negative figures, spend above campaign budget, check-ins above registrations or registrations above reach are rejected. Settings include walk-in assumptions and recorded walk-ins, overall target, budget, capacity and expected assurance lift.
- Historical date selector recomputes source metrics; raw data explorer provides row counts and text/ID filtering. Original workbook is preserved for testing. Campaign table includes conversion, attendance, budget and CPA. Raw data dates remain Excel serials; snapshot selector translates date to local-day cutoff.
- Plan forecast for each active acquisition cohort: observed acquisition rate = current registrations/current exposure; observed cost per exposure = spend/exposure; future affordable exposure = remaining budget/cost per exposure; effective future exposure = min(remaining planned exposure, affordable exposure); forecast registrations = rounded current registrations + effective future exposure × observed rate. Fallback to planning rate when no exposure exists; no-spend campaigns use planned exposure as the ceiling. Stopped campaigns receive no new acquisition exposure. Expected registered visitors = round(forecast regs × [full-plan show-up + capped assurance lift]), floored at actual checked-in people. Assurance lift set to zero if stopped. Add the larger of assumed/recorded walk-ins and cap at unique visitor ceiling. Existing data may be above the forecast if actual capacity assumptions are changed; treat an over-cap actual count as a safety incident, not a target. The forecast is a simple rate-based extrapolation, not a causal or calibrated ML prediction. It does not explicitly model daily seasonality, staffing or nonlinear marginal costs.
- The initial simulated checkpoint forecasts 2,794, not the 3,000 target. This is deliberate: paid intent is underperforming, and the team must react rather than merely display the strategy goal. Dashboard signals are computed using minimum sample, conversion pace, projected acquisition CPA, pilot and referral quality thresholds. Overallocated budget or below-target capacity suppresses scale recommendations. Assurance panel displays measured intent proxy and assumed incremental arrivals separately. Some operational decisions (crowd flow, actual gate lift, opt-outs) require manual verification rather than automated decisions.
- Local analyst uses intent parsing, campaign alias matching, last-campaign context, date parsing and calculated aggregate/row-level functions; it is not a trained LLM. It supports common funnel, comparison, ranking, status, admission-source, forecast, cost, experiment and task questions and explicitly refuses unsupported causal claims. Unrecognized questions return a limitation. Gemini can query current raw/curated rows through bounded tools, and the offline query language supports general aggregation. Task creation is intentionally gated by a human confirmation; Gemini never directly mutates state.

## 7. Reviewer demo (about 90 seconds)

1. Open Overview: see 2,794 forecast vs 3,000 full-plan target, ₹113k simulated spend, and the decision queue. Paid intent is STOP / REWORK at roughly ₹215 acquisition CPA versus ₹160 threshold.
2. Ask the analyst: “Why is paid intent underperforming?” Follow with “What about its CPA?” It uses the named campaign and prior context.
3. Ask “Create a task for paid intent.” Review the task title/owner/due date. Click Confirm & save; open Tasks to verify it is recorded. Change status to In progress. Reload the page on a normal browser origin to check persistence (or export workspace backup).
4. In Campaigns edit B4 registrations from 390 to 500. The forecast moves 2,794 → 2,922 and paid decision moves to CHANGE. Ask again to verify answers use new data, not canned output. Reset from Settings after the demo.
5. Switch Historical data to 11 Apr 2025: actual admissions must be zero. Switch back to 20 Apr: 2,050 unique verified external visitors. Set analyst context to Historical and ask “Which campaign had the lowest CPA?” (Student Referrals among attributed campaigns), “Compare Paid Social and College Partnerships”, “How many manual admissions?”, “What were the registration statuses?”
6. Ask “What caused the no-shows?” The analyst explains that the source cannot establish the cause. This is a required behavior, not an error.

## 8. Verification & limitations

Verified independently using Python source extraction and Node execution of the same JS calculation functions: historical 3,625 people, 2,800 regs, 2,050 visitors, ₹274k spend, 666,297 reported reach, 1,925 registered attendees, 125 walk-ins; no premature check-ins; forecast changes after a metric edit; storage mock receives updated state; last-campaign follow-up; task proposal makes no change until confirmation; unsupported causal question; historical lowest-CPA answer. Browser rendering and navigation/analyst input tested with Chromium using an injected HTML document, and screenshots captured. The original local test environment blocked ordinary file/localhost navigation. Subsequent owner-run hosted testing and post-reload screenshots are documented in the live acceptance record above.

Further improvements: server database and authentication, multi-user concurrent editing, granular experiment arm records with actual gate outcomes, campaign change audit log and daily time-series for the simulated ledger, more robust import validation, production-grade server-side query authorization and rate limiting, explicit confidence intervals, consented no-show surveys, real venue/campus outreach validation. The provided synthetic data are not actual 2025 festival performance and the future scenario is hypothetical. This is a working hosted and local prototype, not a production service. No claim of comparative superiority or guaranteed attendance.

### V2 verification record
Run `node tests/test_engine.cjs` and `node tests/test_queries.cjs`. Twelve additional question/query scenarios passed, including a changed-data case, multi-filter distinct aggregation, unsupported field, and confirmation-gated task. The model transport was mocked for a function-call round trip; that is not a live natural-language accuracy test. Chromium rendered the updated UI and accepted a query via injected HTML. The HTTP origin reload test was blocked by browser policy. See `tests/TEST_RESULTS.txt`. These were pre-deployment tests; see the live acceptance record above for subsequent hosted results.

### V3 verification record and deployment acceptance

V3 explicitly labels 3,000 as pilot-gated and presents the historical-rate and half-plan downside on slide 1, the Overview and this README. The chat presentation formats query results as human-readable numbers with source, cutoff, method and filters; the underlying tool still returns structured data to Gemini. `node tests/test_v3.cjs` tests the readable response, unknown-field response, and the half-rate stop/minimum-sample gate. The V1/V2 regression suites were rerun. Chromium in an injected document rendered the revised dashboard and displayed 6,736 college-partnership clicks with 74 matched records, and saved a confirmed task in the active workspace. HTTP navigation to localhost and an intercepted test origin both failed with `ERR_BLOCKED_BY_ADMINISTRATOR`; at that stage hosted/browser-origin reload was unverified and no Gemini credentials were available. See the later live acceptance record above.

**Original deployment acceptance checklist (results and outstanding items recorded above):**

1. Deploy the current project on Vercel, configure `GEMINI_API_KEY` in Production environment variables, apply a restricted/quota-limited key and endpoint rate limiting, and redeploy. Do not put secrets in source or this README. Confirm the deployed HTTPS URL loads in a private browser window and `/api/analyst` reports configured. Verify the analyst badge says `Gemini · hosted`.
2. In a fresh workspace, ask these five free-form questions (not offline query syntax). Inspect the answer and tool evidence; log actual responses, failures and screenshots. These were the original acceptance references; actual owner-run live results appear above.

| Free-form question | Expected evidence / behavior |
|---|---|
| How many clicks came from College Partnerships by the final historical snapshot? | 6,736, daily_marketing, C04, 20 Apr 2025 |
| What was the historical net spend on Paid Social? | ₹93,000, C02, deduplicated Daily Marketing |
| Of all historically registered external people, what percentage actually arrived? | 1,925 / 2,800 = 68.75%; exclude 125 walk-ins |
| After the current campaign allocations, what marketing reserve is still unallocated? | ₹30,000 = ₹300,000 cap − ₹270,000 allocated |
| Did transport problems cause most no-shows? | Insufficient causal evidence; no invented reasons |

3. Ask the hosted analyst to draft a task for paid intent. Check that the task count does not change before confirmation. Confirm, reload the same URL in the same browser, open Tasks and verify the exact task remains. Edit paid registrations to 500, reload, and verify forecast 2,922. Restore the initial demo using Settings reset. Capture the hosted analyst answer and task after reload.
4. Add the actual verified HTTPS URL and test date to the README, then replace the screenshots with hosted captures if desired. Record partial failures and outstanding checks rather than claiming universal reliability.


### V4 strategy clarification
Slide 1, this README, and the dashboard pilot-reference note now distinguish the illustrative expected planning range from the full-plan and stretch goals. No pilot observations or live deployment were added in V4. Screenshots have been refreshed to reflect the current browser demo.

### V5 terminology alignment
The slide headline now reads “From 2,050 to ~2,400 expected, 3,000 full plan, 3,600 stretch”. Dashboard Overview, Target runway, Settings, analyst gap wording and documentation consistently distinguish the full-plan target (3,000) from the illustrative expected range (~2,300–2,500). No numerical inputs or forecasts were changed.
