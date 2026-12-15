/* LokDrishti demo dataset — v2 (last 30 days, seat-wise).
   ILLUSTRATIVE SAMPLE DATA for the pitch demo. Online numbers and comment texts are synthetic.
   2022 results / by-poll changes are public facts: verify against ECI before presenting.
   In the pilot, this file is replaced by the live collection pipeline output (same shape). */

window.LD = {
  meta: { state: "Gujarat", window: "15 Nov – 14 Dec 2026", days: 30, updated: "15 Dec 2026, 09:30 IST" },

  parties: { BJP: { color: "#F26B0F" }, AAP: { color: "#2563EB" }, INC: { color: "#0E9F8E" }, IND: { color: "#7C3AED" }, SP: { color: "#7C3AED" } },

  overview: {
    totals: { accounts: 11, posts: 851, comments: 178900, languages: "ગુજરાતી · हिंदी · English · Roman Gujarati" },
    shareOfVoice: [ { p: "BJP", v: 46 }, { p: "AAP", v: 37 }, { p: "INC", v: 17 } ],
    netSentiment: [ { p: "BJP", v: 18 }, { p: "AAP", v: 27 }, { p: "INC", v: -6 } ],
    momentum: {
      BJP: [36,38,41,36,44,52,49,47,58,61,55,50,48,63,70,66,59,62,68,72,69,64,66,71,74,70,68,73,76,72],
      AAP: [18,20,22,25,31,29,34,40,38,36,45,52,49,47,51,58,55,60,57,63,61,66,64,69,72,70,74,71,77,79],
      INC: [11,12,14,11,13,15,16,14,13,17,15,14,16,18,15,17,16,15,18,17,16,17,15,16,18,17,16,17,18,17]
    },
    headline: "BJP still leads in reach (46% of all conversation), but AAP has grown 4× in 30 days and now wins the comment sections in Saurashtra and Surat’s diamond belt. Farmer relief, road & bridge safety and paper leaks are the three narratives moving against us.",
    alerts: [
      { level: "high", t: "AAP conversation up 4.4× in 30 days (18k → 79k/day)", d: "BJP grew 2× in the same period. The gap is closing fastest in Saurashtra and Surat." },
      { level: "high", t: "Farmer-relief narrative: we are losing 3 to 1", d: "Opposition posted 64 times on it, we posted 21 times, and our posts carry no proof that money reached farmers." },
      { level: "high", t: "Road & bridge complaints sit unanswered under CM and party posts", d: "34% of negative comments on the CM page. 0.4% get a reply." },
      { level: "med",  t: "Diamond-worker distress in Katargam & Varachha", d: "AAP online mood +27 to +29 in seats BJP won in 2022 with AAP second." },
      { level: "good", t: "CWG 2030 / Olympic pride is our strongest story", d: "2.7× average engagement and 78% positive comments — under-used outside Ahmedabad." }
    ],
    whyThemPositive: [
      ["They reply and show up", 28, "AAP pages reply to 3–5% of comments; ours reply to 0.2–2%. People feel heard."],
      ["Raw local Gujarati video", 24, "75% of Gopal Italia’s posts are phone videos from fields and streets. Ours are mostly posters and meeting photos."],
      ["One clear villain, one clear issue", 19, "Every post is about farmers or corruption. Easy to remember and share."],
      ["Same-day reaction", 16, "They post within 2–4 hours of an incident. We post after 1–3 days, if at all."],
      ["Challenger sympathy", 13, "‘New option’ appeal among youth, Patidar and farmer communities in Saurashtra."]
    ],
    whyUsNegative: [
      ["Promises without proof", 27, "Relief, repairs, recruitment are announced — no follow-up post shows them done."],
      ["Silence in the comments", 23, "Top-liked comments on our pages are critical; nobody answers, so critics set the tone."],
      ["Incident accountability", 19, "Bridge collapses, fire tragedies, hooch cases resurface under every development post."],
      ["Anti-incumbency fatigue", 17, "After a long time in power, every local problem is blamed on BJP."],
      ["Creative fatigue", 14, "70% posters; same templates daily. Algorithms and people scroll past."]
    ]
  },

  /* ---------- Regions ---------- */
  regions: ["Saurashtra", "North Guj.", "Central Guj.", "South Guj.", "Kutch", "Ahmedabad"],
  issues: [
    { k: "Farmers & crop relief",      gu: "ખેડૂત અને પાક સહાય",    v: [92,61,48,40,55,18], tone: -1 },
    { k: "Roads, potholes & bridges",  gu: "રસ્તા અને પુલ",          v: [70,52,81,58,34,77], tone: -1 },
    { k: "Jobs & paper leaks",         gu: "નોકરી અને પેપર લીક",    v: [64,58,62,55,41,72], tone: -1 },
    { k: "Diamond & MSME slowdown",    gu: "હીરા અને ઉદ્યોગ મંદી",    v: [48,22,30,86,18,35], tone: -1 },
    { k: "Water supply",               gu: "પાણી પુરવઠો",             v: [66,44,30,22,71,28], tone: -1 },
    { k: "Power bills & smart meters", gu: "વીજ બિલ, સ્માર્ટ મીટર",   v: [38,35,57,61,20,66], tone: -1 },
    { k: "Prices & inflation",         gu: "મોંઘવારી",                v: [52,49,47,50,39,55], tone: -1 },
    { k: "Drugs & liquor",             gu: "ડ્રગ્સ અને દારૂ",          v: [44,40,36,52,58,47], tone: 0 },
    { k: "Development & infra pride",  gu: "વિકાસ અને ઇન્ફ્રા",       v: [46,55,60,68,57,84], tone: 1 },
    { k: "CWG 2030 / Olympics",        gu: "CWG 2030 / ઓલિમ્પિક",    v: [30,38,44,47,25,90], tone: 1 }
  ],
  regionDetail: {
    "Saurashtra": {
      seats: 48, districts: "Rajkot, Junagadh, Amreli, Bhavnagar, Jamnagar, Porbandar, Gir Somnath, Morbi, Botad, Dev. Dwarka, Surendranagar",
      net: { BJP: 4, AAP: 31, INC: -2 }, sov: { BJP: 39, AAP: 47, INC: 14 },
      mood: "Our weakest region online. Farmers feel relief was announced but has not reached them, and AAP (led by Gopal Italia) owns that conversation. Development pride exists but is drowned out.",
      issues: [ ["Farmers & crop relief", 92, "Unseasonal-rain crop loss, relief not yet in accounts, crop-insurance claims, urea queues."], ["Roads & bridges", 70, "Monsoon-damaged rural roads; bridge-safety fear after recent collapses."], ["Water supply", 66, "Irregular village supply, low pressure, ‘tap but no water’."], ["Jobs & paper leaks", 64, "Youth anger after exam delays."], ["Groundnut / cotton prices", 58, "MSP and market price complaints."] ],
      theySay: "“Saurashtra’s farmers were left alone. Visavadar showed the way.”",
      weSay: "Relief package announced; development projects — but no proof posts and no local voices.",
      hotspots: ["Junagadh", "Amreli", "Gir Somnath", "Morbi", "Dev. Dwarka"],
      quotes: [ ["Sahay jaher thai pan haju khata ma ek rupiyo nathi aavyo", "neg"], ["Urea mate savar thi line ma chhiye", "neg"], ["Rajkot AIIMS ane airport thi faydo thayo 👍", "pos"] ],
      actions: ["Village-wise relief-status lists shared in WhatsApp groups by karyakartas", "10 farmer-testimonial reels per week from Saurashtra villages", "Local MLAs post raw field videos (same format AAP uses)", "Daily urea-stock post per taluka during the season"]
    },
    "North Guj.": {
      seats: 32, districts: "Banaskantha, Patan, Mehsana, Sabarkantha, Aravalli, Gandhinagar",
      net: { BJP: 21, AAP: 9, INC: 12 }, sov: { BJP: 52, AAP: 24, INC: 24 },
      mood: "Stable for BJP. Congress still has pockets (Vadgam, Danta, Patan). Water and dairy prices dominate; development pride is solid around Gandhinagar and Mehsana.",
      issues: [ ["Farmers & dairy prices", 61, "Milk and crop prices, irrigation."], ["Jobs & paper leaks", 58, "Youth exams, GIDC jobs."], ["Development pride", 55, "Gandhinagar, GIFT City, Mehsana industry."], ["Roads & bridges", 52, "Rural roads."], ["Water supply", 44, "Banaskantha groundwater, Narmada canal reach."] ],
      theySay: "Congress: ‘Jobs and Dalit / OBC rights’. AAP: ‘Free electricity, schools’.",
      weSay: "Development and dairy cooperative success — strong but generic.",
      hotspots: ["Banaskantha", "Patan"],
      quotes: [ ["Dudh na bhav vadharo, pashupalako ni halat kharab che", "neg"], ["GIFT City thi yuvano ne kaam male che 👏", "pos"], ["Canal nu pani chhela gaam sudhi pahochtu nathi", "neg"] ],
      actions: ["Dairy-farmer content with cooperative leaders", "GIFT City / GIDC jobs-by-district posts", "Targeted youth content in Banaskantha and Patan"]
    },
    "Central Guj.": {
      seats: 40, districts: "Vadodara, Anand, Kheda, Panchmahal, Dahod, Mahisagar, Chhota Udepur",
      net: { BJP: 11, AAP: 14, INC: 6 }, sov: { BJP: 48, AAP: 33, INC: 19 },
      mood: "Vadodara city is the problem: the bridge collapse and flood memories still dominate comments. Tribal belt (Dahod, Chhota Udepur) responds well to welfare-scheme content.",
      issues: [ ["Roads & bridges", 81, "Gambhira bridge collapse memory; Vadodara floods and drainage."], ["Jobs & paper leaks", 62, "Students in Vadodara and Anand."], ["Development pride", 60, "Expressway, industries."], ["Power bills & smart meters", 57, "Smart-meter fear in Vadodara."], ["Prices & inflation", 47, "Household costs."] ],
      theySay: "“Vadodara’s bridges and floods — who is accountable?”",
      weSay: "Project announcements; little on repairs and accountability.",
      hotspots: ["Vadodara city", "Anand"],
      quotes: [ ["Pul padi gayo, have darek pul par thi jata dar lage che", "neg"], ["Vishwamitri na pur nu kaam kyare puru thashe?", "neg"], ["Adivasi vistar ma navi school saras bani 👍", "pos"] ],
      actions: ["Monthly bridge-audit status post for Vadodara district", "Flood-prevention work progress reels before monsoon", "Smart-meter explainer targeted at Vadodara"]
    },
    "South Guj.": {
      seats: 35, districts: "Surat, Navsari, Valsad, Bharuch, Narmada, Tapi, Dang",
      net: { BJP: 14, AAP: 22, INC: 4 }, sov: { BJP: 47, AAP: 38, INC: 15 },
      mood: "Surat’s diamond slowdown is the biggest risk: workers in Katargam, Varachha and Kamrej are angry and AAP is speaking to them every day. Tribal seats (Dediapada) are an AAP stronghold online.",
      issues: [ ["Diamond & MSME slowdown", 86, "Job losses and wage cuts in the diamond industry."], ["Power bills & smart meters", 61, "Surat households."], ["Roads & bridges", 58, "Water-logging, metro work traffic."], ["Jobs & paper leaks", 55, "Youth."], ["Drugs & liquor", 52, "Coastal seizures, city drug use."] ],
      theySay: "“Diamond workers are suffering, the government is silent.”",
      weSay: "Surat development and metro posts — no content for diamond workers.",
      hotspots: ["Surat (Katargam, Varachha, Kamrej)", "Narmada (Dediapada)"],
      quotes: [ ["Hira ma kaam j nathi, ghar kem chalavvu?", "neg"], ["Surat metro jaldi sharu thay to saru", "neu"], ["Harshbhai ni drugs same ni kamgiri saras che", "pos"] ],
      actions: ["Diamond-worker relief/skilling scheme reels, weekly", "Leaders meet ratnakalakar unions on camera", "Tribal welfare beneficiaries in Narmada / Tapi"]
    },
    "Kutch": {
      seats: 6, districts: "Kutch",
      net: { BJP: 22, AAP: 6, INC: 8 }, sov: { BJP: 58, AAP: 22, INC: 20 },
      mood: "Positive for BJP. Water and port jobs are the main asks. Drug seizures on the coast are discussed — mostly positive for the government.",
      issues: [ ["Water supply", 71, "Narmada water reach, villages."], ["Drugs & liquor", 58, "Coastal seizures — praise but also fear."], ["Development pride", 57, "Ports, renewable parks, tourism (Rann Utsav)."], ["Farmers & crop relief", 55, "Dry-land farming."], ["Jobs", 41, "Local jobs at ports and renewables."] ],
      theySay: "Congress: ‘Locals don’t get port and solar jobs’.",
      weSay: "Rann Utsav, ports, renewable parks — performing well.",
      hotspots: ["Rapar", "Abdasa"],
      quotes: [ ["Narmada nu pani Kutch na chhela gaam sudhi lavo", "neg"], ["Rann Utsav thi rojgari vadhi 👍", "pos"], ["Port ma local yuvano ne nokri apo", "neu"] ],
      actions: ["‘Kutch jobs’ series: locals working at ports and renewable parks", "Narmada water progress map posts"]
    },
    "Ahmedabad": {
      seats: 21, districts: "Ahmedabad district (city + rural)",
      net: { BJP: 26, AAP: 12, INC: -4 }, sov: { BJP: 55, AAP: 28, INC: 17 },
      mood: "Strongest region online. CWG 2030 / Olympics and the metro drive pride. Complaints are urban: potholes, water-logging, traffic, smart meters. Two old-city seats remain with Congress.",
      issues: [ ["CWG 2030 / Olympics", 90, "Very positive pride; youth and families."], ["Development pride", 84, "Metro, riverfront, bullet train."], ["Roads & bridges", 77, "Potholes, water-logging after rain."], ["Jobs & paper leaks", 72, "Students."], ["Power bills & smart meters", 66, "Smart-meter fear."] ],
      theySay: "AAP: ‘Potholes and smart meters’. INC: ‘Civic neglect in old city’.",
      weSay: "CWG 2030, metro, riverfront — winning.",
      hotspots: ["Old city (Danilimda, Jamalpur-Khadia)", "Viramgam"],
      quotes: [ ["CWG 2030 Amdavad ma, garv che! 🇮🇳", "pos"], ["Varsad pade ne aakhu shaher paani ma", "neg"], ["Metro thi office javu sahelu thai gayu 👍", "pos"] ],
      actions: ["Pothole-repair tracker by ward", "Smart-meter explainer reels", "Use CWG pride to talk about jobs and sports facilities"]
    }
  },

  /* ---------- Seats (assembly constituencies) ----------
     w22 = 2022 winner, now = current holder after by-poll where it changed (verify with ECI).
     bjp / opp = online net sentiment (sample). status: safe | watch | risk | opp | chance  */
  seats: [
    { n: "Ghatlodia", d: "Ahmedabad", r: "Ahmedabad", w22: "BJP", mla: "Bhupendra Patel (CM)", bjp: 44, opp: 8, op: "AAP", issue: "Water-logging, traffic", status: "safe", note: "CM’s seat. Very positive; only civic complaints." },
    { n: "Nikol", d: "Ahmedabad", r: "Ahmedabad", w22: "BJP", mla: "Jagdish Vishwakarma", bjp: 31, opp: 14, op: "AAP", issue: "Roads & drainage", status: "safe", note: "State president’s seat. Low local content from him." },
    { n: "Viramgam", d: "Ahmedabad", r: "Ahmedabad", w22: "BJP", mla: "Hardik Patel", bjp: -6, opp: 12, op: "AAP", issue: "Drainage, roads, water", status: "risk", note: "Polarised comments; local work not visible." },
    { n: "Danilimda", d: "Ahmedabad", r: "Ahmedabad", w22: "INC", bjp: -12, opp: 6, op: "INC", issue: "Civic services", status: "opp", note: "Congress stronghold; low BJP activity." },
    { n: "Jamalpur-Khadia", d: "Ahmedabad", r: "Ahmedabad", w22: "INC", bjp: -15, opp: 9, op: "INC", issue: "Old-city civic issues", status: "opp", note: "Congress stronghold." },
    { n: "Majura", d: "Surat", r: "South Guj.", w22: "BJP", mla: "Harsh Sanghavi (Dy CM)", bjp: 38, opp: 10, op: "AAP", issue: "Traffic, e-challan", status: "safe", note: "Deputy CM’s seat. Strong." },
    { n: "Katargam", d: "Surat", r: "South Guj.", w22: "BJP", bjp: 9, opp: 27, op: "AAP", issue: "Diamond slowdown", status: "risk", note: "AAP was 2nd in 2022. Diamond-worker anger is high." },
    { n: "Varachha Road", d: "Surat", r: "South Guj.", w22: "BJP", bjp: 6, opp: 29, op: "AAP", issue: "Diamond workers’ wages", status: "risk", note: "AAP was 2nd in 2022. Highest AAP online mood in Surat." },
    { n: "Kamrej", d: "Surat", r: "South Guj.", w22: "BJP", bjp: 12, opp: 21, op: "AAP", issue: "Water-logging, roads", status: "watch", note: "Diamond belt spill-over." },
    { n: "Dediapada", d: "Narmada", r: "South Guj.", w22: "AAP", bjp: -9, opp: 33, op: "AAP", issue: "Tribal land & jobs", status: "opp", note: "AAP stronghold; very active local MLA online." },
    { n: "Vansda", d: "Navsari", r: "South Guj.", w22: "INC", bjp: 10, opp: 2, op: "INC", issue: "Tribal welfare", status: "chance", note: "Congress seat with weak online presence — BJP leads mood." },
    { n: "Navsari", d: "Navsari", r: "South Guj.", w22: "BJP", bjp: 26, opp: 7, op: "AAP", issue: "Water, roads", status: "safe", note: "In C.R. Paatil’s Lok Sabha seat." },
    { n: "Visavadar", d: "Junagadh", r: "Saurashtra", w22: "AAP", mla: "Gopal Italia (by-poll 2025)", bjp: -18, opp: 46, op: "AAP", issue: "Crop relief, urea", status: "opp", note: "AAP held it in the 2025 by-poll. Engine of the AAP farmer narrative." },
    { n: "Junagadh", d: "Junagadh", r: "Saurashtra", w22: "BJP", bjp: 4, opp: 22, op: "AAP", issue: "Water supply, roads", status: "risk", note: "Visavadar spill-over; AAP very active." },
    { n: "Manavadar", d: "Junagadh", r: "Saurashtra", w22: "INC", now: "BJP", bjp: 10, opp: 18, op: "AAP", issue: "Crop relief", status: "watch", note: "Won by BJP in 2024 by-poll; AAP growing." },
    { n: "Somnath", d: "Gir Somnath", r: "Saurashtra", w22: "INC", bjp: 6, opp: 5, op: "INC", issue: "Fishermen, tourism jobs", status: "chance", note: "Congress seat where BJP online mood is level — winnable." },
    { n: "Porbandar", d: "Porbandar", r: "Saurashtra", w22: "INC", now: "BJP", bjp: 14, opp: 8, op: "INC", issue: "Fishermen, port jobs", status: "watch", note: "Won by BJP in 2024 by-poll." },
    { n: "Khambhalia", d: "Dev. Dwarka", r: "Saurashtra", w22: "BJP", bjp: 5, opp: 24, op: "AAP", issue: "Water, roads", status: "risk", note: "AAP’s state leadership contested here in 2022." },
    { n: "Jamjodhpur", d: "Jamnagar", r: "Saurashtra", w22: "AAP", bjp: -4, opp: 19, op: "AAP", issue: "Groundnut prices", status: "opp", note: "AAP seat; farmer content dominates." },
    { n: "Garidhar", d: "Bhavnagar", r: "Saurashtra", w22: "AAP", bjp: 8, opp: 6, op: "AAP", issue: "Roads, water", status: "chance", note: "AAP seat where BJP now leads online mood." },
    { n: "Botad", d: "Botad", r: "Saurashtra", w22: "AAP", bjp: 11, opp: 3, op: "AAP", issue: "Cotton prices", status: "chance", note: "AAP seat; AAP local activity has dropped." },
    { n: "Amreli", d: "Amreli", r: "Saurashtra", w22: "BJP", bjp: 2, opp: 20, op: "AAP", issue: "Crop relief, cotton", status: "risk", note: "Farmer anger; AAP and INC both active." },
    { n: "Morbi", d: "Morbi", r: "Saurashtra", w22: "BJP", bjp: 3, opp: 17, op: "AAP", issue: "Bridge tragedy memory, ceramics", status: "risk", note: "Tragedy anniversary content still circulates." },
    { n: "Rajkot West", d: "Rajkot", r: "Saurashtra", w22: "BJP", bjp: 29, opp: 11, op: "AAP", issue: "Fire-tragedy accountability, roads", status: "watch", note: "Strong base, but accountability threads recur." },
    { n: "Gondal", d: "Rajkot", r: "Saurashtra", w22: "BJP", bjp: 20, opp: 9, op: "AAP", issue: "Market prices", status: "safe", note: "" },
    { n: "Bhavnagar West", d: "Bhavnagar", r: "Saurashtra", w22: "BJP", bjp: 18, opp: 10, op: "AAP", issue: "Water, port jobs", status: "safe", note: "" },
    { n: "Vadodara City", d: "Vadodara", r: "Central Guj.", w22: "BJP", bjp: 6, opp: 12, op: "AAP", issue: "Bridge collapse, floods", status: "risk", note: "Bridge and flood memories dominate." },
    { n: "Vaghodia", d: "Vadodara", r: "Central Guj.", w22: "IND", now: "BJP", bjp: 15, opp: 6, op: "INC", issue: "Roads", status: "watch", note: "Won by BJP in 2024 by-poll." },
    { n: "Anklav", d: "Anand", r: "Central Guj.", w22: "INC", mla: "Amit Chavda (GPCC chief)", bjp: 3, opp: 14, op: "INC", issue: "Farm prices", status: "opp", note: "Congress state president’s seat." },
    { n: "Khambhat", d: "Anand", r: "Central Guj.", w22: "INC", now: "BJP", bjp: 12, opp: 7, op: "INC", issue: "Port & jobs", status: "watch", note: "Won by BJP in 2024 by-poll." },
    { n: "Godhra", d: "Panchmahal", r: "Central Guj.", w22: "BJP", bjp: 16, opp: 4, op: "INC", issue: "Water", status: "safe", note: "" },
    { n: "Vadgam", d: "Banaskantha", r: "North Guj.", w22: "INC", mla: "Jignesh Mevani", bjp: -2, opp: 21, op: "INC", issue: "Dalit rights, jobs", status: "opp", note: "Congress stronghold; MLA very active online." },
    { n: "Vav", d: "Banaskantha", r: "North Guj.", w22: "INC", now: "BJP", bjp: 9, opp: 11, op: "INC", issue: "Water, dairy prices", status: "watch", note: "Won by BJP in 2024 by-poll; close online." },
    { n: "Danta", d: "Banaskantha", r: "North Guj.", w22: "INC", bjp: 7, opp: 4, op: "INC", issue: "Tribal welfare, roads", status: "chance", note: "Congress seat with weak online activity." },
    { n: "Vijapur", d: "Mehsana", r: "North Guj.", w22: "INC", now: "BJP", bjp: 13, opp: 6, op: "INC", issue: "Water", status: "watch", note: "Won by BJP in 2024 by-poll." },
    { n: "Mehsana", d: "Mehsana", r: "North Guj.", w22: "BJP", bjp: 24, opp: 5, op: "INC", issue: "Dairy prices", status: "safe", note: "" },
    { n: "Bhuj", d: "Kutch", r: "Kutch", w22: "BJP", bjp: 17, opp: 6, op: "INC", issue: "Water", status: "safe", note: "" },
    { n: "Rapar", d: "Kutch", r: "Kutch", w22: "INC", bjp: 9, opp: 3, op: "INC", issue: "Water, roads", status: "chance", note: "Congress seat; BJP ahead online." }
  ],

  /* ---------- Narratives ---------- */
  narratives: [
    { t: "“Farmers left alone after unseasonal rain”", by: ["AAP","INC"], reach: "41.2k", trend: 41, status: "weak", regions: ["Saurashtra","North Guj."],
      ours: "Relief posts announce the package but show no proof of money reaching farmers.",
      ev: { theirPosts: 64, ourPosts: 21, theirEng: 3.4, ourEng: 1.2, theirReply: 4.6, ourReply: 0.3 },
      why: ["They show farmers’ faces; we show government graphics", "Our posts say ‘₹ announced’; their posts say ‘₹ not received’ — the second feels more believable", "Local Saurashtra MLAs are silent; only the state page posts", "Urea-queue videos go viral before we respond"],
      counter: "Village-wise beneficiary reels (farmer speaking in Gujarati) + district DBT numbers, posted by local MLAs, not only the party page.",
      playbook: [["Farmer testimonial reels (farmer speaks, amount + date shown)","Reel 45s","IT cell + karyakartas","10 / week"],["District-wise ‘relief paid so far’ card","Carousel","District IT","Every Monday"],["Local MLA field visit, phone-shot","Raw video","Saurashtra MLAs","2 / week each"],["Urea stock & distribution update","Story + post","Agri dept liaison","Daily in season"]],
      kpi: "Get our share of this conversation from 25% to 45% in 30 days." },
    { t: "“Bridges & roads are unsafe — no one is accountable”", by: ["AAP","INC"], reach: "35.8k", trend: 22, status: "weak", regions: ["Central Guj.","Saurashtra","Ahmedabad"],
      ours: "No regular post on repair progress. Complaint comments are ignored.",
      ev: { theirPosts: 48, ourPosts: 9, theirEng: 3.1, ourEng: 0.8, theirReply: 3.8, ourReply: 0.4 },
      why: ["Every collapse is a visual story; we have no visual answer", "No named person takes responsibility in our content", "Complaint comments under CM posts get no reply", "Old tragedies (Morbi, Rajkot, Vadodara) are re-shared on anniversaries"],
      counter: "Weekly district ‘repair tracker’ reel + named officer + before/after photos. Reply to top 50 complaint comments daily.",
      playbook: [["Repair tracker: before/after per district","Reel 30s","District IT","Weekly"],["Bridge-audit status list","Carousel","State IT","Monthly"],["Reply bank for road complaints with helpline","Comment replies","Response desk","Daily"],["Minister on-site inspection","Live / video","Roads minister","2 / month"]],
      kpi: "Reply to 80% of top road comments; cut negative share on CM page from 34% to 20%." },
    { t: "“Paper leaks killed our future”", by: ["AAP","INC"], reach: "27.4k", trend: 9, status: "partial", regions: ["Ahmedabad","Central Guj.","North Guj."],
      ours: "New exam law is mentioned, but youth do not see a calendar or results timeline.",
      ev: { theirPosts: 37, ourPosts: 14, theirEng: 2.6, ourEng: 1.3, theirReply: 3.1, ourReply: 0.6 },
      why: ["Youth want dates, not laws", "Each new exam notice brings back old leak memories in comments", "No young faces in our content — selected candidates are never shown"],
      counter: "Publish a recruitment calendar; 30-sec reels of recent selected candidates; Instagram Live Q&A with a minister.",
      playbook: [["Recruitment calendar (pinned)","Carousel","State IT","Monthly update"],["‘I got selected’ reels","Reel 30s","Youth wing","3 / week"],["Instagram Live Q&A with minister","Live","Minister’s team","Monthly"]],
      kpi: "Youth (18–30) positive share on recruitment posts from 22% to 40%." },
    { t: "“Diamond workers are suffering, government is silent”", by: ["AAP"], reach: "19.6k", trend: 34, status: "none", regions: ["South Guj.","Saurashtra"],
      ours: "No BJP content addressed to diamond workers in 30 days.",
      ev: { theirPosts: 29, ourPosts: 0, theirEng: 3.8, ourEng: 0, theirReply: 5.2, ourReply: 0 },
      why: ["We are completely absent", "Surat’s diamond workers have family links to Saurashtra — the anger travels", "AAP was 2nd in Katargam and Varachha in 2022 and is rebuilding there"],
      counter: "Weekly content for ratnakalakars: relief/skilling schemes, leaders meeting unions on camera, success stories of re-skilled workers.",
      playbook: [["Scheme explainer for diamond workers","Reel + carousel","Surat IT","Weekly"],["Leader meets worker unions","Video","Harsh Sanghavi / Surat MLAs","2 / month"],["Re-skilling success stories","Reel","Surat IT","2 / week"]],
      kpi: "Move Katargam / Varachha online mood from +6–9 to +20." },
    { t: "“Gujarat = development: CWG 2030, Olympics, semiconductors”", by: ["BJP"], reach: "52.6k", trend: 18, status: "strong", regions: ["Ahmedabad","South Guj.","Central Guj."],
      ours: "Our best-performing story. 78% positive comments.",
      ev: { theirPosts: 0, ourPosts: 58, theirEng: 0, ourEng: 2.7, theirReply: 0, ourReply: 1.1 },
      why: ["Pride works — but mainly in cities", "Rural Saurashtra asks ‘what do I get?’"],
      counter: "Amplify: tie every infra post to jobs (‘X jobs in your district’). Collaborate with sports and youth creators.",
      playbook: [["‘Jobs in your district’ from each big project","Carousel","State IT","Weekly"],["Sports & youth creator collabs","Reels","IT cell","4 / month"],["CWG countdown series","Reel","State IT","Weekly"]],
      kpi: "Keep 75%+ positive; raise share of this story in Saurashtra from 12% to 25%." },
    { t: "“Smart meters = bigger bills”", by: ["AAP"], reach: "18.9k", trend: 15, status: "none", regions: ["South Guj.","Ahmedabad","Central Guj."],
      ours: "No explainer content at all from BJP accounts in this window.",
      ev: { theirPosts: 22, ourPosts: 0, theirEng: 2.9, ourEng: 0, theirReply: 3.0, ourReply: 0 },
      why: ["Fear spreads with no answer", "Real bill photos posted by citizens feel like proof"],
      counter: "Simple bill-comparison reels in Gujarati; myth-vs-fact carousel; helpline number in every post.",
      playbook: [["Bill comparison: old meter vs smart meter","Reel 30s","DISCOM + IT","This week"],["Myth vs fact","Carousel","State IT","This week"],["Helpline in every reply","Comment replies","Response desk","Daily"]],
      kpi: "Publish within 5 days; slow this narrative’s growth to under 5% a week." },
    { t: "“Visavadar shows Saurashtra wants change”", by: ["AAP"], reach: "22.3k", trend: 12, status: "partial", regions: ["Saurashtra"],
      ours: "Only state-level replies. Local MLAs in Saurashtra are silent on it.",
      ev: { theirPosts: 31, ourPosts: 6, theirEng: 3.0, ourEng: 1.0, theirReply: 4.0, ourReply: 0.5 },
      why: ["A by-poll win is a story of momentum", "Our local leaders do not post about their own work"],
      counter: "Saurashtra MLAs post ‘My seat, my work’ report cards; avoid tagging or quoting AAP leaders directly (don’t amplify).",
      playbook: [["‘My seat, my work’ report card","Reel 60s","Every Saurashtra MLA","Every 2 weeks"],["Fact post: state works done in the Visavadar area","Carousel","State IT","Monthly"]],
      kpi: "Every Saurashtra MLA posts 2 report cards in 30 days." },
    { t: "“Drugs & liquor: who is protecting whom?”", by: ["AAP","BJP"], reach: "21.1k", trend: -6, status: "partial", regions: ["South Guj.","Kutch"],
      ours: "Seizure posts by Home dept do well (+), but comment threads turn to ‘hooch tragedy’ questions.",
      ev: { theirPosts: 18, ourPosts: 26, theirEng: 2.2, ourEng: 2.4, theirReply: 2.6, ourReply: 1.8 },
      why: ["We win on action; we lose in the comment thread", "No pinned answer to the liquor question"],
      counter: "Keep seizure posts; add rehab/awareness angle; pin an FAQ reply on threads.",
      playbook: [["Pinned FAQ on seizure posts","Comment","Home dept IT","Every post"],["Anti-drug creator campaign","Reels","Youth wing","Monthly"]],
      kpi: "Keep positive share above 55%." }
  ],

  /* ---------- Accounts ---------- */
  accounts: [
    {
      id: "modi", name: "Narendra Modi", gu: "નરેન્દ્ર મોદી", role: "Prime Minister of India · Gujarat-tagged comments only", party: "BJP", side: "own",
      links: { x: "https://x.com/narendramodi", ig: "https://www.instagram.com/narendramodi/", fb: "https://www.facebook.com/narendramodi", yt: "https://www.youtube.com/@narendramodi" },
      posts: 46, comments: 38600, eng: 4.6, reply: 0.1, reels: 60, gujarati: 25,
      sent: { pos: 74, neu: 15, neg: 11 },
      summary: "Our strongest asset by far: Gujarati comments on his posts are 74% positive. But Gujarat users also use his comment sections to raise local complaints (roads, crop relief, jobs), because state leaders don’t reply to them.",
      likes: [ ["National pride & leadership", 34], ["‘Gujarat no dikro’ connection", 22], ["Development & infrastructure", 18], ["Welfare schemes", 14], ["CWG 2030 / Olympic bid", 12] ],
      complaints: [ ["Jobs & unemployment", 26], ["Price rise", 22], ["Local Gujarat issues tagged to him", 20], ["Paper leaks", 17], ["Fuel prices", 15] ],
      wants: ["Jobs for Gujarat’s youth", "Someone to act on local complaints", "More Gujarati content"],
      missing: ["Gujarat team does not re-use his Gujarat posts with a local angle", "Local complaints under his posts are never routed to the state team", "Only 25% of his posts are in Gujarati — Gujarati versions get far more local engagement"],
      actions: ["Repost every Gujarat-related PM post with a local district angle within 1 hour", "Route Gujarat complaints from his comment sections to the state response desk", "Use each PM Gujarat visit to anchor district ‘proof’ posts (beneficiaries, projects)", "Make Gujarati-subtitled cuts of his speeches for state and MLA pages"],
      best: { post: "Gujarat visit / roadshow reel", x: "8.4×" }, worst: { post: "Text-only policy graphic", x: "0.9×" },
      format: "Event reel with crowd, 30–45 sec", time: "7:00–9:00 PM",
      quotes: [
        ["Modi saheb Gujarat nu gaurav che 🇮🇳🙏", "pos", "IG"],
        ["Saheb, amara gaam na rasta vishe pan kaik karavo", "neg", "FB"],
        ["મોદીજી જેવા નેતા સદીમાં એક જ વાર મળે", "pos", "FB"],
        ["Nokri kyare? Gujarat na yuvano rah jove che", "neg", "X"],
        ["CWG 2030 Gujarat ma lavva badal aabhar 🙏", "pos", "X"]
      ]
    },
    {
      id: "shah", name: "Amit Shah", gu: "અમિત શાહ", role: "Union Home & Cooperation Minister · MP Gandhinagar", party: "BJP", side: "own",
      links: { x: "https://x.com/AmitShah", ig: "https://www.instagram.com/amitshahofficial/", fb: "", yt: "" },
      posts: 63, comments: 21900, eng: 2.4, reply: 0.1, reels: 35, gujarati: 30,
      sent: { pos: 62, neu: 18, neg: 20 },
      home: { seat: "Gandhinagar (Lok Sabha)", approval: 70, note: "Strong in Gandhinagar. Across Gujarat, comments treat him as the final word on the party — anger at local leaders is often addressed to him." },
      summary: "Seen as the strongest organiser and a tough Home Minister. Gujarati comments praise Gandhinagar development and the cooperative (dairy) push. Criticism: local leaders not listening to karyakartas, paper leaks and drugs at ports.",
      likes: [ ["Strong leader / security", 30], ["Gandhinagar development", 22], ["Cooperative & dairy push", 18], ["Organisation strategist", 16], ["Gujarati speeches", 14] ],
      complaints: [ ["Local leaders don’t listen", 27], ["Karyakarta grievances", 19], ["Paper leaks", 19], ["Drugs at ports", 18], ["Price rise", 17] ],
      wants: ["Fix the local leadership problem", "Exam reform that shows results", "More Gujarati speech clips"],
      missing: ["Gujarati clips of his Gujarat speeches are rarely posted", "Cooperative-sector wins for Gujarat dairy farmers are under-told", "No Gandhinagar report card in 30 days"],
      actions: ["Post Gujarati speech clips (subtitled) from every Gujarat visit", "Series on cooperative & dairy wins for North Gujarat and Saurashtra farmers", "Quarterly Gandhinagar ‘kaam no hisaab’ report card", "Route karyakarta grievances in his comments to the state organisation"],
      best: { post: "Gujarati speech clip at a sahkar (cooperative) event", x: "5.2×" }, worst: { post: "Official meeting photo", x: "0.5×" },
      format: "Gujarati speech clip, 45–60 sec", time: "8:00–9:30 PM",
      quotes: [
        ["Amitbhai ni ranniti same koi tike nahi 💪", "pos", "X"],
        ["Saheb, local neta karyakarta ne sambhalta nathi", "neg", "FB"],
        ["Gandhinagar ma kaam dekhay che 👍", "pos", "IG"],
        ["Port par drugs kem pakday che, aavta kem nathi rokata?", "neg", "X"],
        ["Sahkar thi pashupalako ne faydo thayo 🙏", "pos", "FB"]
      ]
    },
    {
      id: "bhupendra", name: "Bhupendra Patel", gu: "ભૂપેન્દ્ર પટેલ", role: "Chief Minister, Gujarat", party: "BJP", side: "own",
      links: { x: "https://x.com/Bhupendrapbjp", ig: "https://www.instagram.com/bhupendrapbjp/", fb: "https://www.facebook.com/ibhupendrapatel", yt: "https://www.youtube.com/@BhupendraPatelBJP" },
      posts: 74, comments: 17900, eng: 1.4, reply: 0.4, reels: 15, gujarati: 70,
      sent: { pos: 58, neu: 24, neg: 18 },
      home: { seat: "Ghatlodia", approval: 71, note: "Home seat is very positive (+44). Statewide, the CM is liked personally but blamed for roads and recruitment." },
      summary: "People like his calm, approachable ‘Dada’ image and the crop-relief and CWG 2030 announcements. Anger sits in the comments on roads, bridges and recruitment — and those comments get no reply.",
      likes: [ ["Calm, approachable ‘Dada’ image", 31], ["Crop relief package", 22], ["CWG 2030 / Olympic push", 18], ["New projects & infra", 15], ["Festival & culture posts", 14] ],
      complaints: [ ["Potholes & bridge safety", 34], ["Paper leak / recruitment delay", 21], ["Urea / fertiliser queues", 17], ["Relief money not received yet", 16], ["Smart meter bills", 12] ],
      wants: ["Dates: when will my road be repaired?", "A recruitment calendar for youth", "Proof that relief money reached farmers"],
      missing: ["Only 0.4% of complaint comments get any reply — critics set the tone of the thread", "Just 11 of 74 posts are short Gujarati reels; most are meeting photos", "Announcements without follow-up: no ‘done’ or before/after posts", "Almost no Saurashtra village content in 30 days"],
      actions: ["Start a weekly 60-sec reel ‘Dada no Javab’ answering the top 3 complaints from comments", "Pin a district-wise road & bridge repair tracker; update every Monday", "Post 5 farmer testimonials on relief received (Saurashtra first)", "IT cell: reply within 2 hours to the 30 most-liked critical comments each day", "One unscripted village visit video per week — Saurashtra first", "Monthly Instagram Live with youth on recruitment"],
      best: { post: "Crop relief announcement (reel)", x: "4.1×" }, worst: { post: "Review meeting photo carousel", x: "0.4×" },
      format: "Gujarati reel, 30–45 sec", time: "8:00–9:30 PM",
      quotes: [
        ["Dada saras manas che, pan amara gaam no rasto 2 varas thi tutelo che 🙏", "neg", "IG"],
        ["ખેડૂતો માટે સહાય જાહેર કરી એ માટે આભાર, હવે પૈસા જલ્દી ખાતામાં આવે એવું કરો", "neu", "FB"],
        ["CWG 2030 Ahmedabad ma! Proud moment for every Gujarati 🇮🇳🔥", "pos", "X"],
        ["Paper leak thay pachhi navi exam ni date j nathi aavti. Youth nu shu?", "neg", "IG"],
        ["ઘણા વર્ષો પછી એવા CM જે સાદા અને સૌમ્ય છે 👏", "pos", "FB"]
      ]
    },
    {
      id: "harsh", name: "Harsh Sanghavi", gu: "હર્ષ સંઘવી", role: "Deputy Chief Minister, Gujarat", party: "BJP", side: "own",
      links: { x: "https://x.com/sanghaviharsh", ig: "https://www.instagram.com/iharshsanghavi/", fb: "https://www.facebook.com/sanghaviharsh", yt: "https://www.youtube.com/@HarshSanghavi.official" },
      posts: 96, comments: 16200, eng: 2.3, reply: 2.1, reels: 55, gujarati: 62,
      sent: { pos: 61, neu: 19, neg: 20 },
      home: { seat: "Majura", approval: 68, note: "Strong at home (+38). Nearby Katargam and Varachha (diamond belt) are at risk — he is the best-placed leader to speak to them." },
      summary: "Strongest youth connect in the BJP set. Drug-seizure and on-ground videos perform very well. Criticism is about liquor enforcement, e-challans and city safety incidents.",
      likes: [ ["Youth connect & energy", 29], ["Drug seizures / police action", 26], ["Quick on-ground presence", 21], ["Sports & youth events", 14], ["Navratri / festival posts", 10] ],
      complaints: [ ["Liquor enforcement questions", 27], ["Traffic e-challan anger", 22], ["Police behaviour complaints", 20], ["Women-safety incidents in cities", 19], ["Surat-centric content", 12] ],
      wants: ["Faster action on local crime complaints", "Fewer e-challan drives, more road fixing", "More visits outside Surat", "Help for diamond workers"],
      missing: ["Saurashtra & North Gujarat audiences under-served (only 7 of 96 posts)", "Comment threads on seizure posts drift to ‘hooch’ questions — no pinned answer", "No collaboration with local creators despite strong youth reach", "Silent on the diamond slowdown next door to his seat"],
      actions: ["Pin an FAQ comment on every seizure post (what happens next, helpline)", "Weekly ‘Surat-bahar’ visit series: one district per week", "Partner with 5 Gujarati youth creators for anti-drug awareness reels", "Turn e-challan anger into a ‘road safety + road repair’ two-way message", "Lead the diamond-worker outreach: meet unions on camera every 2 weeks"],
      best: { post: "Late-night police patrol reel", x: "5.6×" }, worst: { post: "Official circular image", x: "0.3×" },
      format: "On-ground video, 45–60 sec", time: "9:00–10:30 PM",
      quotes: [
        ["Harshbhai ni energy alag j che 🔥 drugs pe action jaruri hatu", "pos", "IG"],
        ["Daru bandhi khali kagal par che, darek gaam ma male che", "neg", "FB"],
        ["E-challan bharva karta pehla rasta saru karo saheb", "neg", "IG"],
        ["Navratri ma police ni vyavastha saras hati 👏", "pos", "X"],
        ["Surat sivay bija shehar pan Gujarat ma che 🙂", "neu", "IG"]
      ]
    },
    {
      id: "crpaatil", name: "C. R. Paatil", gu: "સી. આર. પાટીલ", role: "Union Minister, Jal Shakti · MP Navsari", party: "BJP", side: "own",
      links: { x: "https://x.com/CRPaatil", ig: "https://www.instagram.com/crpaatil/", fb: "https://www.facebook.com/CRPaatil", yt: "" },
      posts: 68, comments: 10400, eng: 1.1, reply: 0.9, reels: 20, gujarati: 35,
      sent: { pos: 49, neu: 27, neg: 24 },
      home: { seat: "Navsari", approval: 64, note: "Positive in Navsari (+26). Statewide, Gujarati audiences find his content national and distant." },
      summary: "Respected as the organisation builder. His national water role is visible, but Gujarati audiences see little that is about their village. Hindi-heavy content gets lower local engagement.",
      likes: [ ["Organisation builder / page committee", 28], ["Water projects (Nal se Jal)", 24], ["Navsari development", 19], ["National role & pride", 17], ["Karyakarta connect", 12] ],
      complaints: [ ["Drinking water gaps in villages", 31], ["Feels distant from local issues", 23], ["Tone of some remarks", 18], ["Diamond industry slowdown (Surat)", 16], ["Tap connected, water not coming", 12] ],
      wants: ["Water in taps, not just connections", "Help for diamond workers", "More Gujarati content"],
      missing: ["Only 35% of posts in Gujarati; Gujarati posts get 2.2× engagement", "Water-scheme posts invite ‘no water in my village’ replies — none answered", "No Navsari constituency report card in 30 days"],
      actions: ["Reply-and-resolve: route village water complaints to a helpline and post the fixes", "Make 50% of posts Gujarati; reuse national posts with a Gujarat angle", "One reel per week for Surat diamond workers (schemes, support)", "Quarterly Navsari ‘kaam no hisaab’ report card", "Use his organisation image: monthly message to page-committee members"],
      best: { post: "Karyakarta sammelan speech clip", x: "3.0×" }, worst: { post: "Ministry press release card", x: "0.5×" },
      format: "Speech clip with Gujarati subtitles", time: "7:30–9:00 PM",
      quotes: [
        ["પાટીલ સાહેબે સંગઠન મજબૂત બનાવ્યું એ બધા જાણે છે 🙏", "pos", "FB"],
        ["Nal to lagi gayo, pan pani aavtu nathi amare gaam", "neg", "FB"],
        ["Diamond workers ni halat kharab che, kaik karo", "neg", "X"],
        ["Navsari ma kaam dekhay che 👍", "pos", "IG"],
        ["Hindi ma kem? Gujarati ma vaat karo", "neu", "IG"]
      ]
    },
    {
      id: "jagdish", name: "Jagdish Vishwakarma", gu: "જગદીશ વિશ્વકર્મા", role: "State President, BJP Gujarat · MLA Nikol", party: "BJP", side: "own",
      links: { x: "https://x.com/iJagdishBJP", ig: "https://www.instagram.com/ijagdishbjp/", fb: "https://www.facebook.com/iJagdishBJP", yt: "https://www.youtube.com/@iJagdishBJP" },
      posts: 52, comments: 5600, eng: 0.8, reply: 1.2, reels: 10, gujarati: 85,
      sent: { pos: 54, neu: 30, neg: 16 },
      home: { seat: "Nikol", approval: 63, note: "Positive at home (+31). Statewide, many people do not know him yet — 30% neutral is an opportunity." },
      summary: "A newer face online — audiences are still forming an opinion (30% neutral). Karyakartas welcome his grassroots background. Most posts are event photos; very few are about public issues.",
      likes: [ ["Grassroots / karyakarta background", 34], ["OBC & community representation", 22], ["Simple, accessible style", 19], ["Organisation tours", 15], ["Festival greetings", 10] ],
      complaints: [ ["Karyakarta grievances (posts, tickets)", 29], ["Low visibility on public issues", 27], ["Too many event photos", 18], ["Local body corruption claims", 14], ["Slow response to local leaders", 12] ],
      wants: ["Hear karyakartas directly", "A clear stand on road, water, jobs", "More videos, fewer photos"],
      missing: ["Only 12% of posts are about public issues; 70% are event photos", "No video format that gives him a recognisable voice", "No regular channel for karyakarta feedback"],
      actions: ["Monthly ‘Pramukh Samvad’ Facebook Live with karyakartas", "One issue-based reel per week (state stand on a top complaint)", "Share karyakarta success stories: ‘Mara booth ni vaat’ series", "Use this tool’s weekly report as his talking points", "Tour Saurashtra’s at-risk seats and post from each"],
      best: { post: "Booth-level karyakarta meeting video", x: "2.4×" }, worst: { post: "Welcome-banner photo album", x: "0.3×" },
      format: "Facebook Live / talking-head reel", time: "8:00–9:00 PM",
      quotes: [
        ["Jamini star na karyakarta pramukh bane e BJP ma j shakya che 🙏", "pos", "FB"],
        ["Saheb, karyakarta ni vaat pan sambhlo, local leaders sambhalta nathi", "neg", "FB"],
        ["Nava pramukh ne shubhechha 💐", "pos", "IG"],
        ["Photo ochha ane kaam ni vaat vadhu karo", "neu", "X"],
        ["અમારા તાલુકામાં ક્યારે આવશો?", "neu", "FB"]
      ]
    },
    {
      id: "hardik", name: "Hardik Patel", gu: "હાર્દિક પટેલ", role: "MLA, Viramgam", party: "BJP", side: "own",
      links: { x: "https://x.com/HardikPatel_", ig: "https://www.instagram.com/hardikpatel.official/", fb: "", yt: "" },
      posts: 61, comments: 9800, eng: 1.9, reply: 0.6, reels: 40, gujarati: 80,
      sent: { pos: 38, neu: 22, neg: 40 },
      home: { seat: "Viramgam", approval: 41, note: "Home seat online mood is negative (−6) — the only BJP leader here weaker at home than statewide." },
      summary: "Most polarised comment section in the BJP set. Viramgam work updates do well, but threads get pulled back to his past. Strong youth reach that is not being used for local proof.",
      likes: [ ["Viramgam development updates", 30], ["Youth appeal & oratory", 24], ["Patidar community events", 18], ["Accessible on social media", 16], ["Sports & youth programs", 12] ],
      complaints: [ ["Past statements resurfaced", 29], ["Viramgam drainage & roads", 22], ["‘Changed sides’ taunts", 21], ["Local water shortage", 15], ["Not enough time in constituency", 13] ],
      wants: ["Proof of work in Viramgam", "Fix drainage before monsoon", "Talk about the future, not the past"],
      missing: ["Replies only 0.6% — trolls dominate top comments", "No regular Viramgam report card", "Speeches get views but low positive share"],
      actions: ["Viramgam ‘Report Card’ reel every 2 weeks with residents speaking", "Moderate: hide abusive comments, pin a positive local voice", "Pre-monsoon drainage drive, filmed and posted", "Keep national/caste debates off his page; stay hyper-local", "Use his youth reach for state campaigns (jobs, sports) outside his seat"],
      best: { post: "Viramgam road inauguration with residents", x: "3.4×" }, worst: { post: "Political statement graphic", x: "0.6×" },
      format: "Constituency vlog, 60 sec", time: "7:00–8:30 PM",
      quotes: [
        ["Viramgam ma navo rasto saras banyo, thank you Hardikbhai", "pos", "IG"],
        ["Pehla andolan, have satta... badhu yaad che", "neg", "X"],
        ["Gutter ni samasya hal karo, chomasa ma bahu taklif che", "neg", "FB"],
        ["Yuvano mate sports ground banavyu e saru kaam 👍", "pos", "IG"],
        ["Vidhansabha ma Viramgam no avaaj uthavo", "neu", "FB"]
      ]
    },
    {
      id: "bjpguj", name: "BJP Gujarat", gu: "ભાજપ ગુજરાત", role: "Official state party account", party: "BJP", side: "own",
      links: { x: "https://x.com/BJP4Gujarat", ig: "https://www.instagram.com/bjp4gujarat/", fb: "https://www.facebook.com/Bjp4Gujarat", yt: "https://www.youtube.com/@BJP4Gujarat" },
      posts: 148, comments: 21300, eng: 1.0, reply: 0.2, reels: 15, gujarati: 75,
      sent: { pos: 47, neu: 25, neg: 28 },
      summary: "Huge reach, but the comment section is effectively handed to opposition supporters: 63% of the most-liked comments are critical. PM Modi content is the top performer; generic posters are the weakest.",
      likes: [ ["PM Modi content", 33], ["Development / ‘double engine’", 24], ["CWG 2030 / Olympics", 19], ["Hindutva & culture posts", 14], ["Welfare scheme posts", 10] ],
      complaints: [ ["Bridge collapses & accountability", 26], ["Paper leaks & jobs", 24], ["Inflation", 18], ["Local corruption", 17], ["Same posters every day", 15] ],
      wants: ["Answers, not only posters", "Local news from my district", "Jobs data"],
      missing: ["Reply rate 0.2% — top comments are mostly critical", "Creative fatigue: 70% posters, 15% reels", "No district-specific content; Saurashtra conversation is lost to AAP", "No content at all on smart meters or diamond workers"],
      actions: ["Comment-response desk: 2 people, 2-hour SLA, approved reply bank", "Shift mix to 40% reels; retire daily generic posters", "Weekly ‘Gujarat ma aa athvadiye’ district round-up", "Use narrative alerts from this tool to post a counter within 24 hours", "Repost the best local MLA / karyakarta videos daily"],
      best: { post: "PM Modi Gujarat visit reel", x: "6.2×" }, worst: { post: "Daily quote poster", x: "0.2×" },
      format: "Reel with leader + beneficiary", time: "8:30–10:00 PM",
      quotes: [
        ["Modi ji ni vaat j alag che 🇮🇳🙏", "pos", "IG"],
        ["Pul padi jaay ane koi javabdari nahi?", "neg", "FB"],
        ["Bharti kyare? Darek varse ek j vaat", "neg", "IG"],
        ["Gujarat no vikas aakhu desh jove che 💪", "pos", "X"],
        ["Roj na poster karta gaam ni vaat karo", "neu", "FB"]
      ]
    },
    {
      id: "gopal", name: "Gopal Italia", gu: "ગોપાલ ઇટાલિયા", role: "AAP MLA, Visavadar", party: "AAP", side: "opp",
      links: { x: "https://x.com/Gopal_Italia", ig: "https://www.instagram.com/gopal_italia/", fb: "https://www.facebook.com/gopalitaliaofficial", yt: "" },
      posts: 58, comments: 14900, eng: 3.2, reply: 4.8, reels: 75, gujarati: 95,
      sent: { pos: 66, neu: 14, neg: 20 },
      summary: "The most effective opposition voice online. Raw, selfie-style Gujarati videos from villages, fast replies and one clear theme — farmers. His engagement is more than double the BJP leader average. Threat: high in Saurashtra.",
      likes: [ ["Speaks for farmers", 34], ["Raw, local Gujarati style", 23], ["Takes on corruption", 19], ["Visavadar win = proof", 14], ["Replies to people", 10] ],
      complaints: [ ["‘Only drama, no work’", 31], ["Past controversial remarks", 24], ["Delhi/Punjab model doubts", 21], ["AAP internal issues", 14], ["Visavadar local work", 10] ],
      pushes: ["Farmers ignored after unseasonal rain", "Fertiliser shortage & queues", "Corruption in local bodies", "‘Visavadar showed the way’", "Diamond-worker distress (Surat)"],
      works: ["95% Gujarati, colloquial", "75% videos, filmed on phone in fields", "Replies to 4.8% of comments (BJP avg: 1.1%)", "Posts within hours of a local incident", "Tours a new village almost every day"],
      weak: ["Few posts about his own Visavadar work — ‘drama vs work’ is his biggest weakness in comments", "Little content for cities and women", "Depends on one theme; quiet when farmers are not in the news"],
      counter: ["Do not quote or tag him — it amplifies him", "Answer his top theme with proof: village-wise relief lists and farmer testimonials", "Let local Saurashtra BJP MLAs respond, in the same raw video style", "Highlight state works in the Visavadar area — fact-based, no personal attacks", "Win the cities and women where he is absent"],
      best: { post: "Field video with farmers on crop loss", x: "7.8×" }, worst: { post: "Party press-conference clip", x: "0.7×" },
      format: "Selfie video in field, 60–90 sec", time: "7:00–8:00 PM",
      quotes: [
        ["Gopalbhai j sacho khedut no avaaj che 🔥", "pos", "IG"],
        ["Khali video banave che, kaam shu karyu Visavadar ma?", "neg", "FB"],
        ["Urea mate 6 kalak line ma ubha rahya, koi sambhalvavalu nathi", "pos", "FB"],
        ["2027 ma parivartan 💯", "pos", "X"],
        ["Natak band karo, Punjab ma shu thayu e juo", "neg", "X"]
      ]
    },
    {
      id: "aapguj", name: "AAP Gujarat", gu: "આપ ગુજરાત", role: "Official state party account", party: "AAP", side: "opp",
      links: { x: "https://x.com/AAPGujarat", ig: "https://www.instagram.com/aapgujarat/", fb: "https://www.facebook.com/AAPGujarat", yt: "" },
      posts: 112, comments: 12700, eng: 2.1, reply: 3.1, reels: 60, gujarati: 88,
      sent: { pos: 52, neu: 18, neg: 30 },
      summary: "Runs a tight issue calendar: farmers on Monday, paper leaks mid-week, road/bridge incidents the same day they happen. Amplifies Gopal Italia’s videos. Weakness: comments question governance record in Punjab/Delhi.",
      likes: [ ["Raises local issues fast", 30], ["Farmer & youth focus", 27], ["Free electricity / education promise", 18], ["Gopal Italia clips", 15], ["New alternative", 10] ],
      complaints: [ ["Punjab / Delhi record", 33], ["Only criticism, no plan", 24], ["Leaders leaving the party", 18], ["Freebie politics", 15], ["Spam-like posting", 10] ],
      pushes: ["Paper leak & youth jobs", "Bridges & roads accountability", "Smart meter bills", "Farmers & fertiliser", "Diamond workers"],
      works: ["Same-day reaction to incidents", "Meme & carousel formats", "Clear weekly issue rotation", "Heavy reuse of leader clips"],
      weak: ["Comments keep asking ‘what is your plan?’", "Defections are mocked in comments", "Weak in North Gujarat and Kutch"],
      counter: ["Watch their weekly rotation — pre-empt with our own fact post the day before", "Smart meters: an explainer is missing on our side; publish it", "Use ‘Punjab/Delhi record’ only with sourced facts", "Do not respond on their posts; respond on ours"],
      best: { post: "Bridge incident carousel", x: "5.1×" }, worst: { post: "National leader event photo", x: "0.4×" },
      format: "Carousel / meme + short video", time: "6:30–8:00 PM",
      quotes: [
        ["AAP j vaat kare che youth ni", "pos", "IG"],
        ["Punjab ma shu karyu e pehla batavo", "neg", "FB"],
        ["Smart meter thi bill dabal thai gayu che 😡", "pos", "FB"],
        ["Khali virodh, plan kya che?", "neg", "X"],
        ["Have Gujarat ma badlav joie", "pos", "IG"]
      ]
    },
    {
      id: "incguj", name: "Gujarat Congress", gu: "ગુજરાત કોંગ્રેસ", role: "Official state party account", party: "INC", side: "opp",
      links: { x: "https://x.com/INCGujarat", ig: "https://www.instagram.com/incgujarat/", fb: "https://www.facebook.com/INCGujarat", yt: "https://www.youtube.com/@GujaratCongress" },
      posts: 73, comments: 9600, eng: 0.7, reply: 0.5, reels: 25, gujarati: 70,
      sent: { pos: 35, neu: 25, neg: 40 },
      summary: "Low online energy and a mocking comment section. Their issues overlap with AAP (jobs, bridges, prices), so they split the anti-BJP conversation online — AAP gains more from the same topics.",
      likes: [ ["Accountability on tragedies", 31], ["Price-rise posts", 24], ["Legacy & history posts", 17], ["Rahul Gandhi clips", 16], ["Local protests", 12] ],
      complaints: [ ["Weak organisation / ‘no leader’", 36], ["Leaders defecting", 24], ["Old-style posters", 16], ["Only national content", 14], ["Alliance confusion with AAP", 10] ],
      pushes: ["Unemployment", "Accountability for Morbi / Rajkot / Vadodara tragedies", "Price rise", "Constitution & reservation"],
      works: ["Tragedy-accountability posts get the most shares", "Protest videos from cities", "Strong individual MLAs (Vadgam, Anklav) outperform the party page"],
      weak: ["Party page is mostly national content", "Low reply rate", "Comment sections mock defections"],
      counter: ["Low threat online; monitor only", "Their tragedy-accountability content is picked up by AAP — answer on our pages with action-taken facts", "AAP–INC overlap: one fact-check post answers both", "Target INC seats with weak online presence (Vansda, Danta, Rapar, Somnath)"],
      best: { post: "Bridge collapse accountability video", x: "3.3×" }, worst: { post: "Anniversary poster", x: "0.2×" },
      format: "Protest video", time: "7:00–8:00 PM",
      quotes: [
        ["Congress j sacho virodh paksh hato, have koi nathi", "neg", "FB"],
        ["Morbi ni javabdari kyare nakki thashe?", "pos", "X"],
        ["Neta j party chodi jay che, pehla ghar sambhalo", "neg", "IG"],
        ["Mongvari par saru bolya", "pos", "FB"],
        ["AAP sathe chho ke virodh ma? Clear karo", "neu", "X"]
      ]
    }
  ],

  /* ---------- Opposition benchmarks ---------- */
  benchmarks: [
    // metric, BJP avg, AAP avg, INC avg, healthy target, unit, higherIsBetter
    ["Posts per day (per account)", 2.6, 2.9, 2.4, "2–3", "", 1],
    ["Engagement index (1.0 = typical page)", 1.4, 2.7, 0.7, "2.0+", "×", 1],
    ["Comments replied to", 0.9, 4.0, 0.5, "3%+", "%", 1],
    ["Video / reel share", 26, 68, 25, "50%+", "%", 1],
    ["Gujarati-language share", 68, 92, 70, "80%+", "%", 1],
    ["Hours to react to an incident", 38, 3, 20, "under 6", "h", 0],
    ["Posts with real people (not graphics)", 22, 71, 30, "50%+", "%", 1],
    ["Creator collaborations (30 days)", 2, 9, 1, "8+", "", 1]
  ],
  whereTheyWin: [
    ["Saurashtra villages", "Farmer relief, urea, crop prices — 47% share of voice vs our 39%."],
    ["Surat diamond belt", "Katargam, Varachha, Kamrej — we posted nothing for diamond workers in 30 days."],
    ["Instagram youth (18–30)", "Paper-leak anger; 68% of their content is video."],
    ["Speed", "They react in ~3 hours; we take ~38 hours."],
    ["Comment sections", "Their supporters dominate top comments on our own pages."]
  ],
  whereWeCanWin: [
    ["Cities & families", "CWG 2030, metro, development — 78% positive; AAP is absent."],
    ["Women", "Neither AAP nor INC posts for women; our welfare schemes are a natural fit."],
    ["AAP’s ‘drama vs work’ weakness", "31% of negative comments on Gopal Italia ask ‘what work?’ — answer with our work, not attacks."],
    ["Weak opposition seats", "Garidhar, Botad, Somnath, Vansda, Danta, Rapar — BJP already leads online mood."],
    ["North Gujarat & Kutch", "Stable; low effort to hold, frees resources for Saurashtra."]
  ],
  aapCalendar: [ ["Mon","Farmers / urea"], ["Tue","Youth & paper leaks"], ["Wed","Gopal Italia village tour"], ["Thu","Smart meters / prices"], ["Fri","Corruption story"], ["Sat","Diamond workers (Surat)"], ["Sun","Leader speech clips"] ],

  /* ---------- Action plan (30 days) ---------- */
  actionPlan: {
    quickWins: [
      "Start the comment-response desk tomorrow (2 people, CM + party pages)",
      "Publish the smart-meter explainer within 5 days",
      "First 10 farmer-testimonial reels from Saurashtra this week",
      "Diamond-worker content: first leader–union meeting video this week",
      "Retire the daily generic poster; replace with one reel"
    ],
    weeks: [
      { w: "Week 1", focus: "Stop the bleeding", items: ["Response desk live with reply bank", "Smart-meter explainer", "10 farmer testimonials", "Pinned FAQ on seizure posts"] },
      { w: "Week 2", focus: "Show proof", items: ["District repair tracker begins", "Recruitment calendar published", "Saurashtra MLAs post first report cards", "Diamond-worker scheme explainer"] },
      { w: "Week 3", focus: "Go local", items: ["Every at-risk seat gets 3 local videos", "Leaders’ village visits (Saurashtra)", "Creator collabs: 4 youth creators", "‘Dada no Javab’ episode 3"] },
      { w: "Week 4", focus: "Take the lead", items: ["CWG ‘jobs in your district’ series", "Instagram Live on recruitment", "Review numbers in LokDrishti; reset targets", "Plan the next 30 days"] }
    ],
    it: [
      { h: "Content", items: ["Move to 40–50% reels; phone-shot, in Gujarati, real people on screen", "Every announcement gets a follow-up ‘done’ post with before/after", "District round-up every week (‘Gujarat ma aa athvadiye’)", "Repost the best local MLA and karyakarta videos daily"] },
      { h: "Response desk", items: ["2-hour SLA on the 50 most-liked critical comments a day", "Approved Gujarati reply bank with helplines", "Hide abuse, never delete criticism; pin a factual reply", "Route real complaints to departments and post when solved"] },
      { h: "Rapid response", items: ["LokDrishti alert → counter post within 6 hours", "Pre-approved templates for incidents (bridge, fire, flood)", "Watch AAP’s weekly rotation; post our fact the day before"] },
      { h: "Creators & influencers", items: ["8 Gujarati creator collabs a month (youth, farming, comedy, sports)", "Local Saurashtra creators for farmer content", "Sports creators for CWG 2030"] },
      { h: "Data & tracking", items: ["Daily LokDrishti brief to state IT head at 9 AM", "Weekly seat-watch review of at-risk seats", "Monthly leader report cards"] }
    ],
    ground: [
      { h: "Booth & page committees", items: ["Panna pramukhs share relief-status lists in village WhatsApp groups", "Collect one beneficiary video per booth per month", "Report local complaints through a simple form within 24 hours"] },
      { h: "Saurashtra farmer drive", items: ["Village relief-status visits in Junagadh, Amreli, Gir Somnath, Morbi, Dev. Dwarka", "Help farmers file crop-insurance claims — film the help camps", "Same-day report of urea queues to district team"] },
      { h: "Surat diamond belt", items: ["Ratnakalakar help desks in Katargam, Varachha, Kamrej", "Register workers for skilling/relief schemes", "Collect success stories for IT cell"] },
      { h: "Youth & women", items: ["College samvad on recruitment calendar (Ahmedabad, Surat, Rajkot, Vadodara)", "Mahila morcha: welfare-scheme beneficiary stories", "Sports events tied to CWG 2030"] }
    ],
    leaders: [
      ["Narendra Modi (PM content)", "State team reposts every Gujarat-related PM post with a local angle within 1 hour; Gujarat complaints in his comments go to the response desk."],
      ["Amit Shah", "Gujarati speech clips from every Gujarat visit; cooperative & dairy wins series; Gandhinagar report card."],
      ["Bhupendra Patel", "Weekly ‘Dada no Javab’ reel; one Saurashtra village visit video per week; monthly youth Live."],
      ["Harsh Sanghavi", "Lead diamond-worker outreach; pinned FAQ on seizure posts; one district outside Surat per week."],
      ["C. R. Paatil", "50% Gujarati posts; village water complaints → helpline → fix post; page-committee messages."],
      ["Jagdish Vishwakarma", "Monthly ‘Pramukh Samvad’ live; tour at-risk Saurashtra seats; one issue reel per week."],
      ["Hardik Patel", "Viramgam report card every 2 weeks; moderation; use youth reach for state jobs campaign."],
      ["All Saurashtra MLAs", "‘My seat, my work’ report card every 2 weeks, raw phone video, in Gujarati."]
    ],
    contentBank: [
      ["Dada no Javab — top 3 complaints answered", "Reel 60s", "CM"],
      ["Farmer: ‘Sahay mali gai’ (relief received)", "Reel 45s", "Saurashtra"],
      ["Road repaired: before / after", "Reel 30s", "Every district"],
      ["Smart meter: old bill vs new bill", "Reel 30s", "Cities"],
      ["I got selected — new recruits", "Reel 30s", "Youth"],
      ["Ratnakalakar re-skilled, now earning", "Reel 45s", "Surat"],
      ["CWG 2030 countdown — jobs in your district", "Carousel", "All"],
      ["Mara booth ni vaat — karyakarta story", "Reel", "Karyakartas"],
      ["Myth vs fact (weekly)", "Carousel", "All"],
      ["Women beneficiaries: schemes that changed my life", "Reel", "Women"],
      ["Urea stock today in your taluka", "Story", "Saurashtra"],
      ["Bridge audit status", "Carousel", "Central Guj."]
    ],
    kpis: [
      ["Reply rate on CM + party pages", "0.3%", "3%"],
      ["Video share across BJP accounts", "26%", "45%"],
      ["Hours to react to incidents", "38h", "6h"],
      ["Net sentiment, Saurashtra", "+4", "+15"],
      ["Our share of farmer conversation", "25%", "45%"],
      ["At-risk seats (tracked)", "8", "4"]
    ],
    donts: ["Don’t tag or quote opposition leaders — it amplifies them", "Don’t delete criticism; reply, or hide only abuse", "Don’t attack individuals; use facts", "Don’t post announcements without a follow-up", "Don’t use fake accounts or paid trolls — it backfires and is traceable"]
  },

  qa: [
    "સૌરાષ્ટ્રમાં ખેડૂતો શું કહે છે?",
    "Which BJP leader has the biggest road complaint problem?",
    "Where is AAP gaining on us?",
    "Katargam ma shu chale che?",
    "આ અઠવાડિયે શું પોસ્ટ કરવું?",
    "Hardik Patel vishe loko shu kahe che?"
  ]
};
