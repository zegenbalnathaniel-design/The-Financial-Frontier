// Issue No. 06 — November 2026. Full-length print edition.
// Figures are drawn from the sources on the Sources page; where sources disagreed we give
// the primary release or a range. Data published in early December about November is dated.

export default {
  slug: "2026-11",
  issueNumber: 6,
  month: "November 2026",
  title: "The Great Unwind",

  cover: {
    lines: ["The Great"],
    gold: "Unwind.",
    standfirst:
      "Oil fell 19%, bitcoin a quarter and gold a third month running. A Democratic sweep in the midterms triggered a $2 trillion tech rout, Nvidia lost and regained its founder in eleven days — and the UK, Australia and Korea all raised rates.",
    tags: ["Midterm Shock", "Oil –19%", "Nvidia's 11 Days", "Rate Hikes", "US GDP 4.3%"],
  },

  contents: {
    oneLine:
      "November unwound the year's big bets — on oil, on crypto, on AI — while central banks kept tightening.",
  },

  back: {
    text:
      "Issue No. 06 covered a month when the year's crowded trades came undone — oil, bitcoin, gold and AI all fell — while US growth was revised up to 4.3% and three more central banks hiked. Next issue: the year in review, and what the Fed did in December.",
  },

  pages: [
    // ── 03 EDITOR ─────────────────────────────────────────────────────────
    {
      section: "Editor's Letter", toc: "Editor's Letter",
      kicker: "From the editor",
      title: "The month the crowded trades came undone",
      left: [
        { t: "lead", text: "For most of 2026, a handful of bets carried the markets: expensive oil, cheap money for AI, and bitcoin as \"digital gold\". In November, all three unwound at once. Brent fell about **19%**, its first monthly drop since June. Bitcoin lost roughly a **quarter** of its value — its worst month since June 2022. And AI stocks suffered their sharpest sell-off of the year." },
        { t: "p", text: "Politics lit the fuse. Democrats won both houses of Congress in the 3 November midterms, and the next day markets rallied on relief that the result was accepted. The day after that, investors began to fear curbs on data centres, and the S&P 500 fell **4.4%** — its worst day since April 2025." },
        { t: "p", text: "Then Nvidia's founder resigned, reported record revenue under an interim chief, and was reinstated eleven days later — sending the stock up **31%** in a day. Through it all the real economy kept growing: US third-quarter growth was revised up to **4.3%**, and central banks in Britain, Australia and Korea raised rates." },
      ],
      right: [
        { t: "box", title: "Three numbers that frame November", dot: "gold", paras: ["**–19%** — Brent crude, its first monthly fall since June", "**4.3%** — US Q3 growth, revised up from 3.4%", "**$940–952bn** — Nvidia's one-day gain on 23 Nov, a record"], source: "Reuters via Nation Thailand; BEA; Axios; StockAnalysis." },
        { t: "quote", text: "Markets spent the year crowding into the same few ideas. November showed how fast the exits fill.", by: "The Financial Frontier" },
        { t: "p", text: "Every figure carries a source; every story answers five questions; and where sources disagreed — on bitcoin's fall, Nvidia's swing or the dollar's peak — we show the range." },
      ],
      full: [
        { t: "cards", cols: 2, items: [
          { title: "What we cover", text: "Eight regions, every major market and central bank, and the themes — energy, AI, climate — that link them." },
          { title: "How to read it", text: "Facts carry a source. Analysis is our reading of those facts. Opinion is labelled as opinion." },
        ] },
      ],
    },

    // ── 04 GLOBAL I ───────────────────────────────────────────────────────
    {
      section: "The Global Economy · Markets", foot: "The Global Economy", toc: "The Global Economy — Everything Fell But the Dollar",
      kicker: "The big picture · Part I",
      title: "Everything fell — except the dollar",
      deck: "Stocks, oil, gold and bitcoin all lost ground in November. The one winner was the currency of the central bank most likely to hike.",
      left: [
        { t: "lead", text: "It is rare for every major asset to fall in the same month. November came close. The S&P 500 dropped about **3%**, the Nasdaq Composite about **3.7–3.8%** — both their worst Novembers since 2008. Brent fell about **19%**, gold about **6%** for a third monthly loss, and bitcoin between **21% and 26%**, depending on the data provider." },
        { t: "p", text: "The exception was the US dollar. The dollar index climbed to a **19-month high** of about **103.8** on 19 November as traders came to treat a December Fed hike as near-certain. Strong data supported that view: US third-quarter growth was revised up to 4.3%, and core prices rose 0.3% for a third straight month." },
        { t: "p", text: "Two forces explain the pattern. Rising expected interest rates make assets that pay nothing — gold and bitcoin — less attractive, and lift the dollar. And falling risk premiums, especially in oil as Gulf exports recovered, unwound bets that had been built on scarcity." },
        { t: "fiveq",
          happened: "Stocks, oil, gold and bitcoin fell together; the dollar rose to a 19-month high.",
          matters: "When almost everything falls, diversification offers little shelter — except cash and the dollar.",
          benefits: "Dollar holders and savers earning high interest rates.",
          hurt: "Investors in crowded trades: oil, crypto, AI stocks and gold.",
          takeaway: "In November the safest asset was the one paying the highest interest rate." },
      ],
      right: [
        { t: "chart", type: "hbars", title: "November returns (%)", dot: "gold", data: [
          { label: "Dollar index (to peak)", value: 1.9, display: "≈+2% to peak", tone: "green" }, { label: "S&P 500", value: -3.1 }, { label: "Gold", value: -6.3 }, { label: "Brent", value: -19 }, { label: "Bitcoin", value: -23, display: "–21 to –26%" } ],
          source: "Prime Financial; YCharts; Nation Thailand; Reuters; Crypto Briefing; ForkLog. Dollar move is approximate." },
        { t: "stats", items: [{ value: "103.8", label: "Dollar index peak, 19 Nov — highest since Apr 2025", tone: "green" }, { value: "2008", label: "Last November this bad for US stocks", tone: "red" }] },
        { t: "sidebar", title: "Correlation", text: "How closely two assets move together. In calm markets, stocks, gold and oil often move independently. In a shock driven by interest rates, they can all fall at once — which is when diversification disappoints." },
      ],
    },

    // ── 05 GLOBAL II ──────────────────────────────────────────────────────
    {
      section: "The Global Economy · Politics", foot: "The Global Economy", toc: "The Global Economy — Politics Takes the Wheel",
      kicker: "The big picture · Part II",
      title: "Politics takes the wheel",
      deck: "An American midterm, a Brazilian runoff and a European succession race moved markets more than any data release.",
      top: [
        { t: "cards", cols: 3, items: [
          { title: "1 · US midterms", dot: "blue", text: "Democrats won the House and Senate on 3 November. Stocks rallied on the 4th, then fell 4.4% on the 5th on fears of curbs on data centres.", source: "CNBC; NPR; SCMP." },
          { title: "2 · Brazil", dot: "gold", text: "Lula's runoff win on 25 October sent the real down about 8% in a day; the central bank then ended its rate-cutting cycle.", source: "Al Jazeera; Banco Central do Brasil." },
          { title: "3 · The ECB", dot: "violet", text: "On 26 November euro-area leaders nominated Spain's Pablo Hernández de Cos to succeed Christine Lagarde in February.", source: "European Council; Euronews." },
        ] },
      ],
      left: [
        { t: "p", text: "The US result mattered for one sector above all. Several Democratic winners had campaigned on slowing data-centre construction, and New York already passed a moratorium in July. Investors could not tell whether that meant lower AI spending — or merely slower growth in it — and sold first. NPR-syndicated coverage put the two-day damage to tech stocks at about **$2 trillion**." },
        { t: "p", text: "None of these fears is yet law. But November showed how much of the market's value now rests on political permission: to build power-hungry data centres, to spend public money in Brazil, or to set Europe's interest rates." },
        { t: "fiveq",
          happened: "Elections in the US and Brazil and the ECB succession all moved markets sharply.",
          matters: "Political risk, long ignored by investors, is back in the price of assets.",
          benefits: "Diversified investors and holders of cash.",
          hurt: "AI-infrastructure shares; Brazilian assets.",
          takeaway: "In November, ballots mattered more than balance sheets." },
      ],
      right: [
        { t: "chart", title: "Midterm whiplash: S&P 500 daily move (%)", dot: "blue", unit: "%", data: [
          { label: "4 Nov", value: 1.6, display: "+1.6%", tone: "green" }, { label: "5 Nov", value: -4.4, display: "–4.4%", tone: "red" } ],
          source: "CNBC; NPR/GPB; SCMP." },
        { t: "callout", title: "Key takeaway", text: "Investors priced political permission — to build, to spend, to set rates — as a new kind of risk." },
      ],
    },

    // ── 06 US I ───────────────────────────────────────────────────────────
    {
      section: "Region · United States · I", foot: "Region · United States", toc: "United States — Growth Revised to 4.3%",
      kicker: "Region · United States",
      title: "Not 3.4% — 4.3%",
      deck: "A big upward revision showed the US economy ran even hotter in the summer than first thought.",
      left: [
        { t: "lead", text: "On 25 November the Bureau of Economic Analysis revised third-quarter growth up to **4.3%** at an annual rate, from the **3.4%** first reported in October. Economists polled by LSEG had expected about 3.5%. The revision of **0.9 percentage points** came mainly from stronger investment and consumer spending." },
        { t: "p", text: "The underlying picture improved even more. Final sales to private domestic purchasers — which strip out trade, inventories and government — were revised to **5.8%** from 4.9%. Real gross domestic income, the same economy measured from the income side, rose **4.4%**, confirming the strength." },
        { t: "p", text: "Inflation in the report was softer: the GDP price index rose **1.8%**, below expectations, and core PCE inflation held at **2.5%**. That mix — fast growth, moderate inflation — is the case both for and against a December hike, which is why the Fed's decision on 9 December is so closely watched." },
        { t: "fiveq",
          happened: "Q3 GDP was revised to 4.3% (from 3.4%); private domestic demand to 5.8%.",
          matters: "An economy growing this fast gives the Fed room — and reason — to keep tightening.",
          benefits: "Workers and firms in a strong economy.",
          hurt: "Borrowers, if the strength brings more rate hikes.",
          takeaway: "America grew at its fastest pace in years — and the Fed noticed." },
      ],
      right: [
        { t: "chart", title: "US Q3 2026 growth estimates (%)", dot: "blue", unit: "%", data: [
          { label: "Advance (Oct)", value: 3.4, tone: "muted" }, { label: "Second (Nov)", value: 4.3, tone: "green" }, { label: "Real GDI", value: 4.4, tone: "blue" }, { label: "Private demand", value: 5.8, tone: "gold" } ],
          source: "BEA second estimate, 25 Nov 2026." },
        { t: "stats", items: [{ value: "+0.9pt", label: "Upward revision to Q3 growth", tone: "green" }, { value: "2.5%", label: "Core PCE inflation (Q3)", tone: "blue" }] },
        { t: "sidebar", title: "GDP revisions", text: "US GDP is estimated three times: an advance estimate a month after the quarter, then a second and third as fuller data arrive. Revisions of a point are unusual but not unheard of. The third estimate is due on 23 December." },
      ],
    },

    // ── 07 US II ──────────────────────────────────────────────────────────
    {
      section: "Region · United States · II", foot: "Region · United States", toc: "United States — Jobs and Prices",
      kicker: "Region · United States · II",
      title: "A jobs beat, a jobs loss — and a missing number",
      deck: "October's payrolls surprised to the upside, November's to the downside, and the annual inflation rate couldn't be calculated.",
      left: [
        { t: "lead", text: "The October jobs report, released on 6 November, showed employers adding **165,000** jobs — far above the 65,000 expected — with unemployment slipping to **4.1%**. The November report, released on 4 December, swung the other way: payrolls fell by **6,000** against forecasts of around 90,000, yet unemployment dropped to **4.0%**." },
        { t: "p", text: "The paradox is explained by participation: the share of adults working or looking for work slipped to 61.8%, so fewer people were counted as unemployed (see Explainer, p.32). Wage growth cooled to **3.0%** year on year." },
        { t: "p", text: "Prices kept rising. October's consumer price index, released on 10 November, rose **0.4%** in the month, with core prices up **0.3%** for a third month running. But the BLS published **no 12-month rate**: it lacks data for October 2025, when price collection was disrupted, so an annual comparison is impossible for now." },
        { t: "fiveq",
          happened: "Payrolls +165k (Oct) then –6k (Nov); unemployment 4.1% → 4.0%; CPI +0.4% m/m in October.",
          matters: "Hiring is stalling while prices keep rising — an awkward mix for the Fed.",
          benefits: "Workers still in jobs, as unemployment stays low.",
          hurt: "Job-seekers in transport and warehousing, where jobs fell.",
          takeaway: "The labour market is cooling at the edges while inflation stays warm." },
      ],
      right: [
        { t: "chart", title: "US payrolls, 2026 (thousands)", dot: "blue", data: [
          { label: "September", value: 29, display: "+29k", tone: "muted" }, { label: "October", value: 165, display: "+165k", tone: "green" }, { label: "November", value: -6, display: "–6k", tone: "red" } ],
          source: "BLS Employment Situation, Oct–Dec 2026. September and October later revised." },
        { t: "stats", items: [{ value: "+0.3%", label: "Core CPI, Oct m/m — third month in a row", tone: "gold" }, { value: "4.0%", label: "Unemployment, November", tone: "blue" }] },
        { t: "sidebar", title: "Why no annual CPI?", text: "An annual rate compares this October's prices with last October's. Because some October 2025 price data were never collected, the BLS cannot publish a 12-month change for October 2026 — a gap that will close as the calendar moves on." },
      ],
    },

    // ── 08 FED ───────────────────────────────────────────────────────────
    {
      section: "Central Banks · The Federal Reserve", foot: "Central Banks", toc: "The Fed — Waiting for December",
      kicker: "Central banks · The Fed",
      title: "No meeting, no doubt",
      deck: "The Fed didn't meet in November. Markets spent the month convincing themselves it will hike in December.",
      left: [
        { t: "lead", text: "With no policy meeting scheduled, the Federal Reserve's target range stayed at **3.75–4.00%** through November. But expectations moved. After October's hold — with two officials voting to hike — futures traders had priced roughly **88%** odds of a December increase, and the month's data did little to dissuade them." },
        { t: "p", text: "Three releases pushed in the same direction: core inflation rising 0.3% for a third month, a strong October jobs report, and the revision of third-quarter growth to 4.3%. By mid-month, coverage described traders as treating a December hike as close to certain, and the dollar climbed to a 19-month high." },
        { t: "p", text: "There are counter-arguments. November's payrolls fell, wage growth cooled to 3.0%, and the AI sell-off tightened financial conditions on its own. Chair Kevin Warsh has called the December meeting, on 8–9 December, a decision point for judging output, jobs and inflation." },
        { t: "fiveq",
          happened: "No Fed meeting; markets priced a high chance of a December hike to 4.00–4.25%.",
          matters: "A hike would be the second of the cycle, confirming that September was not a one-off.",
          benefits: "Savers and the dollar.",
          hurt: "Borrowers and rate-sensitive stocks.",
          takeaway: "Markets have decided; on 9 December the Fed decides whether to agree." },
      ],
      right: [
        { t: "chart", type: "kv", title: "The Fed going into December", dot: "blue", rows: [
          ["Target range", "3.75–4.00%"], ["Last decision", "Hold, 28 Oct (10–2)"], ["Pre-October hike odds", "~88% for Dec"], ["Next meeting", "8–9 December"], ["Core CPI, Oct", "+0.3% m/m"], ["Q3 GDP (revised)", "4.3%"] ],
          source: "Federal Reserve; InvestingLive; Portfolio Adviser; BLS; BEA." },
        { t: "stats", items: [{ value: "3rd", label: "Straight month of 0.3% core CPI", tone: "gold" }] },
        { t: "sidebar", title: "Market-implied odds", text: "Futures contracts on the fed funds rate let traders bet on future decisions. Their prices can be translated into a probability for each outcome — a useful gauge of expectations, though not a forecast by the Fed itself." },
      ],
    },

    // ── 09 SCORECARD ─────────────────────────────────────────────────────
    {
      section: "Central Banks · Scorecard", foot: "Central Banks", toc: "Central Bank Scorecard",
      kicker: "The policy map", kickerTone: "blue",
      title: "Three hikes, two holds, one surprise cut",
      deck: "November's tightening came from Britain, Australia and Korea. Mexico went the other way.",
      full: [
        { t: "table", title: "November 2026 decisions", dot: "blue", head: ["Central bank", "Rate", "Decision", "Note"], rows: [
          ["Reserve Bank of Australia", "4.85%", "**+25bp**, 3 Nov (6–3)", "Highest since 2008; fifth hike of 2026"],
          ["Banco Central do Brasil", "13.75%", "Hold, 4 Nov (unanimous)", "Ends the easing cycle begun in spring"],
          ["Bank of England", "4.00%", "**+25bp**, 5 Nov (8–1)", "First hike since 2023; Mann wanted 50bp"],
          ["Banxico (Mexico)", "6.25%", "**–25bp**, 5 Nov (3–2)", "A surprise: most analysts expected a hold"],
          ["SA Reserve Bank", "7.25%", "Hold, 19 Nov (4–3)", "Three members voted to hike"],
          ["Bank of Korea", "3.25%", "**+25bp**, 26 Nov (5–2)", "Third hike since July; growth upgraded"],
          ["Federal Reserve", "3.75–4.00%", "No meeting", "Decision 9 Dec; hike widely expected"],
          ["European Central Bank", "2.50% (deposit)", "No meeting", "Successor to Lagarde nominated 26 Nov"],
          ["Reserve Bank of India", "5.50% → 6.00%", "No Nov meeting", "**+50bp** on 4 Dec (5–1)"] ],
          source: "RBA; BCB; Bank of England; Banxico; SARB; Bank of Korea; RBI; ECB — via sources on p.36." },
      ],
      left: [
        { t: "p", text: "The split votes stand out. Australia's hike passed 6–3, South Africa's hold 4–3 and Mexico's cut 3–2: committees everywhere are divided over whether energy-driven inflation will fade on its own. Oil's 19% fall in November strengthens the doves' case — but only if it lasts." },
      ],
      right: [
        { t: "callout", title: "Key takeaway", text: "Tightening is still spreading — but narrow votes suggest the cycle is nearer its end than its start." },
      ],
    },

    // ── 10 EUROPE / ECB ──────────────────────────────────────────────────
    {
      section: "Region · Europe · Euro Area", foot: "Region · Europe", toc: "Europe — Inflation Eases, A New Chief",
      kicker: "Region · Europe",
      title: "Inflation turns — and a successor is named",
      deck: "Euro-area inflation fell for the first time since June, and leaders picked the next president of the ECB.",
      left: [
        { t: "lead", text: "Eurostat's flash estimate, published on 1 December, put November inflation at **3.7%**, down from 4.0% in October and below the 3.9% consensus. It was the first decline since June, ending four straight monthly increases. Energy inflation eased to **18.1%** from 21.0%, and core inflation slipped to **2.4%**." },
        { t: "p", text: "On 26 November euro-area leaders nominated **Pablo Hernández de Cos**, a former governor of the Bank of Spain, to succeed Christine Lagarde when she steps down on 7 February 2027. Dutch candidate Klaas Knot withdrew before the choice was agreed; Laurence Boone and Markus Brunnermeier were put forward for two Executive Board seats." },
        { t: "p", text: "The nomination still requires consultation with the European Parliament and the ECB's Governing Council. Critics questioned the speed of the process, which was brought forward to finish before France's presidential election in April 2027. The ECB held no policy meeting in November; its deposit rate stays at **2.50%**." },
        { t: "fiveq",
          happened: "Euro inflation fell to 3.7%; Hernández de Cos was nominated as the next ECB president.",
          matters: "Falling inflation and a known successor reduce two sources of uncertainty for 2027.",
          benefits: "Households, as energy inflation eases; bond markets wanting continuity.",
          hurt: "Those hoping for a more hawkish ECB chief.",
          takeaway: "Europe's inflation may have peaked — just as its central bank changes hands." },
      ],
      right: [
        { t: "chart", title: "Euro-area inflation, 2026 (y/y %)", dot: "gold", unit: "%", data: [
          { label: "August", value: 3.2, tone: "muted" }, { label: "September", value: 3.8, tone: "violet" }, { label: "October", value: 4.0, tone: "red" }, { label: "Nov (flash)", value: 3.7, tone: "blue" } ],
          source: "Eurostat flash estimates; FXStreet; Orain." },
        { t: "stats", items: [{ value: "18.1%", label: "Energy inflation, Nov (from 21.0%)", tone: "red" }, { value: "7 Feb 2027", label: "Handover date", tone: "violet" }] },
        { t: "sidebar", title: "How the ECB chief is chosen", text: "Euro-area leaders nominate a candidate on the recommendation of finance ministers, after consulting the European Parliament and the ECB. The term is eight years and cannot be renewed." },
      ],
    },

    // ── 11 UK ────────────────────────────────────────────────────────────
    {
      section: "Region · Europe · United Kingdom", foot: "Region · Europe", toc: "Europe — United Kingdom",
      kicker: "Region · United Kingdom",
      title: "The Bank of England hikes",
      deck: "Britain raised rates for the first time since 2023 — and one policymaker wanted to go twice as far.",
      left: [
        { t: "lead", text: "On 5 November the Bank of England raised Bank Rate by a quarter-point to **4.00%** by an **8–1** vote. It was the Bank's first increase since August 2023 and its first change of 2026, after six holds. Catherine Mann dissented in favour of a larger **50bp** rise." },
        { t: "p", text: "The Bank's November Monetary Policy Report projected inflation rising to around **5%** by the middle of next year as energy costs pass through. The October CPI figures, published on 18 November, showed the pressure building: inflation rose to **3.6%** from 3.5%, with prices up 0.5% in the month." },
        { t: "p", text: "Fuel and tobacco did the damage. Diesel rose 7.0p a litre in October to the highest price since ONS records began in 1996, and tobacco jumped 5.2% after a duty increase on 1 October. Food inflation, by contrast, eased to just **0.9%**, and core inflation was 2.8%." },
        { t: "fiveq",
          happened: "The BoE hiked to 4.00% (8–1); October CPI rose to 3.6% on record diesel prices.",
          matters: "Britain has joined the global tightening cycle after a year on hold.",
          benefits: "Savers, as deposit rates rise.",
          hurt: "Mortgage holders coming off fixed rates; drivers and hauliers.",
          takeaway: "With inflation heading toward 5%, the Bank decided it could no longer wait." },
      ],
      right: [
        { t: "chart", title: "UK CPI inflation (y/y %)", dot: "gold", unit: "%", data: [
          { label: "July", value: 2.9, tone: "muted" }, { label: "August", value: 3.1, tone: "blue" }, { label: "September", value: 3.5, tone: "violet" }, { label: "October", value: 3.6, tone: "gold" } ],
          source: "ONS, Aug–Nov 2026." },
        { t: "stats", items: [{ value: "4.00%", label: "Bank Rate after 5 Nov hike", tone: "blue" }, { value: "~5%", label: "BoE inflation projection, mid-2027", tone: "red" }] },
        { t: "sidebar", title: "Bank Rate", text: "The interest rate the Bank of England pays on reserves held by commercial banks. Changes feed through to mortgage, loan and savings rates — quickly for trackers, slowly for fixed-rate deals." },
      ],
    },

    // ── 12 JAPAN ─────────────────────────────────────────────────────────
    {
      section: "Region · Japan", toc: "Japan",
      kicker: "Region · Japan",
      title: "Japan shrinks, the yen slides",
      deck: "The economy contracted in the third quarter as energy costs squeezed households — and the yen neared 160.",
      left: [
        { t: "lead", text: "Japan's economy shrank at an annualised **0.1%** in July–September, the government reported on 16 November — its first contraction in a year, against forecasts of 0.3% growth. On a quarterly basis output was essentially flat." },
        { t: "p", text: "Households were the weak spot: private consumption fell **0.3%** as higher energy and food prices ate into spending power. Net exports subtracted 0.6 points from growth. Business investment was the bright side, up **1.6%**, supported by spending on labour-saving technology and AI." },
        { t: "p", text: "The yen weakened to about **159.98** per dollar on 12 November, its weakest since September, as the gap between US and Japanese rates widened. Officials are watching the 160 level closely, and traders see a risk of intervention near it. The Bank of Japan, at 1.25%, held no November meeting; a December hike remains in view." },
        { t: "fiveq",
          happened: "Q3 GDP fell 0.1% annualised; consumption –0.3%; the yen neared 160 per dollar.",
          matters: "Japan faces the stagflation trap: weak growth with rising prices.",
          benefits: "Exporters, from a weak yen.",
          hurt: "Households paying more for imported energy and food.",
          takeaway: "The BoJ must choose between supporting growth and defending the yen." },
      ],
      right: [
        { t: "chart", title: "Japan real GDP, annualised (%)", dot: "red", unit: "%", data: [
          { label: "Q2 2026", value: 1.4, display: "+1.4–1.7%", tone: "muted" }, { label: "Q3 2026", value: -0.1, tone: "red" }, { label: "Forecast Q3", value: 0.3, tone: "blue" } ],
          source: "Cabinet Office via Trading Economics, The Star, InvestingLive. Q2 revised; sources differ." },
        { t: "stats", items: [{ value: "~160", label: "Yen per dollar, 12 Nov", tone: "red" }, { value: "+1.6%", label: "Business investment, Q3", tone: "green" }] },
        { t: "sidebar", title: "Currency intervention", text: "When a currency falls too fast, a finance ministry can sell foreign reserves to buy its own currency. Japan has done so several times in recent years. It slows a slide but cannot reverse one driven by interest-rate gaps." },
      ],
    },

    // ── 13 CHINA ─────────────────────────────────────────────────────────
    {
      section: "Region · China", toc: "China",
      kicker: "Region · China",
      title: "Exports up 35%, shoppers stall",
      deck: "China's factories sold to the world at a record pace in October. At home, spending barely grew.",
      left: [
        { t: "lead", text: "China's exports rose **35.2%** year-on-year in October to **$412.3 billion**, customs data showed — barely slower than September's 36.3%. Chip and car shipments led the surge. It is one of the fastest export expansions of any major economy this century." },
        { t: "p", text: "Domestic data, published on 16 November, told the opposite story. Retail sales rose just **0.4%**, below the 0.8% expected. Industrial output growth slowed to **4.8%** from 5.5%, missing forecasts of 5.3%. Fixed-asset investment fell **8.1%** in January–October, and consumer prices rose only 0.7%." },
        { t: "p", text: "The gap between booming exports and stagnant spending is the defining feature of China's 2026 economy. It keeps growth near the government's 4.5–5% target — third-quarter GDP grew 4.5% — but deepens trade tensions, as the rest of the world absorbs the goods Chinese households do not buy." },
        { t: "fiveq",
          happened: "Exports +35.2% in October; retail sales +0.4%; industrial output +4.8%; FAI –8.1% YTD.",
          matters: "China's growth depends on the world buying ever more of its goods.",
          benefits: "Chinese exporters; buyers of cheap Chinese chips, cars and machinery.",
          hurt: "Competing manufacturers abroad; Chinese households with stagnant incomes.",
          takeaway: "China is exporting its way through a consumer slump." },
      ],
      right: [
        { t: "chart", type: "hbars", title: "China, October (y/y %)", dot: "red", data: [
          { label: "Exports", value: 35.2, tone: "green" }, { label: "Ind. output", value: 4.8, tone: "blue" }, { label: "CPI", value: 0.7, tone: "gold" }, { label: "Retail sales", value: 0.4, tone: "gold" }, { label: "FAI (Jan–Oct)", value: -8.1 } ],
          source: "NBS, 16 Nov 2026; GACC; China Briefing; Continuum Economics." },
        { t: "stats", items: [{ value: "$412.3bn", label: "Exports, October", tone: "green" }] },
        { t: "sidebar", title: "Fixed-asset investment", text: "Spending on buildings, infrastructure and equipment. Its fall reflects China's long property slump — and means that factories and exports must carry more of the growth." },
      ],
    },

    // ── 14 INDIA ─────────────────────────────────────────────────────────
    {
      section: "Region · India", toc: "India",
      kicker: "Region · India",
      title: "7.9% growth, 6% inflation, a half-point hike",
      deck: "India grew faster than expected — and inflation broke through the central bank's ceiling.",
      left: [
        { t: "lead", text: "India's economy grew **7.9%** in July–September, official data showed on 30 November — up from 7.8% the quarter before and well above the RBI's 7.2% projection. Manufacturing rose **9.3%** and construction **9.8%**, while household spending was weaker." },
        { t: "p", text: "Inflation was the worry. October's consumer prices, released on 12 November, rose **6.09%** year-on-year, up from 5.54% and just above the RBI's **6%** upper tolerance limit. Food inflation jumped to **8.94%**." },
        { t: "p", text: "The RBI responded decisively. On 4 December its Monetary Policy Committee raised the repo rate by **50 basis points** to **6.00%**, by 5–1 (one member preferred 25bp), and kept its \"calibrated tightening\" stance. It also raised its FY27 growth forecast to **7.5%**. That makes two hikes in two months, after October's move to 5.50%." },
        { t: "fiveq",
          happened: "Q2 growth 7.9%; October CPI 6.09%; the RBI hiked 50bp to 6.00% on 4 Dec.",
          matters: "Even the fastest-growing big economy can't outgrow imported food and energy inflation.",
          benefits: "Manufacturers and builders; savers earning higher deposit rates.",
          hurt: "Borrowers, and poorer households hit by 9% food inflation.",
          takeaway: "India has growth to spare — and is spending some of it to fight inflation." },
      ],
      right: [
        { t: "chart", title: "RBI repo rate, 2026 (%)", dot: "gold", unit: "%", decimals: 2, data: [
          { label: "August", value: 5.25, tone: "muted" }, { label: "7 October", value: 5.5, tone: "gold" }, { label: "4 December", value: 6.0, tone: "red" } ],
          source: "Reserve Bank of India; Moneylife; Deccan Herald." },
        { t: "stats", items: [{ value: "7.9%", label: "GDP growth, Jul–Sep", tone: "green" }, { value: "8.94%", label: "Food inflation, October", tone: "red" }] },
        { t: "sidebar", title: "Tolerance limit", text: "The RBI targets 4% inflation with a band of 2–6%. Inflation above 6% for three straight quarters counts as a formal failure, requiring the RBI to explain itself to the government." },
      ],
    },

    // ── 15 MIDDLE EAST ───────────────────────────────────────────────────
    {
      section: "Region · Middle East", toc: "Middle East",
      kicker: "Region · Middle East",
      title: "The barrels come back",
      deck: "Despite continued attacks around Hormuz, Gulf oil exports recovered to near pre-war levels in November.",
      left: [
        { t: "lead", text: "The war has not ended, but the oil is flowing again. Exports from the Gulf averaged about **12.5 million barrels a day** in the final full week of November, according to Reuters-based reports — close to pre-war levels. Ship-to-ship transfers along Oman's coast helped volumes move around the risks." },
        { t: "p", text: "Attacks around the Strait of Hormuz continued, and the ceasefire agreed in the spring has effectively collapsed. But the market's focus shifted from what *might* be lost to what *was* arriving. The Iranian risk premium deflated, and Brent fell about 19% in the month (see p.22)." },
        { t: "p", text: "On 29 November OPEC+ kept its output targets unchanged and deferred any decision on 2027 quotas to **June 2027**, after Iraq and Kazakhstan disputed an independent assessment of members' production capacity. The group — now without the UAE, which left on 1 May — voiced concern about damage to shipping routes and energy infrastructure." },
        { t: "fiveq",
          happened: "Gulf exports recovered to ~12.5 mb/d; OPEC+ deferred its 2027 quota decision to June.",
          matters: "Supply, not peace, brought prices down — so the decline is reversible.",
          benefits: "Oil importers and consumers worldwide.",
          hurt: "High-cost producers and Gulf budgets planned around $100+ oil.",
          takeaway: "The Gulf learned to export through a war — and the market noticed." },
      ],
      right: [
        { t: "chart", type: "kv", title: "Gulf oil in November", dot: "red", rows: [
          ["Gulf exports, late Nov", "~12.5 mb/d"], ["Brent, November", "≈ –19%"], ["Brent, 1 Dec", "~$91"], ["OPEC+ 2027 quotas", "Deferred to June 2027"], ["Disputing capacity", "Iraq, Kazakhstan"] ],
          source: "Reuters via Nation Thailand; Trading Economics; Oil & Gas Journal; Upstox." },
        { t: "sidebar", title: "Ship-to-ship transfer", text: "Moving cargo between tankers at sea. It lets exporters load oil in safer waters, or switch ships to avoid a blockade — slower and costlier, but it keeps barrels moving." },
      ],
    },

    // ── 16 AFRICA ────────────────────────────────────────────────────────
    {
      section: "Region · Africa", toc: "Africa",
      kicker: "Region · Africa",
      title: "A 4–3 vote in Pretoria",
      deck: "South Africa's central bank came within one vote of hiking, as Nigeria and Ghana kept disinflating.",
      left: [
        { t: "lead", text: "On 19 November the **South African Reserve Bank** held its repo rate at **7.25%** — but only by **4–3**, with three members wanting a 25bp hike. Governor Lesetja Kganyago called it a pause \"for now\". Consumer inflation had risen to **5.2%** in October, well above the bank's 3% target." },
        { t: "p", text: "West Africa moved the other way. **Nigeria's** inflation fell to **14.06%** in October, released on 16 November — its fifth straight monthly decline, though food prices remained the sore point. **Ghana's** inflation eased to **5.4%** in November from 5.5%, its first decline after three monthly rises." },
        { t: "p", text: "The divergence reflects energy. Nigeria, an oil exporter, has benefited from high crude prices; South Africa, an importer, has felt fuel costs feed into prices. November's fall in oil, if it lasts, would ease the pressure on Pretoria." },
        { t: "fiveq",
          happened: "SARB held at 7.25% (4–3); Nigeria's inflation fell to 14.06%; Ghana's to 5.4%.",
          matters: "Africa's big economies are on opposite paths, set largely by oil.",
          benefits: "Nigerian and Ghanaian consumers.",
          hurt: "South African borrowers facing a possible hike in the new year.",
          takeaway: "In Africa, cheaper oil helps the importers — and quietly squeezes the exporters." },
      ],
      right: [
        { t: "chart", title: "Latest inflation (y/y %)", dot: "gold", unit: "%", decimals: 1, data: [
          { label: "Ghana (Nov)", value: 5.4, tone: "green" }, { label: "S. Africa (Oct)", value: 5.2, tone: "gold" }, { label: "Nigeria (Oct)", value: 14.06, display: "14.06%", tone: "red" } ],
          source: "Ghana Statistical Service; Stats SA; NBS Nigeria via Nairametrics and DG Trésor." },
        { t: "stats", items: [{ value: "4–3", label: "SARB vote to hold", tone: "gold" }, { value: "10.75%", label: "South African prime rate", tone: "blue" }] },
        { t: "sidebar", title: "Split votes", text: "A narrow vote signals that a decision could flip at the next meeting. Markets read a 4–3 hold as a strong hint that the next move is more likely up than down." },
      ],
    },

    // ── 17 LATAM ─────────────────────────────────────────────────────────
    {
      section: "Region · Latin America", toc: "Latin America",
      kicker: "Region · Latin America",
      title: "Brazil stops cutting, Mexico surprises",
      deck: "Two of the region's big central banks went in opposite directions within 24 hours.",
      left: [
        { t: "lead", text: "On 4 November **Brazil's** central bank held the Selic at **13.75%**, unanimously, ending an easing cycle that had included five cuts since April. Its own projections showed inflation at **5.6%** in 2026 and 4.7% in 2027 — both above the 4.5% ceiling — and the minutes described expectations as moving further from target." },
        { t: "p", text: "A day later **Mexico's** Banxico surprised markets by cutting **25bp** to **6.25%**, in a **3–2** vote; 30 of 36 institutions surveyed by Citi had expected a hold. Days later, October inflation came in at **3.75%** — up from 3.45% and the highest since May — with core at 3.80%. Scotiabank expects Banxico to pause for the rest of the year." },
        { t: "p", text: "Brazil's caution reflects politics as well as prices. Lula's re-election in October (see Country Spotlight, p.29) raised worries about public spending; a weaker real and higher long-term rates would make inflation harder to tame." },
        { t: "fiveq",
          happened: "Brazil held at 13.75%; Mexico cut to 6.25% (3–2); Mexican inflation rose to 3.75%.",
          matters: "The region's easing cycle is ending unevenly — and Mexico may have cut too soon.",
          benefits: "Mexican borrowers; Brazilian savers earning high real rates.",
          hurt: "Mexican savers if inflation keeps rising; Brazilian borrowers.",
          takeaway: "Latin America's easing has run into rising inflation and political risk." },
      ],
      right: [
        { t: "chart", title: "Policy rates, end-November (%)", dot: "gold", unit: "%", decimals: 2, data: [
          { label: "Brazil", value: 13.75, tone: "red" }, { label: "Mexico", value: 6.25, tone: "blue" }, { label: "S. Africa", value: 7.25, tone: "gold" } ],
          source: "Banco Central do Brasil; Banxico; SARB." },
        { t: "stats", items: [{ value: "3–2", label: "Banxico vote to cut", tone: "gold" }, { value: "3.75%", label: "Mexico inflation, Oct", tone: "red" }] },
        { t: "sidebar", title: "Real interest rate", text: "The policy rate minus inflation. Brazil's 13.75% Selic with inflation near 5% gives a real rate around 9% — among the world's highest, and a heavy brake on borrowing." },
      ],
    },

    // ── 18 APAC ──────────────────────────────────────────────────────────
    {
      section: "Region · Asia-Pacific & Oceania", toc: "Asia-Pacific & Oceania",
      kicker: "Region · Asia-Pacific & Oceania",
      title: "Sydney and Seoul tighten again",
      deck: "Australia took its rate to an 18-year high; Korea resumed hiking on the back of a chip boom.",
      top: [
        { t: "cards", cols: 2, items: [
          { title: "🇦🇺 Australia", dot: "blue", paras: ["On 3 November the RBA raised its cash rate 25bp to **4.85%**, the highest since 2008 and its fifth hike of 2026 — but by a split **6–3**, with three members preferring to hold.", "Its forecasts show inflation above 3% until the end of 2027. The statement dropped its warning about further increases, which some read as a sign the end is near."], source: "RBA; NAB; InvestingLive; Market Index." },
          { title: "🇰🇷 South Korea", dot: "gold", paras: ["On 26 November the Bank of Korea raised its base rate 25bp to **3.25%**, by **5–2** — its third hike since July and the highest in two years.", "It sharply upgraded growth to **3.9%** in 2026 and **4.1%** in 2027 as AI-chip exports surge. Governor Shin Hyun-song called the move pre-emptive."], source: "Korea Times; Korea JoongAng Daily; InvestingLive." },
        ] },
      ],
      left: [
        { t: "p", text: "The two hikes have different motives. Australia is fighting energy-driven inflation in an economy whose jobs market is softening — hence the split vote. Korea is leaning against an economy running hot on semiconductor demand, a beneficiary of the same AI boom that unsettled Wall Street." },
        { t: "fiveq",
          happened: "RBA hiked to 4.85% (6–3); BoK hiked to 3.25% (5–2) and raised growth forecasts.",
          matters: "The region's central banks are still tightening, for very different reasons.",
          benefits: "Korean chipmakers; savers in both countries.",
          hurt: "Indebted households in Australia and Korea.",
          takeaway: "One hike fights imported inflation; the other cools a home-grown boom." },
      ],
      right: [
        { t: "chart", title: "Policy rates, end-November (%)", dot: "gold", unit: "%", decimals: 2, data: [
          { label: "RBA", value: 4.85, tone: "blue" }, { label: "BoK", value: 3.25, tone: "gold" }, { label: "BoJ", value: 1.25, tone: "red" } ], source: "RBA; Bank of Korea; Bank of Japan." },
        { t: "callout", title: "The through-line", tone: "blue", text: "Asia-Pacific tightening continues — but split votes in Sydney hint that the peak is close." },
      ],
    },

    // ── 19 STOCKS ────────────────────────────────────────────────────────
    {
      section: "Markets · Equities", toc: "Stock Markets",
      kicker: "Markets",
      title: "Worst November since 2008",
      deck: "A midterm shock, a CEO crisis and a late rally: November's stock market in three acts.",
      left: [
        { t: "lead", text: "The S&P 500 fell about **3.1%** in November to close near **7,345**, and the Nasdaq Composite about **3.7–3.8%** — the worst November for both since 2008 and the S&P's worst month since March. The Dow fared best, down about 1.7%. Technology was the weakest sector, losing about 9.7%." },
        { t: "p", text: "Act one was the election: the Dow jumped about **3%** on 4 November to 53,356, then the S&P fell **4.4%** and the Nasdaq **5.5%** on the 5th. Act two was Nvidia: its founder's resignation on 12 November dragged the AI complex lower, and the S&P hit a low of about **6,910** on 20 November." },
        { t: "p", text: "Act three was the rebound. Jensen Huang's reinstatement on 23 November sent Nvidia up 31% and gave the S&P its best day of the year. The rally recovered roughly two-thirds of the month's losses, according to Chase. Year to date, the S&P 500 is still up about **7%**." },
        { t: "fiveq",
          happened: "S&P –3.1%, Nasdaq –3.7%; a 4.4% one-day fall on 5 Nov; a sharp late-month rally.",
          matters: "Concentration risk cut both ways: a few stocks drove both the fall and the rebound.",
          benefits: "Investors who held through the volatility; defensive sectors.",
          hurt: "Those who sold at the 20 November low.",
          takeaway: "In a market this concentrated, one company's boardroom can move the whole index." },
      ],
      right: [
        { t: "chart", type: "hbars", title: "November returns (%)", dot: "violet", data: [
          { label: "Dow", value: -1.7 }, { label: "S&P 500", value: -3.1 }, { label: "Nasdaq Comp.", value: -3.7, display: "–3.7 to –3.8%" }, { label: "Nasdaq 100", value: -4.7, display: "–4.6 to –4.7%" }, { label: "Tech sector", value: -9.7 } ],
          source: "YCharts; Chase; Prime Financial; Defiant Capital; FX Broker Trust. Figures vary by source." },
        { t: "stats", items: [{ value: "~6,910", label: "S&P 500 low, 20 Nov", tone: "red" }, { value: "~7,345", label: "S&P 500 close, 30 Nov", tone: "blue" }] },
        { t: "sidebar", title: "Concentration risk", text: "When a few very large companies make up much of an index, their fortunes dominate it. A fund that looks diversified across 500 stocks can behave like a bet on a handful." },
      ],
    },

    // ── 20 BONDS ─────────────────────────────────────────────────────────
    {
      section: "Markets · Fixed Income", toc: "Bond Markets",
      kicker: "Markets · Bonds",
      title: "A round trip to 5.15%",
      deck: "Treasury yields rose sharply in mid-November on hike bets, then fell back to where they started.",
      left: [
        { t: "lead", text: "The US 10-year Treasury yield ended November at about **4.92%**, little changed from the end of October. But the path was anything but flat. After falling to a low of about **4.84%** on 5 November, as the midterm sell-off sent investors into bonds, it climbed to about **5.15%** on 13 November." },
        { t: "p", text: "The rise came as inflation data ran hot and traders priced a December Fed hike with growing confidence. Then, in the second half of the month, the AI sell-off, a falling oil price and November's weaker data pulled yields back down. The monthly average was about **4.97%**." },
        { t: "p", text: "Falling oil matters for bonds: lower energy prices reduce expected inflation, and with it the extra yield investors demand to hold long-dated debt. If oil's decline holds, it may do some of the Fed's work for it." },
        { t: "fiveq",
          happened: "The 10-year swung from ~4.84% (5 Nov) to ~5.15% (13 Nov), ending near 4.92%.",
          matters: "Bonds are pulled between hot data and falling oil — and ended the month undecided.",
          benefits: "Traders who bought near mid-month highs.",
          hurt: "Borrowers who locked in rates at the peak.",
          takeaway: "The bond market is waiting for the Fed to settle the argument." },
      ],
      right: [
        { t: "chart", title: "US 10-year yield, November (%)", dot: "blue", unit: "%", decimals: 2, data: [
          { label: "Low, 5 Nov", value: 4.84, tone: "green" }, { label: "High, 13 Nov", value: 5.15, tone: "red" }, { label: "30 Nov", value: 4.92, tone: "blue" } ],
          source: "Portfolio Terminal; Basis Point; Treasury par yields. Secondary data — verify against FRED DGS10." },
        { t: "sidebar", title: "Term premium", text: "The extra yield investors demand to hold a long bond instead of rolling over short ones. It rises with uncertainty about inflation — and falls when, as with oil in November, a source of inflation fades." },
        { t: "analysis", text: "November's round trip shows a bond market torn between two Fed narratives: one more hike, or the last one." },
      ],
    },

    // ── 21 CURRENCIES ────────────────────────────────────────────────────
    {
      section: "Markets · Currencies", toc: "Currencies",
      kicker: "Markets · FX",
      title: "A 19-month high for the dollar",
      deck: "Hike bets pushed the dollar to its strongest since April 2025 — and the yen to the edge of 160.",
      left: [
        { t: "lead", text: "The dollar index rose to about **103.0** on 12 November, its highest since April 2025, and kept climbing to about **103.8** on 19 November. Coverage tied the rise to traders treating a December Fed hike as close to certain. By 23 November it had eased to about 103.6 as hike bets were trimmed." },
        { t: "p", text: "The euro fell to about **$1.106** on 12 November and briefly below **$1.10** later in the month. The yen weakened to about **159.98** per dollar — the edge of the 160 level where traders expect Japan may intervene." },
        { t: "p", text: "Emerging-market currencies had their own stories. **Brazil's real** fell about 8% in a day after Lula's re-election in late October, and Brazilian assets stayed under pressure through November amid worries about public spending." },
        { t: "fiveq",
          happened: "The dollar index hit ~103.8, a 19-month high; the yen neared 160; the euro dipped below $1.10.",
          matters: "A strong dollar exports US monetary tightening to the rest of the world.",
          benefits: "Americans buying imports or travelling abroad.",
          hurt: "Japan, emerging markets with dollar debt, and energy importers.",
          takeaway: "The Fed's next move is being felt in every currency market before it happens." },
      ],
      right: [
        { t: "chart", type: "kv", title: "Currency marks, November", dot: "violet", rows: [
          ["Dollar index peak", "~103.8 (19 Nov)"], ["EUR/USD low", "~1.10 (late Nov)"], ["USD/JPY high", "~159.98 (12 Nov)"], ["Dollar index, 23 Nov", "~103.6"] ],
          source: "CNBC; Reuters via Euronext; Business Recorder; Vantage Markets." },
        { t: "sidebar", title: "Dollar index (DXY)", text: "A measure of the dollar against six major currencies, dominated by the euro (about 58% of the weight). A rise means the dollar buys more of those currencies." },
      ],
    },

    // ── 22 OIL ───────────────────────────────────────────────────────────
    {
      section: "Commodities · Energy", toc: "Oil & Energy",
      kicker: "Commodities",
      title: "Oil's 19% retreat",
      deck: "Brent snapped a four-month winning streak as Gulf barrels returned to market.",
      left: [
        { t: "lead", text: "Brent crude fell about **19%** in November, its first monthly decline since June, from late-October highs near $118. By 1 December it traded at about **$91**. The US Energy Information Administration put Brent's spot average for November at **$95.66** a barrel." },
        { t: "p", text: "Three forces drove it. Gulf exports recovered to near pre-war levels (see p.15). Libya's Sharara pipeline reopened, knocking 3.5% off Brent on 23 November. And Chinese refinery throughput fell in October, pointing to weaker demand and a possible surplus next year." },
        { t: "p", text: "The fall came despite continued attacks around Hormuz. It is a reminder that oil prices respond to barrels actually delivered, not just headlines — and that the war premium built into prices over the summer can unwind quickly once supply adapts." },
        { t: "fiveq",
          happened: "Brent fell ~19%, its first monthly drop since June, to ~$91 by 1 Dec.",
          matters: "Cheaper oil will lower headline inflation everywhere within months.",
          benefits: "Importers, airlines, drivers and central banks.",
          hurt: "Oil producers and the energy sector, the S&P's worst performer at –11.8%.",
          takeaway: "Supply adapted faster than the war escalated — and prices followed." },
      ],
      right: [
        { t: "chart", title: "Brent, 2026 ($/bbl)", dot: "red", data: [
          { label: "End-Jun", value: 72.92, display: "$73", tone: "muted" }, { label: "End-Sep", value: 103.5, display: "$104", tone: "violet" }, { label: "30 Oct", value: 117.64, display: "$118", tone: "red" }, { label: "1 Dec", value: 91.15, display: "$91", tone: "blue" } ],
          source: "Reuters; Nation Thailand; Trading Economics." },
        { t: "stats", items: [{ value: "–19%", label: "Brent, November", tone: "green" }, { value: "–11.8%", label: "S&P energy sector, November", tone: "red" }] },
        { t: "sidebar", title: "Spot vs futures", text: "The spot price is for oil delivered now; futures are for delivery later. In a shortage spot trades above futures; when supply returns the gap closes — one reason EIA spot averages differ from futures closes." },
      ],
    },

    // ── 23 GOLD ──────────────────────────────────────────────────────────
    {
      section: "Commodities · Gold", toc: "Gold & Precious Metals",
      kicker: "Commodities",
      title: "Gold's third straight loss",
      deck: "The metal fell to its lowest in more than a year as the dollar and rate expectations rose.",
      left: [
        { t: "lead", text: "Gold fell about **6.3%** in November, its third consecutive monthly loss, ending the month near **$3,630** an ounce. On 12 November it dropped 3% in a day to its lowest in more than a year, and a week later touched **$3,426** — its lowest since August 2025." },
        { t: "p", text: "The drivers were familiar: a stronger dollar, which makes gold dearer for non-US buyers, and rising expectations of a December Fed hike, which increase the opportunity cost of holding an asset that pays no interest. By one Reuters-cited measure gold is down more than 30% since the war began in late February." },
        { t: "p", text: "Silver has behaved very differently, with industrial demand pushing it up more than 120% this year, according to one dealer's data. The contrast underlines that gold is now trading as a rate-sensitive financial asset, not a crisis hedge." },
        { t: "fiveq",
          happened: "Gold fell ~6.3% to ~$3,630, a third monthly loss; low of $3,426 on ~19 Nov.",
          matters: "Gold's haven role is weakest when real interest rates are rising.",
          benefits: "Central banks and buyers accumulating at lower prices.",
          hurt: "Investors who bought near January's peak above $5,400.",
          takeaway: "Gold is being priced off the Fed, not the war." },
      ],
      right: [
        { t: "chart", title: "Gold, 2026 ($/oz)", dot: "gold", data: [
          { label: "Jan peak", value: 5405, display: ">$5,400", tone: "violet" }, { label: "Late Oct", value: 3996, display: "$3,996", tone: "gold" }, { label: "Nov low", value: 3426, display: "$3,426", tone: "red" }, { label: "End-Nov", value: 3630, display: "~$3,630", tone: "blue" } ],
          source: "Nation Thailand; 24/7 Wall St; Oilprice.com; Gulf News." },
        { t: "sidebar", title: "Opportunity cost", text: "What you give up by choosing one option over another. Holding gold means forgoing the interest a bond or deposit would pay — a cost that grows as rates rise." },
      ],
    },

    // ── 24 CRYPTO ────────────────────────────────────────────────────────
    {
      section: "Markets · Digital Assets", toc: "Cryptocurrency",
      kicker: "Digital assets",
      title: "Bitcoin's worst month since 2022",
      deck: "A quarter of bitcoin's value and a record sum of ETF money left in November.",
      left: [
        { t: "lead", text: "Bitcoin fell between **21% and 26%** in November, depending on the data provider and dates used — its steepest monthly decline since June 2022. Crypto Briefing put the fall at 23–25%, wiping out more than **$350 billion** of market value. By 1 December it was trading near **$60,000**." },
        { t: "p", text: "US spot bitcoin ETFs suffered record withdrawals: about **$5.8 billion** by Farside's tally, or **$6.2 billion** according to SoSoValue, beating June's record of $4.5 billion. BlackRock's IBIT accounted for most of it. Total ETF assets fell nearly 30% to about $69 billion." },
        { t: "p", text: "Bitcoin also posted eight straight weekly losses, its longest losing streak since 2022. Some large holders bought the dip: wallets holding 1,000–10,000 BTC added about 121,000 coins between late September and 21 November, according to CryptoQuant." },
        { t: "fiveq",
          happened: "Bitcoin fell ~21–26%; spot ETFs saw record outflows of $5.8–6.2bn.",
          matters: "The ETF investors who drove the 2025–26 rally are now driving the decline.",
          benefits: "Large buyers accumulating at lower prices.",
          hurt: "Recent buyers — the average ETF investor is now in the red, one analyst says.",
          takeaway: "Bitcoin traded as the most leveraged bet on risk appetite — and paid for it." },
      ],
      right: [
        { t: "chart", title: "Bitcoin monthly returns, 2026 (%)", dot: "violet", unit: "%", data: [
          { label: "Aug", value: 24.5, display: "~+25%", tone: "green" }, { label: "Sep", value: 6.3, display: "+6.3%", tone: "blue" }, { label: "Oct", value: -7.3, tone: "red" }, { label: "Nov", value: -23, display: "–21 to –26%", tone: "red" } ],
          source: "CoinGlass; Messari; Forklog; Crypto Briefing; The Block." },
        { t: "stats", items: [{ value: "–$5.8–6.2bn", label: "Spot bitcoin ETF flows, November — a record", tone: "red" }] },
        { t: "sidebar", title: "ETF flows", text: "Money moving into or out of exchange-traded funds. Because spot bitcoin ETFs must buy or sell actual bitcoin to match flows, large outflows translate directly into selling pressure." },
      ],
    },

    // ── 25 AI ────────────────────────────────────────────────────────────
    {
      section: "Theme · Artificial Intelligence", toc: "Artificial Intelligence",
      kicker: "Theme of the cycle",
      title: "AI meets the ballot box",
      deck: "Record revenue at Nvidia couldn't offset a new fear: that voters may limit where AI gets built.",
      left: [
        { t: "lead", text: "AI's November had two halves. On the business side, demand looked as strong as ever: Nvidia reported quarterly revenue of **$115.8 billion**, up 103%, and guided to $130 billion next quarter. On the political side, the outlook darkened." },
        { t: "p", text: "Data centres were a campaign issue in the midterms. Brookings had warned that losses for pro-data-centre candidates could fuel more moratoriums, and New York enacted the first one in July. When Democrats swept Congress, AI and data-centre stocks fell hardest: one report put the Nasdaq 100's drop at 4.5% on 5 November, with CoreWeave down 12% and Nebius 15%." },
        { t: "p", text: "None of the feared restrictions is federal law, and some analysts argued slower construction could even discipline Big Tech's spending. But the episode showed that the AI build-out depends not only on capital and chips, but on land, power and local consent — all of them political." },
        { t: "fiveq",
          happened: "Nvidia revenue hit $115.8bn, but a Democratic sweep triggered a ~$2tn AI-stock rout.",
          matters: "AI's growth now faces political limits on power and land, not just financial ones.",
          benefits: "Firms with data centres already built and powered.",
          hurt: "Neoclouds and developers planning new sites.",
          takeaway: "The next constraint on AI may be a zoning board, not a chip shortage." },
      ],
      right: [
        { t: "chart", type: "hbars", title: "AI-related moves, 5 Nov (%)", dot: "violet", data: [
          { label: "Nasdaq 100", value: -4.5 }, { label: "CoreWeave", value: -12 }, { label: "Nebius", value: -15.2 } ],
          source: "The Next Web; NPR/GPB; SCMP. Intraday figures vary." },
        { t: "stats", items: [{ value: "$115.8bn", label: "Nvidia quarterly revenue (+103%)", tone: "green" }] },
        { t: "sidebar", title: "Moratorium", text: "A temporary ban on an activity — here, approving or building new data centres — while rules are reviewed. New York's July moratorium was the first by a US state." },
      ],
    },

    // ── 26 CLIMATE / TRADE ───────────────────────────────────────────────
    {
      section: "Theme · Climate & Trade", toc: "Climate & Trade — COP31",
      kicker: "The connective tissue",
      title: "Antalya, without a pact",
      deck: "The UN climate summit agreed on dozens of technical issues — but not on fossil fuels or a headline deal.",
      left: [
        { t: "lead", text: "COP31, hosted in Antalya by Turkey with Australia from **9 to 22 November**, ended without adopting its headline cover decision, the **\"Antalya Pact\"**. The European Union and others objected over the language on phasing out fossil fuels and on climate finance." },
        { t: "p", text: "Negotiators did agree on **36** agenda items, including climate finance, adaptation and a just transition, and adopted guidance on international carbon markets under Article 6 of the Paris Agreement. The second global stocktake was launched, with countries due to assess their progress by COP33 in 2028. But drafts on the Mitigation Work Programme were rejected, leaving its future unclear." },
        { t: "p", text: "The backdrop explains the deadlock. A year of oil-price shocks has pushed energy security to the top of governments' agendas, while China's export surge — of solar panels, batteries and cars among much else — is reshaping both clean-energy supply chains and trade tensions." },
        { t: "fiveq",
          happened: "COP31 agreed 36 items and carbon-market rules, but no overall pact.",
          matters: "Without a headline deal, the push to phase down fossil fuels loses momentum.",
          benefits: "Carbon-market developers, from clearer Article 6 rules.",
          hurt: "Climate-vulnerable countries seeking stronger finance commitments.",
          takeaway: "Climate diplomacy made technical progress in a year when energy security won the argument." },
      ],
      right: [
        { t: "chart", type: "kv", title: "COP31 at a glance", dot: "green", rows: [
          ["Dates", "9–22 November 2026"], ["Hosts", "Turkey, with Australia"], ["Cover decision", "Not adopted"], ["Items agreed", "36"], ["Carbon markets", "Article 6 guidance adopted"], ["Next stocktake", "By COP33, 2028"] ],
          source: "UNFCCC; Carbon Brief; IISD ENB; Hürriyet Daily News." },
        { t: "sidebar", title: "Article 6", text: "The part of the Paris Agreement that lets countries trade emission reductions. Clear rules matter because they decide whether a carbon credit bought abroad genuinely represents a cut." },
      ],
    },

    // ── 27 DASHBOARD ─────────────────────────────────────────────────────
    {
      section: "Macro Dashboard", toc: "Macro Dashboard",
      kicker: "The four gauges", kickerTone: "blue",
      title: "Macro Dashboard",
      deck: "Inflation, rates, growth and jobs — November's readings side by side.",
      full: [
        { t: "gauges", items: [
          { title: "Inflation (latest)", dot: "gold", values: [{ value: "3.7%", label: "Euro area, Nov flash", tone: "gold" }, { value: "3.6%", label: "UK CPI, Oct" }, { value: "6.09%", label: "India CPI, Oct", tone: "red" }, { value: "+0.4%", label: "US CPI, Oct m/m" }], source: "Eurostat; ONS; MoSPI; BLS." },
          { title: "Policy rates", dot: "blue", values: [{ value: "4.00%", label: "BoE (+25bp)", tone: "blue" }, { value: "4.85%", label: "RBA (+25bp)", tone: "gold" }, { value: "3.25%", label: "BoK (+25bp)" }, { value: "6.25%", label: "Banxico (–25bp)" }], source: "Central banks, November 2026." },
          { title: "Growth", dot: "green", values: [{ value: "4.3%", label: "US Q3 (revised, ann.)", tone: "green" }, { value: "7.9%", label: "India Jul–Sep y/y", tone: "green" }, { value: "–0.1%", label: "Japan Q3 (ann.)", tone: "red" }, { value: "+35.2%", label: "China exports, Oct" }], source: "BEA; MoSPI; Cabinet Office; GACC." },
          { title: "US labour market", dot: "violet", values: [{ value: "–6k", label: "Payrolls, Nov", tone: "red" }, { value: "4.0%", label: "Unemployment, Nov" }, { value: "3.0%", label: "Wage growth, y/y" }], source: "BLS, released 4 December 2026." },
        ] },
        { t: "callout", title: "How the four fit together in November", text: "Growth stayed strong in the US and India and weak in Japan, while inflation began to turn in Europe but rose in India and the UK. Central banks kept tightening — three hikes in November and a half-point in India in early December — as the US job market stalled. Falling oil is the variable that could change all four readings by spring." },
      ],
    },

    // ── 28 COMPANY ───────────────────────────────────────────────────────
    {
      section: "Company Spotlight", toc: "Company Spotlight — Nvidia",
      kicker: "Company spotlight",
      title: "Nvidia's eleven days",
      deck: "The world's most important chipmaker lost its founder, posted record results without him, and took him back.",
      left: [
        { t: "lead", text: "On **12 November** Nvidia announced that Jensen Huang, its co-founder and chief executive for 33 years, had resigned as president, CEO and director, effective immediately, after days of scrutiny over his personal conduct and a board investigation into a foreign-intelligence effort targeting him. CFO Colette Kress became interim CEO." },
        { t: "p", text: "Five days later, Kress presented record results: revenue of **$115.8 billion**, up 103%, ahead of the roughly $109 billion expected, with a $130 billion forecast for next quarter and a new $150 billion buyback. Shares rose in after-hours trading, then fell; the stock dropped nearly **23%** in the week to 20 November." },
        { t: "p", text: "On **23 November** the board unanimously reinstated Huang, reportedly after lobbying from the White House. The shares jumped **31.5%** — their best day since 2003 — adding about **$940–952 billion** in value, the largest one-day gain for any stock. An investor has since sued the board for acting before its probe concluded, and on 3 December Huang told a Senate committee that Nvidia chips had been smuggled to China." },
        { t: "fiveq",
          happened: "Huang resigned 12 Nov, Nvidia beat estimates 17 Nov, and Huang was reinstated 23 Nov.",
          matters: "It showed how much value markets attach to a single leader — 'key-person risk'.",
          benefits: "Shareholders who held through the round trip.",
          hurt: "Governance credibility; investors who sold during the week of 16 Nov.",
          takeaway: "Nvidia's results proved the business is strong; its board proved the founder is irreplaceable." },
      ],
      right: [
        { t: "chart", type: "kv", title: "Nvidia, November 2026", dot: "green", rows: [
          ["12 Nov", "Huang resigns; Kress interim CEO"], ["17 Nov", "Revenue $115.8bn (+103%)"], ["Q4 guide", "$130bn"], ["Week to 20 Nov", "Shares ≈ –23%"], ["23 Nov", "Huang reinstated; shares +31.5%"], ["Value added, 23 Nov", "≈ $940–952bn (record)"] ],
          source: "TechCrunch; Investing.com; CNBC; Axios; StockAnalysis; NPR." },
        { t: "quote", text: "The quarter proved the company could run without him. The stock proved investors wouldn't let it.", by: "The Financial Frontier" },
        { t: "sidebar", title: "Key-person risk", text: "The danger that a company's value depends heavily on one individual. Investors usually price it quietly; Nvidia's November made it visible in dollars." },
      ],
    },

    // ── 29 COUNTRY ───────────────────────────────────────────────────────
    {
      section: "Country Spotlight", toc: "Country Spotlight — Brazil",
      kicker: "Country spotlight",
      title: "Brazil: Lula's fourth term, the market's first verdict",
      deck: "A comeback election victory sent Brazilian assets tumbling — and ended the central bank's rate cuts.",
      left: [
        { t: "lead", text: "On **25 October** Luiz Inácio Lula da Silva won Brazil's presidential runoff with about **52%** of the vote to Flávio Bolsonaro's 48%, securing a fourth, non-consecutive term. He had trailed in the first round — the first time since direct elections returned in 1989 that a candidate came from behind to win a runoff." },
        { t: "p", text: "Markets had rallied on hopes of a change of government — the Ibovespa topped 200,000 after the first round — so the result triggered a sharp reversal. The real fell about **8%** against the dollar on the day, after dropping as much as 12%, and a Tokyo-listed Brazil ETF fell about 15%. Investors fear higher public spending." },
        { t: "p", text: "The central bank responded with caution. On 4 November it held the Selic at **13.75%**, ending its easing cycle, with inflation projected at **5.6%** this year — above the 4.5% ceiling. Analysts warned long-term real rates could rise above 8% if fiscal worries persist." },
        { t: "fiveq",
          happened: "Lula won the runoff 52–48; the real fell ~8%; the central bank stopped cutting.",
          matters: "Brazil's fiscal path now sets its interest rates as much as its inflation does.",
          benefits: "Holders of dollar assets; savers earning a high Selic.",
          hurt: "Brazilian equity investors and borrowers.",
          takeaway: "Markets voted against the result — and the central bank took note." },
      ],
      right: [
        { t: "chart", title: "Brazil, the numbers (%)", dot: "gold", data: [
          { label: "Lula vote", value: 52, tone: "blue" }, { label: "Selic", value: 13.75, display: "13.75%", tone: "red" }, { label: "Infl. fcst 2026", value: 5.6, tone: "gold" }, { label: "Real, 26 Oct", value: -8, display: "≈–8%", tone: "red" } ],
          source: "Al Jazeera; Gulf News; Banco Central do Brasil; InvestingLive." },
        { t: "stats", items: [{ value: "1989", label: "First runoff comeback since direct elections returned", tone: "gold" }] },
        { t: "sidebar", title: "Fiscal dominance", text: "When worries about government debt start to drive interest rates and inflation, the central bank loses some of its power — any rate it sets must also compensate investors for fiscal risk." },
      ],
    },

    // ── 30 CHARTS ────────────────────────────────────────────────────────
    {
      section: "Charts That Explain the Month", toc: "Charts That Explain the Month",
      kicker: "Data",
      title: "Three charts that explain November",
      top: [
        { t: "cards", cols: 3, items: [
          { title: "1 · The unwind", dot: "red", text: "Oil –19%, bitcoin ~–23%, gold –6%." },
          { title: "2 · Still tightening", dot: "blue", text: "BoE, RBA, BoK up 25bp; RBI 50bp in Dec." },
          { title: "3 · Still growing", dot: "green", text: "US 4.3%, India 7.9%; Japan –0.1%." },
        ] },
      ],
      full: [
        { t: "g2", left: [
          { t: "chart", title: "Chart 1 · November returns (%)", dot: "red", unit: "%", data: [{ label: "Gold", value: -6.3, tone: "gold" }, { label: "Brent", value: -19, tone: "red" }, { label: "Bitcoin", value: -23, display: "≈–23%", tone: "violet" }], source: "Nation Thailand; Reuters; Crypto Briefing." },
          { t: "chart", title: "Chart 2 · Policy-rate changes (bp)", dot: "blue", data: [{ label: "BoE", value: 25, tone: "blue" }, { label: "RBA", value: 25, tone: "blue" }, { label: "BoK", value: 25, tone: "blue" }, { label: "Banxico", value: -25, tone: "red" }], source: "Central banks, November 2026." },
        ], right: [
          { t: "chart", title: "Chart 3 · Latest growth (%)", dot: "green", unit: "%", data: [{ label: "US Q3 (ann.)", value: 4.3, tone: "green" }, { label: "India (y/y)", value: 7.9, tone: "gold" }, { label: "Japan (ann.)", value: -0.1, tone: "red" }], source: "BEA; MoSPI; Cabinet Office." },
          { t: "callout", title: "Read together", text: "Chart 1 shows the year's speculative bets unwinding. Chart 2 shows why: central banks are still raising the price of money. Chart 3 shows they can — most big economies are still growing fast, with Japan the exception." },
        ] },
        { t: "note", text: "All figures sourced from the institutions listed on p.36. Charts are drawn to the values shown and are not to a common scale." },
      ],
    },

    // ── 31 INFOGRAPHIC ───────────────────────────────────────────────────
    {
      section: "Infographic", toc: "Infographic: Where the Money Went",
      kicker: "The month at a glance",
      title: "Where the money went",
      deck: "Out of oil, crypto, gold and AI; into the dollar, cash and — briefly — Nvidia.",
      full: [
        { t: "g2", left: [
          { t: "flows", title: "The unwind of November", items: [
            { label: "Out of oil", width: 64, dir: "out", tag: "Brent –19%" },
            { label: "Out of bitcoin ETFs", width: 58, dir: "out", tag: "–$5.8–6.2bn" },
            { label: "Out of AI & data-centre stocks", width: 52, dir: "out", tag: "~$2tn, 5 Nov" },
            { label: "Out of gold", width: 30, dir: "out", tag: "–6.3%" },
            { label: "Into the dollar", width: 46, tag: "19-month high" },
            { label: "Into Nvidia, 23 Nov", width: 60, tag: "+$940bn+ in a day" } ],
            note: "Widths illustrate direction and rough scale, not measured flows." },
        ], right: [
          { t: "bignums", items: [
            { kicker: "Biggest number", value: "$952bn", label: "Nvidia's one-day gain, upper estimate" },
            { kicker: "Boldest move", value: "+50bp", label: "RBI hike to 6.00%, 4 Dec", tone: "blue" },
            { kicker: "Biggest surprise", value: "–6k", label: "US payrolls, November", tone: "red" } ] },
        ] },
        { t: "strip", items: [{ value: "4.3%", label: "US Q3 GDP (revised)" }, { value: "–19%", label: "Brent, November" }, { value: "3.7%", label: "Euro-area inflation" }, { value: "4.00%", label: "BoE Bank Rate" }] },
      ],
    },

    // ── 32 EXPLAINER ─────────────────────────────────────────────────────
    {
      section: "Economic Explainer", toc: "Explainer: When Jobs Fall and Unemployment Falls Too",
      kicker: "Economics, explained",
      title: "How can unemployment fall when jobs disappear?",
      deck: "America lost 6,000 jobs in November and its unemployment rate went down. Both numbers are right.",
      left: [
        { t: "lead", text: "The US jobs report combines **two separate surveys**. The payroll figure — the 6,000 jobs lost — comes from a survey of about 120,000 businesses and government agencies. The unemployment rate comes from a survey of about 60,000 households." },
        { t: "p", text: "The unemployment rate is the share of the **labour force** — people working or actively looking for work — who don't have a job. If some job-seekers stop looking, they leave the labour force entirely, and the rate can fall even though no one found work. In November participation slipped from 61.9% to 61.8%." },
        { t: "p", text: "The two surveys also measure different things. The payroll survey counts **jobs**, so a person with two jobs counts twice; the household survey counts **people**, including the self-employed. Over short periods they can disagree, and both carry wide error bands — one analysis put the 90% confidence range around November's –6,000 at roughly –128,000 to +116,000." },
        { t: "p", text: "That's why economists look at three-month averages, revisions, wage growth and participation together. A single month's payroll number is a noisy snapshot, not a verdict." },
      ],
      right: [
        { t: "chart", type: "ladder", title: "Two surveys, one report", dot: "gold", steps: [
          { value: "Firms", label: "Payroll survey: **–6,000 jobs** in November", tone: "red" },
          { value: "Homes", label: "Household survey: unemployment **4.0%**", tone: "blue" },
          { value: "LFPR", label: "Participation fell to **61.8%** — fewer job-seekers", tone: "violet" },
          { value: "±", label: "Error band on payrolls: about ±120,000", tone: "gold" } ], source: "BLS Employment Situation, 4 Dec 2026; Fox Business; Green Leaf Trust." },
        { t: "sidebar", title: "Labour-force participation", text: "The share of working-age adults who are either employed or looking for work. It falls when people retire, study, care for family or give up searching." },
        { t: "callout", title: "The takeaway", text: "A falling unemployment rate is good news only if people are finding jobs — not if they're giving up looking." },
      ],
    },

    // ── 33 VOCAB ─────────────────────────────────────────────────────────
    {
      section: "Vocabulary Builder", toc: "Vocabulary",
      kicker: "Speak the language",
      title: "Ten terms from this issue",
      deck: "Every phrase below appeared in November's stories.",
      full: [
        { t: "terms", items: [
          { term: "Key-person risk", def: "When a company's value depends on one individual (p.28)." },
          { term: "Concentration risk", def: "When a few giants dominate an index (p.19)." },
          { term: "Term premium", def: "Extra yield for holding a long bond (p.20)." },
          { term: "Participation rate", def: "Share of adults working or looking for work (p.32)." },
          { term: "Fiscal dominance", def: "When government debt worries drive interest rates (p.29)." },
          { term: "Moratorium", def: "A temporary ban — here, on new data centres (p.25)." },
          { term: "Ship-to-ship transfer", def: "Moving oil between tankers at sea (p.15)." },
          { term: "Opportunity cost", def: "What you give up by choosing one option (p.23)." },
          { term: "ETF flows", def: "Money moving into or out of exchange-traded funds (p.24)." },
          { term: "Article 6", def: "The Paris Agreement's carbon-trading rules (p.26)." },
        ] },
        { t: "callout", title: "Try it yourself", text: "\"Key-person risk hit the index through concentration, while ETF outflows and a falling term premium followed oil lower.\" Decoded: one CEO's exit moved the whole market because a few firms dominate it, while investors pulled money from bitcoin funds and long-term bond yields eased as oil fell." },
      ],
    },

    // ── 34 LIGHTER ───────────────────────────────────────────────────────
    {
      section: "The Lighter Side", toc: "The Lighter Side",
      kicker: "Because economics can be fun",
      title: "The Lighter Side",
      deck: "A little play before you go — every puzzle drawn from this month's real stories.",
      full: [
        { t: "g2", left: [
          { t: "puzzle", icon: "🎯", title: "Guess the Company", dot: "gold", paras: ["Three clues, one November headline-maker:"], list: ["It reported $115.8 billion of revenue in a quarter.", "Its CEO left and came back within eleven days.", "It added more value in one day than any stock in history."], answer: "Nvidia" },
          { t: "puzzle", icon: "🧠", title: "Trivia: true or false?", dot: "blue", paras: ["\"If US unemployment falls, the economy must have added jobs.\""], answer: "False — in November jobs fell by 6,000 while unemployment dropped to 4.0%, because fewer people were looking for work." },
          { t: "puzzle", icon: "🛍️", title: "Scale check", dot: "green", paras: ["Americans spent a record **$15.6 billion** online on Cyber Monday, says Adobe. Nvidia added about **60 times** that in market value on 23 November alone."] },
        ], right: [
          { t: "meme", head: "Nvidia's board, November 2026:", a: "12 Nov: We accept your resignation.", b: "23 Nov: Actually, could you come back?", emoji: "🔁", caption: "the eleven-day sabbatical" },
          { t: "puzzle", icon: "🔢", title: "By the numbers", dot: "violet", paras: ["Match the number to the story:"], rows: [["4.3%", "US Q3 GDP, revised"], ["4.85%", "RBA cash rate"], ["–6,000", "US payrolls, Nov"], ["7 Feb 2027", "ECB handover"]] },
          { t: "puzzle", icon: "🃏", title: "Cryptic clue", dot: "gold", paras: ["\"I fell 19% while the war went on. Barrels came back; my premium didn't. What am I?\""], answer: "Brent crude" },
        ] },
        { t: "callout", icon: "😅", title: "The groan zone · three jokes we're not sorry for", text: "• Nvidia's CEO came back after eleven days. Shareholders called it the shortest *gap year* in history.  • Oil fell 19% in a month. Traders said it finally *ran out of gas*.  • Bitcoin had eight straight losing weeks. HODL now stands for *Hold On, Dropping Lower*." },
        { t: "note", text: "All puzzles use figures reported for November 2026. Sources on p.36." },
      ],
    },

    // ── 35 CLOSE ─────────────────────────────────────────────────────────
    {
      section: "History · Culture · Ahead", toc: "History · Picks · The Month Ahead",
      kicker: "To close",
      title: "This month in history · What to read · The month ahead",
      full: [
        { t: "cards", cols: 3, items: [
          { title: "⏳ This month in history", dot: "gold", paras: ["In November 1997 Hokkaido Takushoku Bank and Yamaichi Securities collapsed within weeks of each other, deepening Japan's financial crisis.", "This month Japan's economy shrank again — a reminder of how long the shadow of that decade has been."], source: "Historical context." },
          { title: "📚 Frontier picks", dot: "blue", paras: ["**Read:** the Bank of England's November Monetary Policy Report — the clearest case for why it hiked.", "**Listen:** an explainer on the payroll and household surveys before the next jobs report.", "**Watch:** coverage of Jensen Huang's 3 December Senate testimony."], source: "Recommendations, not endorsements." },
          { title: "📅 The month ahead", dot: "violet", paras: ["**Watch for:** the Fed (8–9 Dec), US November CPI (10 Dec), ECB and BoE (17 Dec), Banxico (18 Dec), the BoJ's December meeting, final euro HICP (17 Dec) and the Q3 GDP third estimate (23 Dec)."], source: "Forward-looking; not investment advice." },
        ] },
        { t: "table", title: "The November diary — key dates", dot: "gold", head: ["Date", "Event", "Page"], rows: [
          ["3 Nov", "US midterms; RBA hikes to 4.85%", "05, 18"],
          ["4 Nov", "Dow +3%; Brazil holds Selic at 13.75%", "19, 17"],
          ["5 Nov", "S&P –4.4%; BoE hikes to 4.00%; Banxico cuts to 6.25%", "05, 11, 17"],
          ["6 Nov", "US October jobs: +165k, 4.1%", "07"],
          ["10 Nov", "US October CPI: +0.4% m/m", "07"],
          ["12 Nov", "Huang resigns; India CPI 6.09%; yen ~160", "28, 14, 21"],
          ["16 Nov", "Japan Q3 GDP –0.1%; China October data", "12, 13"],
          ["17 Nov", "Nvidia revenue $115.8bn", "28"],
          ["18 Nov", "UK CPI 3.6%", "11"],
          ["19 Nov", "SARB holds 4–3; dollar index ~103.8", "16, 21"],
          ["22 Nov", "COP31 ends without a pact", "26"],
          ["23 Nov", "Huang reinstated; Nvidia +31.5%", "28"],
          ["25 Nov", "US Q3 GDP revised to 4.3%", "06"],
          ["26 Nov", "BoK hikes to 3.25%; Hernández de Cos nominated", "18, 10"],
          ["29–30 Nov", "OPEC+ defers 2027 quotas; India GDP 7.9%", "15, 14"] ],
          source: "Compiled from the sources on p.36." },
      ],
    },

    // ── 36 SOURCES ───────────────────────────────────────────────────────
    {
      section: "Sources & Method", toc: "Sources & Method",
      kicker: "Sources & method",
      title: "Where every number came from",
      full: [
        { t: "sources", items: [
          "BEA — GDP second estimate, Q3 2026 (25 Nov); Fox Business; InvestingLive; StockAnalysis.",
          "BLS — Employment Situation, October (6 Nov) and November (4 Dec) 2026; CPI, October 2026 (10 Nov); Benzinga; Fox Business; Green Leaf Trust.",
          "Federal Reserve; InvestingLive; Portfolio Adviser; CNBC — Fed expectations and the dollar.",
          "CNBC; NPR/GPB; SCMP; The Next Web; Brookings — midterm market reaction and data centres.",
          "Eurostat flash HICP, November 2026 (1 Dec); FXStreet; Orain. European Council; Euronews; DNB — ECB succession.",
          "Bank of England — November 2026 decision and MPR; ONS — CPI October 2026 (18 Nov).",
          "Cabinet Office via Trading Economics, The Star, InvestingLive — Japan GDP.",
          "NBS China (16 Nov); GACC; China Briefing; Continuum Economics — China activity and exports.",
          "MoSPI — Q2 FY27 GDP (30 Nov) and CPI October 2026; RBI — MPC resolution, 4 Dec 2026; Moneylife.",
          "Reuters via Nation Thailand; Trading Economics; EIA STEO; Oil & Gas Journal; OPEC — oil and OPEC+.",
          "SARB; Stats SA; Ghana Statistical Service; NBS Nigeria via Nairametrics; DG Trésor — Africa.",
          "Banco Central do Brasil (Copom 282); Banxico; INEGI via Trading Economics and Scotiabank; Al Jazeera; Gulf News — Latin America.",
          "RBA; NAB; Market Index; Bank of Korea via Korea Times and Korea JoongAng Daily.",
          "YCharts; Chase; Prime Financial; Defiant Capital; INDmoney; FX Broker Trust — equities.",
          "Portfolio Terminal; Basis Point; Treasury par yield curve — Treasury yields.",
          "CNBC; Reuters via Euronext; Business Recorder; Vantage Markets — currencies.",
          "Nation Thailand; 24/7 Wall St; Oilprice.com — gold. Crypto Briefing; The Block; ForkLog; Cointelegraph — bitcoin and ETFs.",
          "TechCrunch; CNBC; Axios; StockAnalysis; Investing.com; NPR; PBS — Nvidia.",
          "UNFCCC; Carbon Brief; IISD ENB — COP31. Adobe Analytics — Cyber Week spending.",
        ] },
        { t: "callout", title: "Method", text: "We separate fact (sourced figures), analysis (our reading) and opinion (labelled). Where sources disagreed — on bitcoin's fall, ETF outflows, Nvidia's one-day gain or index returns — we give the range. Reasons for Jensen Huang's resignation are reported as described by the outlets cited. Data published in early December about November, and the RBI's 4 December decision, are included and dated. The Financial Frontier is an educational publication. Nothing herein is investment advice." },
      ],
    },
  ],
};
