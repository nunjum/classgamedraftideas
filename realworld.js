/* "The real backstory": the documented cases behind each (fictional) level.
   Shown at the end of every level and in the Backstories section of the home page.
   Every claim here should trace to a linked source. Re-check sources before each class,
   because several cases are ongoing. Last checked: 30 Nov 2026. */
(function(){
  const R = {
    bingo: {
      title:'The ILO Indicators of Forced Labour',
      lead:'The eleven squares on your card come straight from the International Labour Organization\'s Indicators of Forced Labour, a field guide for labour inspectors, police, unions, and NGOs.',
      facts:[
        'The indicators were developed by the ILO\'s Special Action Programme to Combat Forced Labour (SAP-FL). They build on the definition in the Forced Labour Convention, 1930 (No. 29): work demanded under threat of a penalty, which the person did not offer to do voluntarily.',
        'The ILO says a single indicator can sometimes be enough to point to forced labour. In other cases, investigators need several indicators together. That\'s why the game rewards patterns, not single marks.',
        'A revised edition was published in 2025 for frontline practitioners. The ILO and the International Organisation of Employers (IOE) also publish a business handbook built on the 11 indicators, which estimates forced labour affects more than 27 million people.'
      ],
      maps:['The eleven ILO squares are the real list, word for word.','The crime squares (shell company, re-melted gold, transshipment) come from the later levels.'],
      sources:[
        ['ILO: Indicators of Forced Labour (first edition)','https://www.ilo.org/publications/ilo-indicators-forced-labour'],
        ['ILO: Indicators of Forced Labour (2025 revised edition)','https://www.ilo.org/publications/ilo-indicators-forced-labour-1'],
        ['ILO & IOE: Combating Forced Labour, a handbook for employers and business (3rd ed.)','https://www.ilo.org/publications/combating-forced-labour-handbook-employers-and-business-1'],
      ]
    },
    customs: {
      title:'The Uyghur Forced Labor Prevention Act, and the fishing boats the US blocked',
      lead:'"Kestrel Province" stands in for Xinjiang. Rule R1, which presumes forced labor and makes the importer prove otherwise, is how US law actually works there.',
      facts:[
        'Under the Uyghur Forced Labor Prevention Act (UFLPA), goods made wholly or partly in Xinjiang, or by any company on the UFLPA Entity List, are presumed to be made with forced labor. The presumption can be rebutted, but the importer has to prove it.',
        'On 3 August 2026, the Department of Homeland Security added 43 companies to the Entity List, the biggest single addition since the law passed, bringing the total to 187. Sectors included aluminum, apparel, copper, cotton, and tomatoes.',
        'Of those 43 additions, 19 are located outside Xinjiang. A clean-looking "origin" isn\'t enough, which is the lesson of shipment S-101.',
        'At sea, US Customs and Border Protection (CBP) has issued Withhold Release Orders against named fishing vessels, including the Da Wang, the Yu Long No. 2, and the Lien Yi Hsing No. 12, and against a fleet owned by Dalian Ocean Fishing. CBP points to vulnerable migrant crews working on boats that can stay out for months without reaching port.',
        'Enforcement shifts with politics. Law-firm analysis of CBP\'s own figures notes that UFLPA detentions fell after January 2025, before the 2026 list expansion. The game\'s Pressure meter stands for exactly this.'
      ],
      maps:['S-101 t-shirts: Xinjiang cotton through a third country.','S-104 shrimp: Withhold Release Orders against distant-water fishing vessels.','S-106 tomato paste: tomatoes are one of the UFLPA priority sectors.','The trade minister\'s call: diplomatic pushback after each list expansion.'],
      disputed:'China\'s Ministry of Commerce condemned the 2026 additions as economic coercion. The game\'s Pressure meter stands for that kind of pushback.',
      sources:[
        ['Covington: DHS expands UFLPA Entity List amid intensifying enforcement (Aug 2026)','https://www.cov.com/en/news-and-insights/insights/2026/08/dhs-expands-uflpa-entity-list-amid-intensifying-enforcement-landscape'],
        ['Troutman Pepper: DHS adds 43 companies to UFLPA Entity List (Aug 2026)','https://www.troutman.com/insights/dhs-adds-43-companies-to-uflpa-entity-list-in-largest-ever-single-expansion-effective-august-3/'],
        ['Kelley Drye: Largest expansion of the UFLPA Entity List (Jul 2026)','https://www.kelleydrye.com/viewpoints/blogs/trade-and-manufacturing-monitor/u-s-government-announces-largest-expansion-of-the-uflpa-entity-list-in-history-continues-focus-on-forced-labor-trade-enforcement'],
        ['CBP: Withhold Release Order on a longliner fishing vessel','https://www.cbp.gov/node/372483'],
        ['CBP: Detention order on seafood harvested with forced labor (Yu Long No. 2, 2020)','https://cbp.gov/newsroom/national-media-release/cbp-issues-detention-order-seafood-harvested-forced-labor'],
        ['Global Times via GlobalSecurity: China responds to UFLPA additions (Aug 2026)','https://www.globalsecurity.org/wmd/library/news/china/2026/08/china-260801-globaltimes01.htm'],
      ]
    },
    tiers: {
      title:'Tracing Xinjiang cotton through the tiers',
      lead:'The hoodie trail mirrors a real enforcement problem: the cotton is hidden at Tier 3 and Tier 4, while the brand\'s audits stop at Tier 1.',
      facts:[
        'In an earlier expansion, the US added 26 China-based cotton traders and warehouses to the UFLPA Entity List in one go. Most operate outside Xinjiang, but the US had reasonable cause to believe they source Xinjiang cotton.',
        'That\'s why investigators work tier by tier: the factory a brand audits is rarely where the risk sits.',
        'The 2026 additions again targeted apparel and cotton, and 19 of the 43 new entities are located outside Xinjiang.'
      ],
      maps:['Brightloom (Tier 1) is clean on paper; Kestrel Spinning (Tier 3) is the real exposure.','The "2 independent sources" rule mirrors newsroom and NGO verification standards.'],
      sources:[
        ['Sandler, Travis & Rosenberg: Imports banned from Chinese textile companies','https://www.strtrade.com/trade-news-resources/str-trade-report/may/imports-banned-from-chinese-textile-companies-for-forced-labor-concerns'],
        ['Kelley Drye: Largest expansion of the UFLPA Entity List (Jul 2026)','https://www.kelleydrye.com/viewpoints/blogs/trade-and-manufacturing-monitor/u-s-government-announces-largest-expansion-of-the-uflpa-entity-list-in-history-continues-focus-on-forced-labor-trade-enforcement'],
      ]
    },
    refinery: {
      title:'Sudan\'s war gold and the UAE refining hub',
      lead:'"Eastern Ressa" and "Port Saffra" stand in for Darfur and Dubai. The lots you reviewed follow patterns documented by investigators and courts.',
      facts:[
        'In November 2025, the head of Sudan\'s state-owned Sudanese Mineral Resources Company estimated that 80% of the country\'s gold exports were being smuggled out.',
        'In October 2025, The Sentry reported that businessmen tied to the Rapid Support Forces (RSF) set up companies in the UAE, including jewelers, an interior design firm, and a consultancy, as part of a network turning smuggled gold into hard currency. That\'s the pattern behind lot A-4\'s "aviation services" front company.',
        'A 2026 Swissaid report found the UAE imported at least 591 tonnes of illicit gold (about $74 billion) in 2024, and called it by far the main destination for gold linked to armed conflicts in Africa.',
        'The OECD\'s Gold Supplement treats recycled or "scrap" gold as a known laundering route for conflict gold. That\'s lot A-5\'s "recycled jewelry."'
      ],
      maps:['The 5-step stepper is the OECD Due Diligence Guidance framework.','Lot A-3: smuggled gold re-exported through a transit country with little production of its own.'],
      disputed:'The UAE publicly denies supporting the RSF and did not immediately respond to the Swissaid findings. Treat these as findings of named reports, not court verdicts.',
      sources:[
        ['Steptoe: The Gold Nile, Sudan\'s civil war and the gold trade','https://www.steptoe.com/en/news-publications/stepwise-risk-outlook/the-gold-nile-sudans-civil-war-and-the-gold-trade.html?tab=overview'],
        ['The Sentry: The RSF\'s business network in the UAE (Oct 2025)','https://thesentry.org/reports/sudan-rsf-business-network-in-the-uae/'],
        ['AP via NY1: Gold smuggled from war zones entered the UAE despite new regulations (Nov 2026)','https://ny1.com/nyc/all-boroughs/ap-top-news/2026/11/13/gold-smuggled-from-war-zones-entered-the-uae-despite-new-regulations-report-says'],
        ['Chatham House: Gold and war in Sudan (2025)','https://www.chathamhouse.org/2025/03/gold-and-war-sudan/04-how-sudans-gold-sector-connects-regional-conflict-ecosystem'],
        ['OECD: Due Diligence Guidance for minerals, incl. Gold Supplement','https://mneguidelines.oecd.org/mining.htm'],
      ]
    },
    summit: {
      title:'Real accords, real loopholes',
      lead:'The clauses you negotiated mirror tools that exist today, and the gaps between them.',
      facts:[
        'EU Forced Labour Regulation (EU) 2024/3015: bans products made with forced labour from the EU market, imported or made in the EU, in every sector. It applies from 14 December 2027.',
        'Unlike the US UFLPA, the EU regulation does not presume forced labour for particular regions. That\'s the "case-by-case review" loophole debate in clause C1. A public risk database will flag high-risk products and areas.',
        'The US layered on Section 301 forced-labor tariffs covering 60 economies, effective 24 July 2026, one week before the big UFLPA list expansion.',
        'Beneficial ownership (clause C2): in 2025, the US exempted all US-created companies from reporting their beneficial owners under the Corporate Transparency Act.'
      ],
      maps:['C1 import ban: UFLPA (presumption) vs. the EU regulation (case-by-case).','C2 registers: the Corporate Transparency Act rollback.','C3 gold: OECD due diligence.','Crisis cards: real diplomatic pushback and price shocks.'],
      sources:[
        ['European Commission: Forced Labour Regulation','https://single-market-economy.ec.europa.eu/single-market/goods/forced-labour-regulation_en'],
        ['Sidley: EU Forced Labor Regulation moves toward implementation (Jul 2026)','https://www.sidley.com/en/insights/newsupdates/2026/07/eu-forced-labor-regulation-moves-toward-implementation--how-companies-should-prepare'],
        ['Covington: UFLPA expansion and Section 301 forced labor tariffs (Aug 2026)','https://www.cov.com/en/news-and-insights/insights/2026/08/dhs-expands-uflpa-entity-list-amid-intensifying-enforcement-landscape'],
        ['FinCEN: Beneficial ownership quick reference','https://www.fincen.gov/boi/quick-reference'],
      ]
    },
    shirt: {
      title:'Where the money in a T-shirt goes',
      lead:'The reference split comes from the Clean Clothes Campaign\'s widely cited breakdown of a €29 T-shirt made in Bangladesh and sold in Europe.',
      facts:[
        'In that breakdown, the largest share (about 59%) goes to the retailer. Pay to the worker who sewed it is about 0.6%, roughly €0.18.',
        'A 2026 Public Eye and Clean Clothes Campaign report, Squeezed Dry, found that 61% of cotton T-shirts imported into the EU are made in Bangladesh. The average EU import price was just US$2.67 in 2025.',
        'The same research finds brands pay about 30% less in real terms for a cotton T-shirt than 25 years ago.',
        'An ILO paper notes that paying 10–20 cents more per T-shirt would let an Indian supplier double its workers\' wages. That\'s the logic of the living-wage slider.'
      ],
      maps:['The reveal split follows the Clean Clothes Campaign breakdown, rescaled to $30.','The worker profiles (Rina, Sunil, Ayesha) are composites with ILLUSTRATIVE numbers. Replace them with your garment wage dashboard data.'],
      disputed:'Brands rarely disclose purchase prices or wages, so every breakdown like this is an estimate. H&M, for example, told the researchers that their figures did not match the company\'s internal data.',
      sources:[
        ['Clean Clothes Campaign: Breakdown poster (€29 T-shirt)','https://cleanclothes.org/file-repository/poster-flyer-29-nov.pdf'],
        ['Clean Clothes Campaign: Fashion\'s secret pricing (2026)','https://cleanclothes.org/news/2026/fashions-secret-pricing-workers-suffer-as-brands-defy-inflation-for-decades'],
        ['Public Eye: 13 dollars for a kilo of T-shirts / Squeezed Dry','https://www.publiceye.ch/en/topics/fashion/13-dollars-for-a-kilo-of-t-shirts'],
        ['Supply Chain Dive: How low T-shirt pricing impacts supplier labor conditions','https://www.supplychaindive.com/news/how-low-t-shirt-pricing-impacts-supplier-labor-conditions-report/823396/'],
        ['ILO: paper on wages and pricing in garment supply chains (PDF)','https://www.ilo.org/media/424096/download'],
      ]
    },
    town: {
      title:'Kabwe, Zambia',
      lead:'Ferrum Ridge is fictional, but its timeline closely follows Kabwe, a town still severely contaminated by a century of lead and zinc mining.',
      facts:[
        'The Kabwe mine operated from 1915 to 1994. It was part of the Anglo American Group from 1925 to 1974, and was then transferred to the Zambian state-owned company ZCCM.',
        'According to the claimants\' lawyers (Leigh Day), medical studies over more than 45 years have repeatedly found very high lead levels in a large share of young children in Kabwe, and mine doctors\' reports from the early 1970s recorded child deaths from lead poisoning.',
        'About 140,000 women and children filed a proposed class action in South Africa against Anglo American South Africa. In December 2023, the Johannesburg High Court refused to certify it. In April 2024, the same court granted permission to appeal, and the case went to the Supreme Court of Appeal.'
      ],
      maps:['Decade 1–5: colonial-era concession, then state ownership.','"Who do you even sue?" mirrors the real dispute over who is liable for decades of earlier operations.','Green-zinc reprocessing (decade 10) mirrors current debates over reworking old waste piles.'],
      disputed:'Anglo American denies liability and points to ZCCM, the state company that took over in 1974. Its spokesperson called the claim misconceived. The case was still being litigated at last check, so verify its status before class.',
      sources:[
        ['Leigh Day: Kabwe claim to be heard at the Supreme Court of Appeal (Oct 2025)','https://www.leighday.co.uk/news/press-releases/2025-news/zambian-lead-poisoning-claim-against-anglo-american-to-be-heard-at-supreme-court-of-appeal-in-south-africa/'],
        ['Leigh Day: Claimants win permission to appeal (Apr 2024)','https://www.leighday.co.uk/news/press-releases/2024-news/zambian-lead-poisoning-claimants-win-permission-to-appeal-class-action-against-anglo-american/'],
        ['Mining.com / Reuters: South African court denies class action (Dec 2023)','https://www.mining.com/web/south-african-court-denies-class-action-against-anglo-american/'],
        ['Leigh Day: UN bodies may intervene in the Kabwe case (2022)','https://www.leighday.co.uk/latest-updates/news/2022-news/court-rules-united-nations-agencies-can-intervene-in-kabwe-lead-poisoning-class-action/'],
      ]
    },
    boss: {
      title:'Shell companies, front firms, and the ownership gap',
      lead:'Hydra Holdings is fictional. The tools it uses (shell companies, nominee directors, trusts, and front businesses) appear again and again in real investigations.',
      facts:[
        'In the Sudan case, The Sentry traced RSF-linked businessmen to companies registered in the UAE, from jewelers to a consultancy. That\'s the real-world version of Hydra\'s front companies.',
        'In March 2025, FinCEN issued an interim rule exempting all US-created companies and their beneficial owners from the Corporate Transparency Act\'s reporting requirement. A 2026 final rule kept that narrowing in place.',
        'Investigators instead rely on leaks, court records, trade data, and corporate-registry graphs: the same moves you made with your subpoenas.'
      ],
      maps:['Paragon Nominees and R. Castellan: real nominee-director practices.','The Cobalt Family Trust and its single beneficiary: the trust structures that hide who ultimately benefits.','The Sayari-style graph you used is how professionals map these networks.'],
      sources:[
        ['The Sentry: The RSF\'s business network in the UAE','https://thesentry.org/reports/sudan-rsf-business-network-in-the-uae/'],
        ['FinCEN: Beneficial ownership information (BOI) reporting','https://www.fincen.gov/BOI'],
        ['FinCEN: Final rule narrowing BOI reporting (2026, PDF)','https://www.fincen.gov/system/files/2026-08/BOIFinalRuleforFR.pdf'],
      ]
    },
  };

  function backstoryHTML(id, {open=true}={}){
    const b = R[id]; if(!b) return '';
    const esc = FinalBoss.util.esc;
    return `<details class="backstory" ${open?'open':''}>
      <summary><span class="kick">The real backstory</span><span class="bt">${esc(b.title)}</span><span class="chev">+</span></summary>
      <div class="bs-body">
        <p class="bs-lead">${esc(b.lead)}</p>
        <div class="bs-cols">
          <div><h4>What happened</h4><ol>${b.facts.map(f=>`<li>${esc(f)}</li>`).join('')}</ol></div>
          <div><h4>How the game maps to it</h4><ul>${b.maps.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>
            ${b.disputed?`<h4>Disputed / ongoing</h4><p class="bs-disp">${esc(b.disputed)}</p>`:''}</div>
        </div>
        <h4>Sources</h4>
        <ul class="bs-src">${b.sources.map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])} →</a></li>`).join('')}</ul>
        <p class="bs-note">All companies and people in the game are fictional. This panel describes the real cases that inspired it. Last checked 30 Nov 2026; several cases are ongoing.</p>
      </div></details>`;
  }
  FinalBoss.REAL = R;
  FinalBoss.backstoryHTML = backstoryHTML;
})();
