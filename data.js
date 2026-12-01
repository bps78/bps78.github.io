/* ==========================================
   PORTFOLIO CONTENT — EDIT HERE
   To add a project, duplicate an object below.
   Categories: "sports", "product", "research"
   Visuals: menu, baseball, shrine, march, oscar, cfp, autochef
   ========================================== */

window.PORTFOLIO = {
  name: "Ben Schweitzer",
  email: "bps78@icloud.com",
  projects: [
    {
      id: "menumeter", number: "01", category: "product", categoryLabel: "PRODUCT / AI", year: "2026", featured: true,
      title: "MenuMeter", subtitle: "Restaurant profitability analytics",
      summary: "AI-assisted menu costing, sales analysis, and profitability recommendations.",
      metric: "BUILT & DEPLOYED", visual: "menu", thumbnail: "assets/projects/menumeter-dashboard.webp", thumbnailAlt: "MenuMeter landing page with restaurant analytics dashboard and sales insights", thumbnailTag: "PRODUCT SCREENSHOT", stack: ["Python", "Streamlit", "OpenAI API", "Supabase", "Stripe"],
      question: "What if independent restaurants could get useful margin and pricing insights without living in spreadsheets?",
      approach: "I built a workflow that brings together menus, recipes, ingredient costs, supplier information, and sales reports. The application analyzes per-item economics and surfaces opportunities in menu pricing and ingredient ordering.",
      outcome: "Developed and deployed a working SaaS product, including the interface, AI-assisted extraction, data workflows, and a framework for testing features and workflows. The next phase is learning directly from restaurant users.",
      links: [{label:"Explore MenuMeter",url:"https://menumeter.app/"}]
    },
    {
      id: "swing", number: "02", category: "sports", categoryLabel: "SPORTS / MODELING", year: "NOV 2026", featured: true,
      title: "Swing Decisions in Baseball", subtitle: "Pitch-level run value analysis",
      summary: "Swing-versus-take decision modeling using ~705K Statcast pitches.",
      metric: "~705K PITCHES", visual: "baseball", thumbnail: "assets/projects/swing-decision-maps.webp", thumbnailAlt: "Swing vs take heatmaps from the original baseball swing-decision report", thumbnailTag: "REPORT FIGURES", stack: ["R", "GAMs", "Statcast", "Run expectancy"],
      question: "Can we judge a hitter's decision quality separately from their ability to make contact?",
      approach: "Working with teammates, we modeled the run value of swinging and taking using 2025 Statcast data. We used pitch location, count, and batter context to estimate which choice had higher expected value, then developed an adjusted decision metric.",
      outcome: "Created a framework for comparing batter swing decisions rather than treating traditional outcomes like on-base percentage or strikeouts as decision-making measures. The analysis included reliability checks and model-based comparisons.",
      links: [{label:"Read full report",url:"https://drive.google.com/file/d/19XKDAYMGBmKs3nn_H7_tKdoyyO6nVMMw/view?usp=drive_link"},{label:"View presentation",url:"https://docs.google.com/presentation/d/15f1zrJGgTkbEi2roelhTMt2aXDjqps9vDDbVhudgF9s/edit?usp=sharing"}]
    },
    {
      id: "shrine", number: "03", category: "sports", categoryLabel: "SPORTS / FOOTBALL ANALYTICS", year: "2026", featured: true,
      title: "Shrine Bowl: Catching Stars", subtitle: "Predicting NFL potential",
      summary: "Compared XGBoost models combining college production and athletic testing to predict rookie NFL participation.",
      metric: "0.80 ROC AUC", visual: "shrine", thumbnail: "assets/projects/shrine-model-comparison.webp", thumbnailAlt: "ROC AUC results reconstructed from the Shrine Bowl slide deck", thumbnailTag: "MODEL RESULTS", stack: ["Python", "XGBoost", "NFL prospect analytics", "SHAP"],
      question: "Can athletic testing and college production identify skill-position prospects likely to play in the NFL as rookies?",
      approach: "For the 2026 SumerSports × Shrine Bowl competition, I studied quarterbacks, running backs, wide receivers, and tight ends. I created position-relative athletic percentiles and college touchdown/yardage market shares, then trained three XGBoost classifiers: athleticism-only, production-only, and combined. A player qualified as reaching the NFL if they played at least 30 offensive snaps as a rookie.",
      outcome: "The combined model reached 0.80 ROC AUC, versus 0.65 for the athleticism-only model and 0.57 for production-only. Its top-20% hit rate was 100% on a small test subset, so I treated that result cautiously. Feature importance and SHAP suggested explosive athleticism, especially vertical jump and bench press, was predictive alongside college production.",
      links: [{label:"View slide deck",url:"https://docs.google.com/presentation/d/194VdIz7L2QBc1lBZgrFDNMDLirMq0PKByOWndwOCQ7I/edit?usp=sharing"},{label:"Explore GitHub repo",url:"https://github.com/bps78/Shrine-Bowl-Comp-Entry"}]
    },
    {
      id: "madness", number: "04", category: "sports", categoryLabel: "SPORTS / PREDICTION", year: "MAR 2026", featured: true,
      title: "March Madness Predictor", subtitle: "NCAA Tournament predictions",
      summary: "XGBoost matchup modeling; first place in a 20-entry bracket group.",
      metric: "1ST / 20 BRACKETS", visual: "march", thumbnail: "https://raw.githubusercontent.com/bps78/MarchMadness_2026/main/prediction_distribution.png", thumbnailAlt: "Prediction distribution visualization from the March Madness GitHub repository", thumbnailTag: "GITHUB FIGURE", stack: ["Python", "XGBoost", "Random forests", "Calibration"],
      question: "Can a model consistently spot favorable matchups and tournament contenders in a chaotic bracket?",
      approach: "I assembled college basketball team statistics, trained XGBoost and random forest models, and calibrated game probabilities to generate a 2026 tournament bracket and competition submission.",
      outcome: "My model-generated bracket placed 1st of 20 in the UW Sports Analytics Club bracket group and 2nd of 23 by Brier score in its modeling competition. It correctly predicted Michigan as champion and three Final Four teams.",
      links: [{label:"Explore GitHub repo",url:"https://github.com/bps78/MarchMadness_2026"}]
    },
    {
      id: "oscar", number: "05", category: "research", categoryLabel: "RESEARCH / SUSTAINABILITY", year: "AUG 2025", featured: true,
      title: "Oscar Sort Research", subtitle: "Campus sustainability research",
      summary: "Waste-sorting accuracy and contamination analysis for UW–Madison.",
      metric: "CAMPUS-WIDE IMPACT", visual: "oscar", thumbnail: "assets/projects/oscar-sort-correctness.webp", thumbnailAlt: "Item-level trash and recycling correctness from the Oscar Sort research report", thumbnailTag: "RESEARCH FIGURE", stack: ["Python", "Regression", "Association rules", "Visualization"],
      question: "Where are recycling systems working, and which items are most likely to contaminate the waste stream?",
      approach: "I analyzed computer vision-enabled waste sorting records, comparing disposal correctness across locations and item types. The work combined visual exploration, correlations, weighted regression, and association rule mining.",
      outcome: "Delivered a stakeholder report and actionable insights for UW–Madison's sustainability team. The university subsequently published an article discussing the analysis and its findings.",
      links: [{label:"Read full report",url:"https://sustainability.wisc.edu/wp-content/uploads/sites/526/2025/11/OscarSortReportFinal-2.pdf"},{label:"Read university feature",url:"https://sustainability.wisc.edu/what-uw-madisons-ai-recycling-assistant-is-revealing-about-how-we-sort-waste/"},{label:"Explore research code",url:"https://github.com/bps78/Oscar-Research-Project"}]
    },
    {
      id: "cfp", number: "06", category: "sports", categoryLabel: "SPORTS / SIMULATION", year: "NOV 2026", featured: true,
      title: "College Football Playoff Expansion", subtitle: "Playoff format simulations",
      summary: "Historical simulations comparing four-, 12-, and 24-team formats.",
      metric: "4 → 12 → 24 TEAMS", visual: "cfp", thumbnail: "assets/projects/cfp-championship-probabilities.webp", thumbnailAlt: "Historical champion title probabilities chart from the college football playoff report", thumbnailTag: "REPORT FIGURE", stack: ["R", "Simulation", "Predictive modeling", "Probability"],
      question: "How often might the champion have changed if historical four-team playoffs had included more teams?",
      approach: "In a collaborative analysis, we simulated alternative playoff brackets across historical seasons, compared calibrated matchup probabilities with raw estimates, and examined how byes and seeds changed championship opportunities.",
      outcome: "The modeled results showed that expanded fields created meaningful opportunities for previously excluded teams, but also that outcomes were highly sensitive to matchup probability assumptions. We presented implications and limitations rather than claiming a single best format.",
      links: [{label:"Read full report",url:"https://drive.google.com/file/d/1FtdmfbpWn7tO0PkdV977vmd2VNlzlN01/view?usp=drive_link"},{label:"View presentation",url:"https://docs.google.com/presentation/d/1XnrpRAapkYy6Llw8Uecl4BwHgG7xZZKFcR1fCz0dCJM/edit?usp=sharing"}]
    },
    {
      id: "autochef", number: "07", category: "product", categoryLabel: "PRODUCT / COMPUTER VISION", year: "AUG 2025", featured: true,
      title: "AutoChef", subtitle: "Computer vision recipe tool",
      summary: "YOLOv8 ingredient recognition and recipe matching from fridge photos.",
      metric: "CUSTOM YOLOv8 MODEL", visual: "autochef", thumbnail: "https://raw.githubusercontent.com/bps78/AutoChef/main/AutoChefDemo-ezgif.com-video-to-gif-converter.gif", thumbnailAlt: "AutoChef demonstration GIF from the project GitHub repository", thumbnailTag: "GITHUB DEMO", stack: ["Python", "YOLOv8", "Streamlit", "Spoonacular API"],
      question: "Can computer vision help people make better use of what they already have in the fridge?",
      approach: "I trained a YOLOv8 ingredient detector and built a Streamlit application that accepts a fridge photo, identifies available ingredients, and matches them with recipes from the Spoonacular API.",
      outcome: "Built an end-to-end working prototype combining custom image recognition with practical recipe recommendations — an exercise in turning an ML model into an approachable consumer tool.",
      links: [{label:"Explore GitHub repo",url:"https://github.com/bps78/AutoChef"}]
    }
  ]
};

/* Small art-directed visualizations. These are illustrations of the projects,
   not screenshots or model outputs. Swap them for your own assets any time. */
window.projectVisuals = {
  shrine: `<div class="art-illustration" style="background:#162a2a;position:relative;overflow:hidden;color:#d6eee0"><svg viewBox="0 0 560 280" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="shrine-bg" x1="0" x2="1" y1="1" y2="0"><stop stop-color="#132525"/><stop offset="1" stop-color="#2c5150"/></linearGradient><pattern id="shrine-grid" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M44 0H0V44" fill="none" stroke="#a5d5a4" stroke-opacity=".17" stroke-width="1"/></pattern></defs><rect width="560" height="280" fill="url(#shrine-bg)"/><rect width="560" height="280" fill="url(#shrine-grid)"/><g transform="translate(240 39) rotate(-8 148 108)"><rect width="278" height="218" rx="5" fill="#163834" stroke="#8fb68b" stroke-opacity=".7"/><path d="M56 0V218 M112 0V218 M168 0V218 M224 0V218" stroke="#9ec69d" stroke-opacity=".3" stroke-width="1.5"/><path d="M0 54H278 M0 109H278 M0 164H278" stroke="#a4c8b0" stroke-opacity=".24"/><path d="M27 182 Q80 160 113 124 T221 35" stroke="#c8f27a" fill="none" stroke-width="4" stroke-linecap="round"/><path d="M205 37L224 30L219 50" fill="none" stroke="#c8f27a" stroke-width="4" stroke-linejoin="round"/><g fill="#d8f5c1" stroke="#1f4739" stroke-width="3"><circle cx="27" cy="182" r="9"/><circle cx="113" cy="124" r="8"/><circle cx="222" cy="32" r="8"/></g><path d="M60 58 Q149 115 245 181" fill="none" stroke="#faaf8d" stroke-opacity=".75" stroke-dasharray="7 7" stroke-width="2.5"/><circle cx="244" cy="183" r="6" fill="#faaf8d"/></g><text x="31" y="43" fill="#c8f27a" font-size="10" font-family="monospace" font-weight="700" letter-spacing="2">SHRINE BOWL</text><text x="29" y="80" fill="#f2f7eb" font-size="28" font-family="sans-serif" font-weight="700" letter-spacing="-1">FOOTBALL</text><text x="29" y="110" fill="#f2f7eb" font-size="28" font-family="sans-serif" font-weight="700" letter-spacing="-1">ANALYTICS</text><path d="M30 125H194" stroke="#d7e8d6" stroke-opacity=".45"/><text x="31" y="148" fill="#c8ddcd" font-size="10" font-family="monospace" letter-spacing="1">PLAYER EVALUATION</text><text x="31" y="164" fill="#c8ddcd" font-size="10" font-family="monospace" letter-spacing="1">DATA COMPETITION</text><text x="31" y="250" fill="#a4c4b2" font-size="9" font-family="monospace" letter-spacing="2">ILLUSTRATIVE TRACKING VISUAL</text></svg></div>`,
  menu: `<div class="art-illustration menu-illustration"><div class="menu-app"><div class="menu-sidebar"><div class="menu-icon">m<span>.</span></div><i></i><i></i><i></i><i></i><i></i></div><div class="menu-content"><div class="mock-top"><b>MenuMeter</b><span>PROFITABILITY OVERVIEW</span></div><div class="mock-stats"><div><small>MENU HEALTH</small><strong>Insights <span>↗</span></strong></div><div><small>OPPORTUNITY</small><strong>Optimize <span>●</span></strong></div></div><div class="mock-bars"><div class="bar-track" style="--h:46%"></div><div class="bar-track" style="--h:75%"></div><div class="bar-track" style="--h:58%"></div><div class="bar-track" style="--h:91%"></div><div class="bar-track" style="--h:68%"></div><div class="bar-track" style="--h:82%"></div><div class="bar-track" style="--h:62%"></div><div class="bar-track" style="--h:95%"></div><div class="bar-track" style="--h:71%"></div></div><div class="mock-bottom"><span>● ACTIONABLE INSIGHTS</span><span>LIVE DASHBOARD →</span></div></div></div><div class="art-label">FROM SPREADSHEETS TO SMARTER DECISIONS ↗</div></div>`,
  baseball: `<div class="art-illustration baseball-illustration"><div class="baseball-top"><span>SWING / TAKE</span><span>STATCAST · 2025</span></div><div class="strike-wrap"><div class="strike-zone"><span class="pitch-dot p1"></span><span class="pitch-dot p2"></span><span class="pitch-dot p3"></span><span class="pitch-dot p4"></span><span class="pitch-dot p5"></span><span class="pitch-dot p6"></span><span class="pitch-dot p7"></span><span class="pitch-dot p8"></span><span class="pitch-dot p9"></span><span class="pitch-dot p10"></span></div><span class="outer-pitch op1"></span><span class="outer-pitch op2"></span><span class="outer-pitch op3"></span><span class="outer-pitch op4"></span></div><div class="pitch-footer"><div><span class="legend-dot legend-lime"></span> SWING</div><div><span class="legend-dot legend-white"></span> TAKE</div><div class="footer-fine">DECISION SURFACE / ILLUSTRATIVE</div></div></div>`,
  march: `<div class="art-illustration march-illustration"><div class="march-top"><span>2026 NCAA TOURNAMENT</span><b>MODEL PICK ✓</b></div><div class="bracket-layout"><div class="bracket-col bracket-col-one"><span>16</span><span>8</span><span>4</span><span>2</span></div><div class="bracket-lines"><span></span><span></span><span></span></div><div class="bracket-highlight"><small>CHAMPION PREDICTION</small><strong>MICHIGAN</strong><b>✓</b></div></div><div class="march-bottom"><div><strong>01<span>/20</span></strong><small>BRACKET FINISH</small></div><div class="march-bottom-rule"></div><div><strong>03<span>/04</span></strong><small>FINAL FOUR PICKS</small></div></div></div>`,
  oscar: `<div class="art-illustration oscar-illustration"><div class="oscar-top"><span>OSCAR SORT · CAMPUS RESEARCH</span><span>RECYCLING ACCURACY</span></div><div class="oscar-graph"><div class="oscar-axis">100% <span>50%</span><span>0%</span></div><div class="oscar-bars"><div class="oscar-group"><div class="oscar-bar" style="--v:72%"><span></span></div><small>UNION S.</small></div><div class="oscar-group"><div class="oscar-bar" style="--v:72%"><span></span></div><small>GORDON</small></div><div class="oscar-group"><div class="oscar-bar" style="--v:63%"><span></span></div><small>DEJOPE</small></div><div class="oscar-group"><div class="oscar-bar" style="--v:56%"><span></span></div><small>MEMORIAL</small></div></div></div><div class="oscar-foot">CAMPUS WASTE DATA <span>→</span> REAL RECOMMENDATIONS <small>APPROX. VALUES</small></div></div>`,
  cfp: `<div class="art-illustration cfp-illustration"><div class="cfp-title">ONE QUESTION. THREE FORMATS.</div><div class="cfp-circles"><div class="cfp-circle cfp-four"><span>04</span><small>TEAMS</small></div><div class="cfp-arrow">→</div><div class="cfp-circle cfp-twelve"><span>12</span><small>TEAMS</small></div><div class="cfp-arrow">→</div><div class="cfp-circle cfp-twentyfour"><span>24</span><small>TEAMS</small></div></div><div class="cfp-foot"><div>ALTERNATE PLAYOFF FUTURES</div><span>SIMULATIONS / 2014–2023</span></div></div>`,
  autochef: `<div class="art-illustration autochef-illustration"><div class="autochef-top"><span>●</span> AUTO<span>CHEF</span> <small>VISION DETECTION / LIVE CONCEPT</small></div><div class="fridge-frame"><div class="fridge-shelf one"></div><div class="fridge-shelf two"></div><div class="food-shape food-tomato"></div><div class="food-shape food-egg a"></div><div class="food-shape food-egg b"></div><div class="food-shape food-leaf"></div><div class="detection-box box-tomato"><label>TOMATO</label></div><div class="detection-box box-eggs"><label>EGGS</label></div><div class="detection-box box-spinach"><label>GREENS</label></div></div><div class="autochef-bottom"><span>01 SCAN INGREDIENTS</span><span>02 FIND RECIPES ↗</span></div></div>`
};
