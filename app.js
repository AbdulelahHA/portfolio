/* ===== Fill these in before launch ===== */
const CONTACT={email:"Abdulelah-Hamad@outlook.com",phone:"+966 505567821",whatsapp:"966505567821",github:"https://github.com/AbdulelahHA",linkedin:"https://linkedin.com/in/abdulelah-alsalamah-463622360",cv:"media/cv.pdf"};
/* email: "you@example.com"   phone: "+9665XXXXXXXX"   whatsapp: "9665XXXXXXXX" (digits only)
   github / linkedin: full URLs   cv: "media/cv.pdf" (put the file in media/) */
const SHOW_UNSET=false;
/* To add a project: add an object here, then add its strings (id_t, id_w, optional id_who, id_more, id_mine, id_cta) to T.en and T.ar.
   Business and tech views on the bridge page: add bv_<id> and tv_<id> to T.en and T.ar as a list of [heading, text] pairs, e.g.  bv_maal:[["The idea","..."],["The analysis","..."]]. Blank until you add them.
   stack = the tools used, shown on the tech view. Empty video/link values stay hidden. Put video files in media/. */
/* Page 1, "get to know me": draggable magnets. Personality words are set. Write a line for each in T (trd_<key>) and it shows when a magnet is tapped.
   Interests are blank for now: add entries like {k:"football",color:"mint"} and strings tr_<key> / trd_<key> in T.en and T.ar. */
const TRAITS=[{k:"curious",color:"violet",white:true},{k:"detail",color:"mango"},{k:"team",color:"mint"},{k:"calm",color:"coral"}];
const INTERESTS=[];
/* Certificates page. Add entries like:
   {color:"violet", date:"2025", href:"https://...", en:{t:"Course name", by:"Issuer"}, ar:{t:"اسم الدورة", by:"الجهة"}}
   genre is the subject (a key from GENRES). img is the picture of the certificate (opens large when the card is clicked). href is the link to verify it (optional). Empty list = dashed placeholder cards while SHOW_UNSET is true. */
/* Subjects: they become the filter chips above the wall. Rename, reorder or add subjects here, then give each certificate a genre key. */
const GENRES=[
  {"k":"ai","color":"violet","en":"AI and data","ar":"الذكاء الاصطناعي والبيانات"},
  {"k":"cloud","color":"sky","en":"Cloud","ar":"الحوسبة السحابية"},
  {"k":"front","color":"mango","en":"Web development: front end","ar":"تطوير الويب: الواجهة الأمامية"},
  {"k":"back","color":"coral","en":"Web development: back end","ar":"تطوير الويب: الواجهة الخلفية"},
  {"k":"systems","color":"lime","en":"Systems","ar":"الأنظمة"},
  {"k":"biz","color":"mint","en":"Business and professional skills","ar":"الأعمال والمهارات المهنية"},
  {"k":"ethics","color":"violet","en":"Ethics","ar":"الأخلاقيات"}
];
const CERTS=[
  {"genre":"ai","color":"violet","img":"media/certs/aws-ai.png","en":{"t":"AWS Certified AI Practitioner","by":"Amazon Web Services","date":"Sep 2026"},"ar":{"t":"AWS Certified AI Practitioner","by":"أمازون ويب سيرفيسز","date":"سبتمبر 2026"},"href":"https://mcit.futurex.sa/certificates/168290a937df45448a877d6cdc810d4c"},
  {"genre":"ai","color":"violet","img":"media/certs/databricks.png","en":{"t":"Databricks Generative AI","by":"Databricks","date":"Jan 2026"},"ar":{"t":"Databricks للذكاء الاصطناعي التوليدي","by":"Databricks","date":"يناير 2026"}},
  {"genre":"ai","color":"violet","img":"","en":{"t":"Artificial Intelligence Fundamentals","by":"IBM","date":"Oct 2025"},"ar":{"t":"أساسيات الذكاء الاصطناعي","by":"IBM","date":"أكتوبر 2025"},"href":"https://www.credly.com/badges/d647bc3d-7164-4f0f-96f7-e37f49cca359/linked_in_profile"},
  {"genre":"cloud","color":"sky","img":"media/certs/aws-learning-path.png","en":{"t":"AWS Certified Cloud Practitioner","by":"Amazon Web Services","date":"Aug 2026"},"ar":{"t":"AWS Certified Cloud Practitioner","by":"أمازون ويب سيرفيسز","date":"أغسطس 2026"},"href":"https://mcit.futurex.sa/certificates/277b62186d124b1f861edcd79822348c"},
  {"genre":"front","color":"mango","img":"media/certs/html.png","en":{"t":"Introduction to Programming Using HTML","by":"Tuwaiq Academy","date":"Sep 2025"},"ar":{"t":"مقدمة في البرمجة باستخدام HTML","by":"أكاديمية طويق","date":"سبتمبر 2025"}},
  {"genre":"front","color":"mango","img":"media/certs/css.png","en":{"t":"Introduction to Programming Using CSS","by":"Tuwaiq Academy","date":"Sep 2025"},"ar":{"t":"مقدمة في البرمجة باستخدام CSS","by":"أكاديمية طويق","date":"سبتمبر 2025"}},
  {"genre":"front","color":"mango","img":"media/certs/js101.png","en":{"t":"Introduction to Programming Using JavaScript","by":"Tuwaiq Academy","date":"Sep 2025"},"ar":{"t":"مقدمة في البرمجة باستخدام JavaScript","by":"أكاديمية طويق","date":"سبتمبر 2025"}},
  {"genre":"front","color":"mango","img":"media/certs/dom.png","en":{"t":"Introduction to DOM","by":"Tuwaiq Academy","date":"Sep 2025"},"ar":{"t":"مقدمة في DOM","by":"أكاديمية طويق","date":"سبتمبر 2025"}},
  {"genre":"front","color":"mango","img":"media/certs/js102.png","en":{"t":"JavaScript 102","by":"Tuwaiq Academy"},"ar":{"t":"JavaScript 102","by":"أكاديمية طويق"}},
  {"genre":"front","color":"mango","img":"media/certs/js103.png","en":{"t":"JavaScript 103","by":"Tuwaiq Academy"},"ar":{"t":"JavaScript 103","by":"أكاديمية طويق"}},
  {"genre":"back","color":"coral","img":"media/certs/nodejs.png","en":{"t":"Node JavaScript","by":"Tuwaiq Academy"},"ar":{"t":"Node JavaScript","by":"أكاديمية طويق"}},
  {"genre":"back","color":"coral","img":"media/certs/express.png","en":{"t":"Node Express","by":"Tuwaiq Academy"},"ar":{"t":"Node Express","by":"أكاديمية طويق"}},
  {"genre":"systems","color":"lime","img":"media/certs/coursera-unix.png","en":{"t":"Unix System Basics","by":"Codio, on Coursera","date":"Nov 2025"},"ar":{"t":"أساسيات نظام يونكس","by":"Codio على Coursera","date":"نوفمبر 2025"},"href":"https://coursera.org/verify/YZ73KZ2E5I87"},
  {"genre":"biz","color":"mint","img":"","en":{"t":"McKinsey.org Forward Program","by":"McKinsey &amp; Company","date":"Dec 2026"},"ar":{"t":"برنامج McKinsey.org Forward","by":"ماكنزي آند كومباني","date":"ديسمبر 2026"},"href":"https://www.credly.com/badges/5e0d0716-a5be-4e83-ad1c-39bf2edbe077/linked_in_profile"},
  {"genre":"ethics","color":"violet","img":"media/certs/coursera-ethics.png","en":{"t":"Ethics, Technology and Engineering","by":"Coursera","date":"Apr 2025"},"ar":{"t":"الأخلاقيات والتقنية والهندسة","by":"Coursera","date":"أبريل 2025"},"href":"https://coursera.org/verify/ELLA455TU2FJ"}
];
const PROJECTS=[
  {"id":"maal","color":"violet","white":true,"tag":"Ma'al","tagAr":"مآل","stack":["Python","pandas","scikit-learn","Isolation Forest","DuckDB","FastAPI","Next.js","React","TypeScript","Tailwind CSS"],"demo":true,"thumb":"","date":"","video":"","links":[]},
  {"id":"plm","color":"coral","tag":"IS454","tagAr":"IS454","stack":[],"thumb":"","date":"","video":"","links":[]},
  {"id":"afc","color":"mint","tag":"AFC2027","tagAr":"AFC2027","stack":["JavaScript (ES modules)","CSS","GitHub Pages","GitHub Actions","Node test runner","Cloudflare Workers","Web Push","VAPID"],"thumb":"media/afc2027.png","date":"","video":"","links":[{"label":"Live site","ar":"الموقع المباشر","href":"https://abdulelahha.github.io/AFC2027"}]},
  {"id":"wc","color":"sky","tag":"WC26","tagAr":"WC26","stack":["JavaScript (ES modules)","CSS","GitHub Pages","GitHub Actions","Node test runner","Cloudflare Workers"],"thumb":"","date":"","video":"","links":[{"label":"Live site","ar":"الموقع المباشر","href":"https://abdulelahha.github.io/WC26"}]},
  {"id":"cem","color":"mango","tag":"Campus Events","tagAr":"فعاليات الجامعة","stack":["Node.js","Express 5","Supabase (PostgreSQL)","SQL","HTML","CSS","JavaScript"],"thumb":"","date":"","video":"","links":[]}
];

const T={
 en:{name:"Abdulelah Alsalamah",contactnav:"Contact",coop:"Looking for co-op opportunities in Business Analysis, Product Management and Project Management.",cooptop:"Open to co-op: Business Analysis · Product Management · Project Management",cvh:"CV",cvhint:"Tap a project or a certificate to open it.",cvdl:"Download PDF",nav_about:"About",nav_certs:"Certificates",nav_projects:"Projects",nav_contact:"Contact",ask:"Who is Abdulelah?",headline:"Senior Software Engineering Student Specializing in Digital transformation.",
  about:"I build software, and I work out what a business needs from it.",
  status:"Software Engineering at Prince Sultan University (PSU)",statuss:"Digital Transformation track, Riyadh",club:"Member, Software Engineering Club (PSU), Sep 2024 to Dec 2026",ilabel:"Fields I'm interested in",f1:"Business analysis",f2:"Product",f3:"Project management",swipe:"Scroll down",
  nav_intro:"About",nav_tools:"About",nav_more:"Projects",
  n_projects:"projects",n_certs:"certificates",cvtop:"My CV",
  fname:"Abdulelah",lname:"Alsalamah",photoalt:"Abdulelah Alsalamah",
  degh:"Degree",dxh:"Digital Transformation",dxab:"DX",dxmore:"What is DX?",
  dx1:"Digital transformation is the work of changing how an organisation runs, using technology as the means rather than the point. It starts with the business: what the work actually is, where it loses time or information, and which decisions are made without the evidence to make them well. The software comes after that.",
  dx2:"Why I chose the track",
  dx3:"Because the part I enjoy is the part before the code: sitting with the problem until the gap is clear, then building the smallest thing that closes it. The track puts process modelling, requirements and systems analysis next to the engineering, which is the pairing I want to work in.",
  dx4:"Where it shows up here",
  dx5:"Both of these came out of the track:",
  dxclose:"Close",
  cvbrief:"The short version",cvexpand:"Read the whole CV",cvcollapse:"Fold it back up",
  cvtick:["Software Engineering at PSU, Digital Transformation track","Five projects, business side and tech side","15 certificates in AI, cloud, web and business","Looking for a co-op in BA, PM or project management"],
  toolsh:"What I build with",toolsub:"Every tool here is one I used on a project or a course below. The colour says which project.",
  eduh:"Education",eduwhere:"Prince Sultan University, Riyadh",edudeg:"Bachelor's, Software Engineering (Digital Transformation)",edudates:"Jan 2024 - expected July 2027",
  termleft:"abdulelah@portfolio",termright:"software engineering \u00b7 digital transformation",
  markerlabel:"Projects",dxopen:"What this track is",
  bridgeh:"Where business meets tech",bsub:"Two views of every project.",bh_a:"Where",bh_biz:"business",bh_mid:"meets",bh_tech:"tech",bizl:"Business view",techl:"Tech · Coding view",magp:"Personality",magi:"Outside work",tr_curious:"Curious",tr_detail:"Detail-oriented",tr_team:"Team player",tr_calm:"Calm under pressure",trd_curious:"",trd_detail:"",trd_team:"",trd_calm:"",workh:"Projects I worked on",sp1:"Schedule",sp2:"Groups",sp3:"Knockout",sp4:"Stats",pl1:"Project",pl2:"For",pl3:"Sheet",builtwith:"Built with",worksub:"One card per project. Click a card behind, or swipe the front one away.",stackh:"Stack",seamlabel:"Drag to give a side more room",
  legb:"Business side: understanding the problem",legt:"Tech side: building the solution",hintcap:"Drag the line, or tap a project.",sideb:"Business side",sidet:"Tech side",open:"Open project",
  b_plm:"Transformation blueprint for Zamil's chillers",b_maal:"Anomaly and forecast lenses",t_maal:"Desktop and mobile UI",t_sites:"Built and shipped both sites",
  ovh:"Projects",ovs:"The short version of each one. Open the ones that catch your eye.",ctas:["Wanna explore this?","Wanna dig into this?","Curious how it works?","Want the full story?","Caught your interest?"],csub:"Pick whichever is easiest for you.",myrole:"My role",moreh:"More projects",view:"View",morep:"Since that caught your interest, you should explore the rest.",back:"Back to the overview",
  side:"Side project, shipped",
  maal_t:"SME financial health platform",
  maal_w:"Helps a Saudi small business get finance: one profile built from its own bank transactions, read through credit, forecast and anomaly lenses, with Sharia and Zakat checks and every decision explained.",
  maal_who:"Saudi small and medium businesses seeking finance, and the lenders who assess them.",
  maal_more:"Senior project, team of five. Presented at the CCIS Expo, PSU. Supervisor: Dr. Suliman Mohamed Fati. Team: Abdulrahman Alharbi, Ahmed Altunusi, Faris Alsharifi, Mohammad Alshaibani and me.",
  maal_mine:["Owner of the cash-flow forecast lens","Owner of the anomaly-detection lens","Built the UI for desktop and mobile"],
  bv_maal:[["The gap","A Saudi small business that wants finance usually has bank transactions but no credit history, so a lender has nothing it can score. It is a thin-file borrower."],["Who feels it","The owner, who needs to understand any decision about their business, and the lender, who has no score to rely on."],["Why what exists falls short","Cash flow, anomaly detection and Zakat are one data problem, but each lives in a separate tool. Each tool sees only a piece of the picture, and any decision still has to be Sharia-compliant and explainable to the owner."],["The idea","Treat the business's own transactions as its credit history: build one behavioural profile from them and read it for credit, forecast and anomalies, with Sharia screening and Zakat alongside. When there is not enough data, say so instead of guessing."]],
  tv_maal:[["Models","Python 3.13 with pandas and scikit-learn. Credit: L2 logistic regression (XGBoost was tested and lost). Anomalies: Isolation Forest. Forecast: naive90 (Prophet and ARIMA were tested and lost)."],["Data and API","A DuckDB store and a FastAPI API with 10 routes, API-key auth and rate limiting."],["Trust","Every response carries a SHA-256 receipt, and a verifier re-runs any saved decision byte for byte. About 30 evaluation harnesses, and the build fails if a quoted figure drifts."],["Frontend","Next.js 16, React 19, TypeScript and Tailwind 4, with Arabic and English routes. Tested with Vitest, Playwright and axe accessibility checks."]],
  bvs_maal:["The gap: small businesses with no credit history","Lenders have nothing to score","Separate tools for cash flow, anomalies and Zakat","The idea: their own transactions are the history"],
  tvs_maal:["credit   = logistic_regression(l2)","anomaly  = isolation_forest","forecast = naive90","duckdb + fastapi (10 routes)","sha256 receipt on every response"],
  plm_t:"PLM transformation blueprint for Zamil's ASY chillers",
  plm_w:"A lifecycle plan for Zamil Air Conditioners' ASY air-cooled screw chillers: one serial-linked record of each unit from design to field service, tried in a small pilot first.",
  plm_who:"Zamil Air Conditioners, for its ASY air-cooled screw chillers (35 sizes, 50 to 590 tons).",
  plm_more:"IS454 course project, team of three: Faisal Almansour, Hussain Al Quraish and me. Instructor: Dr. Saeed Abo Oleet. Delivered as a 23-page report and a 12-slide deck.",
  bv_plm:[["The gap","Zamil's ASY chillers have no controlled configuration and BOM master per variant. Field data stops at the building's BMS and never returns to Zamil. And nothing links a unit's design revision, as-built record and service history by serial number."],["Who feels it","Zamil, which builds 35 sizes from 50 to 590 tons and cannot trace a unit across its life."],["Why what exists falls short","Zamil already runs PTC Creo and Windchill+, Oracle Fusion ERP and MES, Incorta, Genesys Cloud CX and a ThingWorx proof of concept. The systems exist. What is missing is the thread that connects them."],["The idea","Give every chiller one lifecycle record keyed on its serial number, fed by approved configuration, factory and commissioning data and verified field data. Nothing becomes an engineering finding until a model has diagnosed it and a technician has reviewed it. Prove it first on 10 units at 2 sites, read-only."]],
  tv_plm:[["Systems mapped","PTC Creo and Windchill+, Oracle Fusion Cloud ERP and MES, Incorta analytics, Genesys Cloud CX, the ASY controller (BACnet, Modbus, GSM) and a ThingWorx proof of concept."],["Target state","It reuses the existing systems, with the serial number as the join key across lifecycle phases."],["The decision","Five concepts were scored in a weighted decision matrix. C5 won at 3.80 out of 5."]],
  bvs_plm:["The gap: no thread from design to service","Field data never returns to Zamil","The systems exist, the link is missing","The idea: one record per serial number"],
  tvs_plm:["PTC Creo + Windchill+","Oracle Fusion ERP / MES","Incorta + Genesys Cloud CX","ASY: BACnet, Modbus, GSM","join key = serial number"],
  afc_t:"AFC Asian Cup 2027 live scores",
  afc_w:"Arabic-first, right-to-left live scores for the Asian Cup coming to Saudi Arabia in January 2027 (24 teams, 51 matches). Mecca time, four regional Saudi styles, and goal alerts to your phone.",
  afc_who:"Football fans in Saudi Arabia following the Asian Cup in Arabic.",
  afc_more:"Score apps are English-first, in the wrong time zone, and look the same for every tournament, and the feeds are messy. This one shows honest data: \"Qualified\" only when certain, and no invented scores. Group tables, bracket, stats and lineups on a pitch. A different Saudi style each visit: Najdi, Hejazi, Asiri or Hasawi.",
  afc_mine:["Came up with the idea, system workflow and design","Led the build: an AI agent challenged the idea and wrote the code","Shipped it live on GitHub Pages"],
  bv_afc:[["The gap","The Asian Cup comes to Saudi Arabia in January 2027 (24 teams, 51 matches), but score apps are English-first, show the wrong time zone, look the same for every tournament, and run on messy feeds."],["Who feels it","Saudi football fans who follow the tournament in Arabic."],["Why what exists falls short","They treat Arabic as a translation and every tournament as the same template: English-first, in the wrong time zone, and identical from one tournament to the next."],["The idea","Build it Arabic-first and right-to-left, on Mecca time, with a different regional Saudi look each visit, goal alerts, and honest data: \"Qualified\" only when certain, and no invented scores. Keep the engine tournament-agnostic, so a new tournament is just a new folder."]],
  tv_afc:[["Stack","Zero-dependency vanilla JavaScript (ES modules) and plain CSS on GitHub Pages, with no build step. Tested with the Node test runner; GitHub Actions tests, then deploys."],["Push alerts","Goal alerts run on a Cloudflare Worker with Web Push (RFC 8291) and VAPID (RFC 8292), with no dependencies."],["One engine","Tournament facts live as JSON in a folder, so a new tournament is a new folder. The same engine runs WC26."]],
  bvs_afc:["The gap: score apps are English-first","Wrong time zone, same look every tournament","The idea: Arabic-first, Mecca time","Honest data, a Saudi look each visit"],
  tvs_afc:["vanilla js + css, no build step","github pages + github actions","push = a cloudflare worker","web push rfc 8291, vapid 8292","tournament = a json folder"],
  wc_t:"FIFA World Cup 2026 live scores",
  wc_w:"Live scores for the 2026 World Cup, rebuilt from one 5,000-line file into a documented, tested site. The finished tournament is archived, so the site keeps working after the feed is gone.",
  wc_who:"Football fans following the 2026 World Cup.",
  wc_more:"Version 1 was one 5,000-line index.html written live. It joined data by team name, and its feed would vanish after the tournament. The rebuild is 270 lines plus 7 CSS files and about 20 modules, with its own match clock and a \"clean sheets\" stat no source offered. Tested with a football expert, a non-fan and a non-technical user.",
  wc_mine:["Came up with the idea, system workflow and design","Led the rebuild: an AI agent challenged the idea and wrote the code","Tested it with three kinds of user"],
  bv_wc:[["The gap","A live-scores site is only useful while its feed lasts. My first World Cup site was one 5,000-line file that joined data by team name, and its feed would vanish after the tournament."],["Who feels it","Football fans following the 2026 World Cup, including people who are not fans or not technical, who I tested it with."],["Why what exists falls short","The data sources do not give fans everything they want. For example, no source offered a clean-sheets stat."],["The idea","Rebuild it as a documented site with its own match clock, archive the finished tournament so it keeps working, and make the engine reusable. That engine is why AFC2027 exists."]],
  tv_wc:[["Stack","The same as AFC2027: zero-dependency vanilla JavaScript (ES modules), plain CSS, GitHub Pages, no build step, and the Node test runner."],["Data","Two Cloudflare Workers act as an API-key proxy. The knockout bracket is computed and tested against FIFA's published Round of 32. It has its own match clock and a clean-sheets stat no source offered."]],
  bvs_wc:["The gap: a site that dies with its feed","Version 1 was 5,000 lines in one file","No source offered clean sheets","The idea: archive it, make the engine reusable"],
  tvs_wc:["5,000 lines -> 270 + 7 css files","~20 es modules, no build","2 workers = api-key proxy","bracket tested vs FIFA's R32","own match clock"],
  cem_t:"Campus event management platform",
  cem_w:"One record for a university event, from the moment it is announced to the feedback after it ends: who registered, who actually turned up, and what they thought.",
  cem_who:"The staff and students who run events at the university, and the students who attend them.",
  cem_more:"A university course project, Aug 2025 to Jun 2026. Designed, documented and deployed as a team, one person per feature. I designed the data model and wrote the API and the pages for my feature.",
  cem_mine:["Designed the data model with the team","Wrote one feature end to end: database tables, API routes and pages","Documented the queries and deployed the app"],
  bv_cem:[["The gap","A university runs events across clubs, colleges and departments, and each one is organised on its own: a form here, a chat group there, a sign-in sheet on the day. Nothing joins up, so nobody can say who registered, who turned up, and what they thought of it."],["Who feels it","The organiser, who chases attendance by hand and has no record once the term ends, and the student, who signs up in one place and checks in somewhere else."],["Why what exists falls short","General event tools are built for ticketed public events with a clear seller and buyer. On a campus the same person is a student at one event and the organiser of the next, the people are already in the university's own records, and the history has to outlast the semester."],["The idea","Treat an event as one record rather than three disconnected lists: registration, check-in and feedback hang off the same event and the same person. Then the questions worth asking answer themselves, and the record survives the term."]],
  tv_cem:[["Stack","Node with Express 5, a Supabase PostgreSQL database, and plain HTML, CSS and JavaScript pages served as static files. No build step."],["Data model","Eight tables: User with student, faculty and admin as subtypes, then Event, registration, attendance and feedback. Roles are separate tables rather than a column, so each role carries only its own fields."],["The API","Five routers, one per feature, ten queries each: five plain reads and writes, and five that answer a real question — attendance rate per event, who registered but never came, most attended events, average rating per event, events running out of room."],["Decisions","The database's relationship cache was not set up, so joins are done in the API: fetch both sides, merge by id. Check-in refuses a second record for the same registration, and inserts work out the next event id instead of relying on the database."]],
  bvs_cem:["The gap: every event organised on its own","No record of who actually turned up","The idea: one record, not three lists","Registration, check-in and feedback joined"],
  tvs_cem:["express 5 + supabase (postgres)","8 tables, user -> student/faculty/admin","5 routers x 10 queries","joins merged in the api layer","no duplicate check-in"],
  tab_brief:"The project",tab_views:"Business and tech",tab_biz:"Business view",tab_tech:"Tech view",tab_mine:"What I did",tab_lens:"Try the lenses",tab_video:"Watch",nextbtn:"Next",
  what:"What it is",who:"Who it's for",more:"More",soon:"Video coming soon",
  lens_a:"Anomaly lens",lens_f:"Forecast lens",lens_ca:"Two months stand out from the usual pattern.",lens_cf:"The next six months, with the range widening further out.",sample:"Sample data for illustration, not real client numbers.",unusual:"Unusual",forecast:"Forecast",
  certh:"Certificates",certsub:"Courses and learning paths I have completed. Click a frame to read the certificate.",certverify:"Verify",certfull:"Full size",certall:"All",certpg:"Page",certview:"View certificate",certclose:"Close",certprev:"Previous",certnext:"Next",certadd:"Add a certificate",contacth:"Contact",availline:"Available for co-op: [dates]",c_email:"Email",c_phone:"Phone",c_wa:"WhatsApp",c_gh:"GitHub",c_li:"LinkedIn",c_cv:"CV",c_cvv:"Download my CV",unset:"Not added yet",dark:"Dark",light:"Light",other:"عربي"},
 ar:{name:"عبدالإله السلامة",contactnav:"تواصل",coop:"أدوّر فرصة تدريب تعاوني (Co-op) في تحليل الأعمال وإدارة المنتجات وإدارة المشاريع.",cooptop:"أدوّر فرصة تدريب تعاوني: تحليل الأعمال · إدارة المنتجات · إدارة المشاريع",cvh:"السيرة الذاتية",cvhint:"اضغط على مشروع أو شهادة عشان تفتحها.",cvdl:"حمّل ملف PDF",nav_about:"نبذة",nav_certs:"الشهادات",nav_projects:"المشاريع",nav_contact:"تواصل",ask:"منهو عبدالإله؟",headline:"طالب هندسة برمجيات في سنته الأخيرة، متخصص في التحول الرقمي.",
  about:"أبني البرامج، وأعرف وش تحتاج الأعمال منها.",
  status:"أدرس هندسة البرمجيات في جامعة الأمير سلطان (PSU)",statuss:"مسار التحول الرقمي · الرياض",club:"عضو في نادي هندسة البرمجيات بالجامعة، من سبتمبر 2024 إلى ديسمبر 2026",ilabel:"المجالات اللي تهمني",f1:"تحليل الأعمال",f2:"المنتجات",f3:"إدارة المشاريع",swipe:"مرّر لتحت",
  nav_intro:"نبذة",nav_tools:"نبذة",nav_more:"المشاريع",
  n_projects:"مشاريع",n_certs:"شهادة",cvtop:"سيرتي الذاتية",
  fname:"عبدالإله",lname:"السلامة",photoalt:"عبدالإله السلامة",
  degh:"الدرجة",dxh:"التحول الرقمي",dxab:"DX",dxmore:"وش يعني التحول الرقمي؟",
  dx1:"التحول الرقمي هو تغيير طريقة شغل المنشأة، والتقنية فيه وسيلة مو هدف. يبدأ من الأعمال نفسها: وش هو الشغل فعلاً، ووين يضيع الوقت أو المعلومة، وأي قرار ينتخذ بدون أدلة تكفي. والبرمجة تجي بعد هذا كله.",
  dx2:"ليش اخترت هذا المسار",
  dx3:"لأن الجزء اللي أستمتع فيه هو اللي قبل الكود: أقعد مع المشكلة إلى أن تتضح الفجوة، وبعدين أبني أصغر شي يسدها. والمسار يحط نمذجة العمليات وتحليل المتطلبات وتحليل الأنظمة جنب الهندسة، وهذا بالضبط الجمع اللي أبي أشتغل فيه.",
  dx4:"وين يبان في الموقع",
  dx5:"هذين المشروعين طلعوا من المسار:",
  dxclose:"إغلاق",
  cvbrief:"النسخة المختصرة",cvexpand:"اقرأ السيرة كاملة",cvcollapse:"اطوِها",
  cvtick:["هندسة برمجيات في جامعة الأمير سلطان، مسار التحول الرقمي","خمسة مشاريع، بمنظور الأعمال والمنظور التقني","15 شهادة في الذكاء الاصطناعي والسحابة والويب والأعمال","أدوّر تدريب تعاوني في تحليل الأعمال أو المنتجات أو المشاريع"],
  toolsh:"وش أبني فيه",toolsub:"كل أداة هنا استخدمتها في مشروع أو دورة تحت. واللون يقول في أي مشروع.",
  eduh:"الدراسة",eduwhere:"جامعة الأمير سلطان، الرياض",edudeg:"بكالوريوس هندسة البرمجيات، مسار التحول الرقمي",edudates:"يناير 2024 - التخرج المتوقع يوليو 2027",
  termleft:"abdulelah@portfolio",termright:"هندسة برمجيات · تحول رقمي",
  markerlabel:"المشاريع",dxopen:"عن هذا المسار",
  bridgeh:"حيث يلتقي الأعمال بالتقنية",bsub:"منظوران لكل مشروع.",bh_a:"حيث يلتقي",bh_biz:"الأعمال",bh_mid:"مع",bh_tech:"التقنية",bizl:"منظور الأعمال",techl:"المنظور التقني · البرمجة",magp:"شخصيتي",magi:"خارج العمل",tr_curious:"فضولي",tr_detail:"أهتم بالتفاصيل",tr_team:"أشتغل بروح الفريق",tr_calm:"هادي تحت الضغط",trd_curious:"",trd_detail:"",trd_team:"",trd_calm:"",workh:"مشاريع اشتغلت عليها",sp1:"المباريات",sp2:"المجموعات",sp3:"الإقصائيات",sp4:"الإحصاءات",pl1:"المشروع",pl2:"لصالح",pl3:"اللوحة",builtwith:"التقنيات المستخدمة",worksub:"لكل مشروع بطاقة. اضغط على اللي ورا، أو اسحب اللي قدّام.",stackh:"الأدوات",seamlabel:"اسحب لتمنح أحد الجانبين مساحة أكبر",
  legb:"جانب الأعمال: فهم المشكلة",legt:"جانب التقنية: بناء الحل",hintcap:"اسحب الخط، أو اضغط على مشروع.",sideb:"جانب الأعمال",sidet:"جانب التقنية",open:"افتح المشروع",
  b_plm:"مخطط التحول لمبردات زامل",b_maal:"عدسات كشف الشذوذ والتنبؤ",t_maal:"واجهات سطح المكتب والجوال",t_sites:"بنيت الموقعين وأطلقتهما",
  ovh:"المشاريع",ovs:"النسخة المختصرة من كل مشروع. افتح ما يلفت انتباهك.",ctas:["تبي تعرف أكثر؟","تبي نتعمق فيه؟","وش وراه؟ تعال شوف","تبي القصة كاملة؟","شدّك المشروع؟"],csub:"تواصل معي بالطريقة اللي تريحك.",myrole:"دوري",moreh:"مشاريع أخرى",view:"عرض",morep:"إذا شدّك هذا المشروع، شوف باقي المشاريع.",back:"الرجوع للمشاريع",
  side:"مشروع جانبي منشور",
  maal_t:"منصة الصحة المالية للمنشآت الصغيرة والمتوسطة",
  maal_w:"منصة تساعد المنشآت الصغيرة في السعودية تحصل على التمويل. نبني للمنشأة ملف واحد من معاملاتها البنكية نفسها، ونقرأه بثلاث عدسات: الائتمان والتنبؤ وكشف الشذوذ، مع فحص الشريعة وحساب الزكاة، وكل قرار نقدر نشرحه لصاحب المنشأة.",
  maal_who:"المنشآت الصغيرة والمتوسطة في السعودية اللي تدوّر تمويل، والجهات اللي تمولها وتقيّم طلباتها.",
  maal_more:"مشروع التخرج، اشتغلنا عليه خمسة. عرضناه في معرض CCIS بجامعة الأمير سلطان، بإشراف د. سليمان محمد فاتي. الفريق: عبدالرحمن الحربي، أحمد التونسي، فارس الشريفي، محمد الشيباني، وأنا.",
  maal_mine:["مسؤول عن عدسة التنبؤ بالتدفق النقدي","مسؤول عن عدسة كشف الشذوذ","بنيت الواجهة لسطح المكتب والجوال"],
  bv_maal:[["الفجوة","المنشأة الصغيرة اللي تدوّر تمويل عادةً عندها حركة معاملات في حسابها البنكي، بس ما عندها تاريخ ائتماني. فالممول ما يلقى شي يقيّمها عليه، ويصير ملفها رقيق."],["منهو المتأثر","صاحب المنشأة، اللي لازم يفهم أي قرار يخص منشأته، والممول، اللي يقرر وهو ما عنده تقييم يعتمد عليه."],["ليش الموجود ما يكفي","التدفق النقدي وكشف الشذوذ والزكاة كلها مشكلة بيانات وحدة، لكن كل واحد منها في أداة لحاله. وكل أداة ترى جزء من الصورة، وأي قرار لازم يكون متوافق مع الشريعة ونقدر نشرحه لصاحب المنشأة."],["الفكرة","نعتبر معاملات المنشأة نفسها هي تاريخها الائتماني: نبني منها ملف سلوكي واحد، ونقرأه للائتمان والتنبؤ والشذوذ، ومعه فحص الشريعة والزكاة. وإذا البيانات ما تكفي، نقول كذا بدل ما نخمّن."]],
  tv_maal:[["النماذج","Python 3.13 مع pandas وscikit-learn. نموذج الائتمان انحدار لوجستي بتنظيم L2، وجرّبنا XGBoost وما تفوّق عليه. كشف الشذوذ بـ Isolation Forest. التنبؤ بـ naive90، وجرّبنا Prophet وARIMA وخسروا قدامه."],["البيانات والواجهة البرمجية","قاعدة بيانات DuckDB، وواجهة FastAPI فيها 10 مسارات، مع مفتاح API للدخول وحد لعدد الطلبات."],["الثقة","كل استجابة معها إيصال SHA-256، وفيه مدقق يعيد تشغيل أي قرار محفوظ ويطابقه بايت ببايت. عندنا نحو 30 أداة تقييم، والبناء يفشل إذا أي رقم مذكور انحرف."],["الواجهة الأمامية","Next.js 16 وReact 19 وTypeScript وTailwind 4، بمسارات عربية وإنجليزية. اختبرناها بـ Vitest وPlaywright وفحوص الوصول axe."]],
  bvs_maal:["الفجوة: منشآت صغيرة بدون تاريخ ائتماني","الممول ما عنده شي يقيّمها عليه","أدوات متفرقة للتدفق والشذوذ والزكاة","الفكرة: معاملاتها هي تاريخها"],
  plm_t:"مخطط تحوّل دورة حياة المنتج لمبردات ASY من زامل",
  plm_w:"خطة لدورة حياة مبردات ASY (لولبية، مبردة بالهواء) من زامل للمكيفات: سجل واحد لكل وحدة مربوط برقمها التسلسلي، من التصميم لين خدمة الميدان. نجرّبه أول على تجربة صغيرة.",
  plm_who:"شركة زامل للمكيفات، لمبردات ASY اللولبية المبردة بالهواء: 35 حجم، من 50 إلى 590 طن.",
  plm_more:"مشروع مقرر IS454، اشتغلنا عليه ثلاثة: فيصل المنصور وحسين القريش وأنا، مع المدرس د. سعيد أبو عليت. سلّمنا تقرير من 23 صفحة وعرض من 12 شريحة.",
  bv_plm:[["الفجوة","مبردات ASY من زامل ما لها مرجع مضبوط للتهيئة وقائمة المواد (BOM) لكل نسخة. وبيانات الميدان توقف عند نظام إدارة المبنى وما ترجع لزامل. وما فيه شي يربط مراجعة التصميم وسجل التصنيع وتاريخ الصيانة بالرقم التسلسلي للوحدة."],["منهو المتأثر","زامل، اللي تصنّع 35 حجم من 50 إلى 590 طن، وما تقدر تتبع الوحدة الواحدة طول عمرها."],["ليش الموجود ما يكفي","عند زامل أنظمة كثيرة: PTC Creo وWindchill+ وOracle Fusion ERP وMES وIncorta وGenesys Cloud CX، وفيه تجربة مفهوم على ThingWorx. الأنظمة موجودة، واللي ناقص هو الخيط اللي يربط بينها."],["الفكرة","نعطي كل مبرّد سجل واحد لدورة حياته مربوط برقمه التسلسلي، يتغذى من التهيئة المعتمدة وبيانات المصنع والتشغيل والبيانات الميدانية الموثّقة. وما يتحول أي شي لنتيجة هندسية إلا بعد ما يشخّصه نموذج ويراجعه فني. ونبدأ بتجربة للقراءة فقط على 10 وحدات في موقعين."]],
  tv_plm:[["الأنظمة اللي رسمناها","PTC Creo وWindchill+، وOracle Fusion Cloud ERP وMES، وIncorta للتحليلات، وGenesys Cloud CX، ووحدة تحكم ASY (BACnet وModbus وGSM)، وتجربة مفهوم على ThingWorx."],["الوضع المستهدف","نستفيد من الأنظمة الموجودة، ونخلي الرقم التسلسلي هو مفتاح الربط بين مراحل دورة الحياة."],["القرار","قيّمنا خمسة مفاهيم بمصفوفة قرار موزونة، وفاز المفهوم C5 بدرجة 3.80 من 5."]],
  bvs_plm:["الفجوة: ما فيه خيط من التصميم للخدمة","بيانات الميدان ما ترجع لزامل","الأنظمة موجودة والرابط ناقص","الفكرة: سجل واحد لكل رقم تسلسلي"],
  afc_t:"نتائج كأس آسيا 2027 مباشرة",
  afc_w:"نتائج مباشرة لكأس آسيا اللي تستضيفها السعودية في يناير 2027 (24 منتخب و51 مباراة). عربي أول ومن اليمين لليسار، بتوقيت مكة، وبأربعة أنماط سعودية من مناطق المملكة، وتنبيهات الأهداف توصلك على جوالك.",
  afc_who:"مشجعو الكرة في السعودية اللي يتابعون كأس آسيا بالعربي.",
  afc_more:"تطبيقات النتائج غالباً إنجليزي أول، وتوقيتها غلط، وشكلها واحد في كل بطولة، ومصادرها فوضى. هنا البيانات صادقة: ما نكتب «تأهل» إلا إذا تأكدنا، وما فيه نتائج مخترعة. فيه جداول المجموعات والقرعة والإحصاءات وتشكيلات اللاعبين على الملعب، وكل زيارة بطابع سعودي مختلف: نجدي أو حجازي أو عسيري أو حساوي.",
  afc_mine:["جبت الفكرة وتدفق النظام والتصميم","قدت البناء: وكيل ذكاء اصطناعي كان يناقش الفكرة ويكتب الكود","نشرته على GitHub Pages"],
  bv_afc:[["الفجوة","كأس آسيا تجي السعودية في يناير 2027 (24 منتخب و51 مباراة). وتطبيقات النتائج غالباً إنجليزي أول، وتعرض توقيت غلط، وشكلها واحد في كل بطولة، ومصادرها فوضى."],["منهو المتأثر","مشجعو الكرة في السعودية اللي يتابعون البطولة بالعربي."],["ليش الموجود ما يكفي","تتعامل مع العربي كأنه ترجمة، ومع كل بطولة كقالب واحد: إنجليزي أول، وتوقيت غلط، وشكل ما يتغير من بطولة لبطولة."],["الفكرة","نبنيه بالعربي أول ومن اليمين لليسار، بتوقيت مكة، وبطابع سعودي من منطقة مختلفة في كل زيارة، مع تنبيهات الأهداف وبيانات صادقة: ما نكتب «تأهل» إلا إذا تأكدنا وما فيه نتائج مخترعة. والمحرك ما يرتبط ببطولة معينة، فالبطولة الجديدة مجلد جديد."]],
  tv_afc:[["الأدوات","JavaScript خالصة بدون مكتبات (وحدات ES) وCSS عادية على GitHub Pages، بدون خطوة بناء. الاختبارات بمشغّل اختبار Node، وGitHub Actions يختبر وبعدها ينشر."],["التنبيهات","تنبيهات الأهداف تشتغل على Cloudflare Worker بـ Web Push (RFC 8291) وVAPID (RFC 8292)، بدون أي مكتبات."],["محرك واحد","حقائق البطولة ملفات JSON في مجلد، فالبطولة الجديدة تصير مجلد جديد. وهذا نفس المحرك اللي يشغّل WC26."]],
  bvs_afc:["الفجوة: تطبيقات النتائج إنجليزي أول","توقيت غلط وشكل واحد لكل بطولة","الفكرة: عربي أول وبتوقيت مكة","بيانات صادقة وطابع سعودي كل زيارة"],
  wc_t:"نتائج كأس العالم 2026 مباشرة",
  wc_w:"نتائج مباشرة لكأس العالم 2026. أعدت بناءه من ملف واحد فيه خمسة آلاف سطر إلى موقع موثّق ومختبَر، وأرشفت البطولة المنتهية عشان يظل الموقع يشتغل حتى بعد ما يتوقف المصدر.",
  wc_who:"مشجعو الكرة اللي يتابعون كأس العالم 2026.",
  wc_more:"النسخة الأولى كانت ملف index.html واحد بخمسة آلاف سطر، كتبته على الهواء، وكان يربط البيانات باسم الفريق، ومصدره كان بيختفي بعد البطولة. بعد إعادة البناء صار 270 سطر و7 ملفات CSS وحوالي 20 وحدة، مع ساعة مباراة خاصة وإحصائية «الشباك النظيفة» اللي ما يوفرها أي مصدر. جرّبته مع خبير كرة، وواحد ما يتابع الكرة، وواحد مو تقني.",
  wc_mine:["جبت الفكرة وتدفق النظام والتصميم","قدت إعادة البناء: وكيل ذكاء اصطناعي كان يناقش الفكرة ويكتب الكود","جرّبته مع ثلاثة أنواع من المستخدمين"],
  bv_wc:[["الفجوة","موقع النتائج المباشرة ما يفيد إلا طول ما مصدره شغّال. نسختي الأولى كانت ملف واحد بخمسة آلاف سطر كتبته على الهواء، يربط البيانات باسم الفريق، وكان مصدره بيختفي بعد البطولة."],["منهو المتأثر","مشجعو الكرة اللي يتابعون كأس العالم 2026، وجرّبته مع خبير كرة وواحد ما يتابع الكرة وواحد مو تقني."],["ليش الموجود ما يكفي","مصادر البيانات ما تعطي كل اللي يبيه المشجع، مثلاً ما فيه مصدر يوفر إحصائية «الشباك النظيفة»."],["الفكرة","أعيد بناءه كموقع موثّق، فيه ساعة مباراة خاصة فيه، وأؤرشف البطولة اللي انتهت عشان يظل الموقع شغّال، وأخلي المحرك قابل لإعادة الاستخدام. ومن هذا المحرك طلع AFC2027."]],
  tv_wc:[["الأدوات","نفس AFC2027: JavaScript خالصة بدون مكتبات (وحدات ES) وCSS عادية وGitHub Pages، بدون خطوة بناء، ومشغّل اختبار Node."],["البيانات","Cloudflare Workers اثنان يشتغلون وسيط بمفتاح API. جدول الأدوار الإقصائية نحسبه ونختبره مقابل دور الـ32 اللي نشره FIFA. وفيه ساعة مباراة خاصة وإحصائية الشباك النظيفة اللي ما يوفرها أي مصدر."]],
  bvs_wc:["الفجوة: موقع يموت مع مصدره","النسخة 1: خمسة آلاف سطر في ملف","ما فيه مصدر يوفر الشباك النظيفة","الفكرة: أرشفة البطولة ومحرك يعاد استخدامه"],
  cem_t:"منصة إدارة فعاليات الجامعة",
  cem_w:"سجل واحد لفعالية الجامعة، من لحظة الإعلان عنها إلى آراء الحاضرين بعد ما تخلص: منهو سجّل، ومنهو حضر فعلاً، ووش رأيهم فيها.",
  cem_who:"الموظفين والطلاب اللي ينظمون فعاليات في الجامعة، والطلاب اللي يحضرونها.",
  cem_more:"مشروع مادة جامعية، من أغسطس 2025 إلى يونيو 2026. صمّمناه ووثّقناه ونشرناه كفريق، كل واحد مسؤول عن ميزة. أنا صمّمت نموذج البيانات مع الفريق وكتبت الواجهة البرمجية والصفحات الخاصة بميزتي.",
  cem_mine:["صمّمت نموذج البيانات مع الفريق","كتبت ميزة كاملة من البداية للنهاية: جداول وواجهة برمجية وصفحات","وثّقت الاستعلامات ونشرت التطبيق"],
  bv_cem:[["الفجوة","الجامعة تسوي فعاليات في الأندية والكليات والأقسام، وكل وحدة تتنظم لحالها: نموذج تسجيل هنا، وقروب هناك، وكشف حضور ورقي يوم الفعالية. ما فيه شي يربطهم، فما أحد يقدر يقول منهو سجّل، ومنهو حضر، ووش كان رأيهم."],["منهو المتأثر","المنظّم، اللي يلاحق الحضور بيده وما يبقى عنده سجل بعد ما ينتهي الفصل، والطالب، اللي يسجّل في مكان ويسجّل حضوره في مكان ثاني."],["ليش الموجود ما يكفي","أدوات الفعاليات الجاهزة مبنية للفعاليات المدفوعة اللي فيها بائع ومشتري. في الجامعة نفس الشخص طالب في فعالية ومنظّم في الثانية، والناس أصلاً مسجلين في أنظمة الجامعة، والسجل لازم يعيش أطول من الفصل الدراسي."],["الفكرة","نتعامل مع الفعالية كسجل واحد بدل ثلاث قوائم متفرقة: التسجيل والحضور والتقييم كلها معلّقة على نفس الفعالية ونفس الشخص. وبكذا الأسئلة اللي تستاهل تنسأل تجاوب نفسها، والسجل يبقى بعد الفصل."]],
  tv_cem:[["الأدوات","Node مع Express 5، وقاعدة بيانات Supabase PostgreSQL، وصفحات HTML وCSS وJavaScript عادية تُقدَّم كملفات ثابتة. بدون خطوة بناء."],["نموذج البيانات","ثمانية جداول: User وتحته student وfaculty وadmin، وبعدها Event وregistration وattendance وfeedback. خلّينا الأدوار جداول مستقلة بدل عمود واحد، عشان كل دور يحمل حقوله هو بس."],["الواجهة البرمجية","خمسة راوترات، واحد لكل ميزة، وعشرة استعلامات لكل واحد: خمسة قراءة وكتابة عادية، وخمسة تجاوب على سؤال حقيقي — نسبة الحضور لكل فعالية، ومنهو سجّل وما حضر، وأكثر الفعاليات حضوراً، ومتوسط التقييم، والفعاليات اللي قربت تمتلئ."],["القرارات","ذاكرة العلاقات في قاعدة البيانات ما كانت مهيأة، فسوّينا الربط في الواجهة البرمجية: نجيب الطرفين وندمجهم بالمعرّف. وتسجيل الحضور يرفض سجل ثاني لنفس التسجيل، والإضافة تحسب رقم الفعالية الجديد بنفسها بدل ما تعتمد على قاعدة البيانات."]],
  bvs_cem:["الفجوة: كل فعالية تتنظم لحالها","ما فيه سجل لمنهو حضر فعلاً","الفكرة: سجل واحد بدل ثلاث قوائم","التسجيل والحضور والتقييم مربوطين"],
  tab_brief:"عن المشروع",tab_views:"الأعمال والتقنية",tab_biz:"منظور الأعمال",tab_tech:"المنظور التقني",tab_mine:"وش سويت",tab_lens:"جرّب العدسات",tab_video:"شاهد",nextbtn:"التالي",
  what:"وش هو",who:"لمن هو",more:"تفاصيل أكثر",soon:"الفيديو قريباً",
  lens_a:"عدسة الشذوذ",lens_f:"عدسة التنبؤ",lens_ca:"شهران طلعوا عن النمط المعتاد.",lens_cf:"توقعات الأشهر الستة الجاية، وكل ما بعدنا اتسع النطاق.",sample:"بيانات تجريبية للتوضيح، مو أرقام عملاء حقيقيين.",unusual:"غير معتاد",forecast:"توقّع",
  certh:"الشهادات",certsub:"دورات ومسارات أنهيتها. اضغط على الشهادة عشان تشوفها.",certverify:"تحقق",certfull:"حجم كامل",certall:"الكل",certpg:"الصفحة",certview:"عرض الشهادة",certclose:"إغلاق",certprev:"السابقة",certnext:"التالية",certadd:"أضف شهادة",contacth:"تواصل معي",availline:"متاح للتدريب التعاوني: [التواريخ]",c_email:"البريد الإلكتروني",c_phone:"الهاتف",c_wa:"واتساب",c_gh:"GitHub",c_li:"LinkedIn",c_cv:"السيرة الذاتية",c_cvv:"حمّل سيرتي الذاتية",unset:"لم تُضف بعد",dark:"داكن",light:"فاتح",other:"English"}
};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
let lang="en";const t=k=>T[lang][k];

/* ---------- hero: the name is the page's opening image. The portrait sits inside the lockup,
   the way a photograph is set into a masthead; drop a picture at media/me.jpg and it appears. ---------- */
const PHOTO="media/me.jpg";
function renderAsk(){
  const h=$("#ask");
  /* Arabic letters join up, so splitting them into one span each would break the words:
     the Arabic name rises as a whole, the Latin one letter by letter. */
  const letters=lang==="ar"
    ? w=>`<span class="l whole" style="--i:0">${w}</span>`
    : w=>{let i=0;return [...w].map(c=>`<span class="l" style="--i:${i++}">${c}</span>`).join("")};
  h.className="name";
  h.setAttribute("aria-label",t("fname")+" "+t("lname"));
  h.innerHTML=`<span class="n1" aria-hidden="true">${letters(t("fname"))}</span><span class="n2" aria-hidden="true">${letters(t("lname"))}</span>`;
}

/* ---------- the opening, drawn in characters ----------
   The portrait is a grid of monospace glyphs: each cell takes the brightness of the picture under it
   and picks a character from a ramp, dark to light. Drop a photograph at media/me.jpg and it is read
   from that; until one is there the same renderer draws a stand-in bust, so the page never looks broken.
   Inspired by the ASCII work of instagram.com/ansenjeo; none of its code or images are used. */
const RAMP=" .'`^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";
const ASCII_W=74,ASCII_H=42;
function asciiFromLuma(get){
  const rows=[];
  for(let y=0;y<ASCII_H;y++){
    let row="";
    for(let x=0;x<ASCII_W;x++){
      const v=Math.max(0,Math.min(1,get(x/(ASCII_W-1),y/(ASCII_H-1),x,y)));
      row+=RAMP[Math.min(RAMP.length-1,Math.round(v*(RAMP.length-1)))];
    }
    rows.push(row);
  }
  return rows.join("\n");
}
/* the stand-in: a head and shoulders built from two shapes, with a little grain so it reads as a render */
function asciiBust(){
  return asciiFromLuma((u,v,x,y)=>{
    const grain=(rnd(x*31+y*17)-.5)*.14;
    const hx=(u-.5)/.23,hy=(v-.34)/.3,head=1-Math.hypot(hx,hy);
    const sy=(v-.78)/.3,sx=(u-.5)/(.46+sy*.12),sh=v>.66?1-Math.hypot(sx*.8,sy*.5):-1;
    const body=Math.max(head,sh);
    /* off the figure the grid goes almost empty, so the shape reads instead of a field of noise */
    if(body<0)return Math.max(0,.012+grain*.12);
    const light=.3+.66*Math.max(0,1-Math.hypot((u-.38)/.5,(v-.24)/.5));
    const edge=Math.min(1,body*7);                     /* a soft rim rather than a hard cut */
    return Math.max(0,(.24+body*light)*edge+grain*edge);
  });
}
/* the real thing: the photograph, read cell by cell */
function asciiFromImage(img){
  const c=document.createElement("canvas");c.width=ASCII_W;c.height=ASCII_H;
  const g=c.getContext("2d",{willReadFrequently:true});
  const s=Math.max(ASCII_W/img.naturalWidth,ASCII_H/img.naturalHeight);
  const w=img.naturalWidth*s,hgt=img.naturalHeight*s;
  g.drawImage(img,(ASCII_W-w)/2,(ASCII_H-hgt)/2*.6,w,hgt);
  const d=g.getImageData(0,0,ASCII_W,ASCII_H).data;
  let lo=1,hi=0;const L=[];
  for(let i=0;i<ASCII_W*ASCII_H;i++){
    const l=(d[i*4]*.299+d[i*4+1]*.587+d[i*4+2]*.114)/255;L.push(l);
    if(l<lo)lo=l;if(l>hi)hi=l;
  }
  const span=Math.max(.001,hi-lo);
  return asciiFromLuma((u,v,x,y)=>(L[y*ASCII_W+x]-lo)/span);
}
function paintAscii(text){
  const pre=$("#ascii");if(!pre)return;
  pre.textContent=text;
  pre.classList.add("lit");
}
function renderAscii(){
  const pre=$("#ascii");if(!pre)return;
  paintAscii(asciiBust());
  const img=new Image();
  img.decoding="async";
  img.onload=()=>{if(img.naturalWidth)paintAscii(asciiFromImage(img))};
  img.onerror=()=>{};
  img.src=PHOTO;
}
/* the strip along the foot of the opening, in the same monospace as the picture */
function renderTerm(){
  const l=$("#terml"),r=$("#termr");if(!l||!r)return;
  l.textContent=t("termleft");
  r.textContent=t("termright");
}
function renderMag(){
  const box=$("#mag"),L=T[lang];
  const magnet=(m,i)=>`<li><button class="magnet ${m.white?"w":""}" type="button" style="--c:var(--${m.color});--r:${[-3,2.5,-1.5,3.5,-2.5,1.5][i%6]}deg" data-k="${m.k}">${L["tr_"+m.k]}</button></li>`;
  const slot=()=>'<li><span class="magslot" aria-hidden="true">+</span></li>';
  const interests=INTERESTS.length?INTERESTS.map(magnet).join(""):(SHOW_UNSET?slot()+slot()+slot():"");
  box.innerHTML=`<div class="magrow"><span class="magk">${t("magp")}</span><ul>${TRAITS.map(magnet).join("")}</ul></div>
    ${interests?`<div class="magrow"><span class="magk">${t("magi")}</span><ul>${interests}</ul></div>`:""}
    <p class="magbubble" id="magbubble" role="status" aria-live="polite" hidden></p>`;
  const bubble=$("#magbubble");
  $$("#mag .magnet").forEach(el=>{
    let x=0,y=0,sx=0,sy=0,id=null,moved=0,bx=0,by=0,lim=null;
    el.addEventListener("pointerdown",e=>{id=e.pointerId;sx=e.clientX;sy=e.clientY;moved=0;bx=x;by=y;el.setPointerCapture(id);el.classList.add("held");
      const r=box.getBoundingClientRect(),m=el.getBoundingClientRect();lim={minX:r.left-(m.left-x),maxX:r.right-(m.right-x),minY:r.top-(m.top-y),maxY:r.bottom-(m.bottom-y)}});
    el.addEventListener("pointermove",e=>{if(id===null)return;const dx=e.clientX-sx,dy=e.clientY-sy;moved=Math.max(moved,Math.hypot(dx,dy));
      x=Math.max(lim.minX,Math.min(lim.maxX,bx+dx));y=Math.max(lim.minY,Math.min(lim.maxY,by+dy));
      el.style.setProperty("--x",x+"px");el.style.setProperty("--y",y+"px")});
    const end=()=>{if(id===null)return;id=null;el.classList.remove("held");
      if(moved<6){const d=L["trd_"+el.dataset.k];
        if(d){bubble.textContent=d;bubble.hidden=false;const m=el.getBoundingClientRect(),b=box.getBoundingClientRect();bubble.style.setProperty("--bx",(m.left+m.width/2-b.left)+"px")}
        else{bubble.hidden=true;el.classList.remove("wiggle");void el.offsetWidth;el.classList.add("wiggle")}}
      else bubble.hidden=true};
    el.addEventListener("pointerup",end);el.addEventListener("pointercancel",end);
  });
}
function renderWho(){
  $("#who").innerHTML=`<p class="status">${t("status")} <small>· ${t("statuss")}</small></p>
    <p class="club">${t("club")}</p>`;
}
/* hero: the three roles the co-op line names, and how much there is to look at */
const ROLES=[["violet","f1","w"],["mango","f2",""],["mint","f3",""]];
function renderRoles(){
  $("#roles").innerHTML=`<span class="ilabel">${t("ilabel")}</span><ul>${ROLES.map(x=>`<li class="tag ${x[2]}" style="--c:var(--${x[0]})">${t(x[1])}</li>`).join("")}</ul>`;
}
function renderCounts(){
  const one=(n,k,go)=>`<button type="button" class="count" data-go="${go}"><b>${n}</b><span>${t(k)}</span></button>`;
  $("#counts").innerHTML=one(PROJECTS.length,"n_projects","projects")+one(CERTS.length,"n_certs","certs")
    +`<a class="count cv" href="${CONTACT.cv}" download><b>${t("cvh")}</b><span>${t("cvdl")}</span></a>`;
}
/* the statement page: the one line about the work, then where I study and the magnets */
function renderIntro(){$("#intro-h").textContent=t("about")}
/* what I build with: a dense field of tool names, set at many sizes and slight angles and faded out at the
   edges, with the heading reading straight through the middle of it. The list under it is the usable copy:
   every tool, tinted with the project it came from, and clicking one opens that project. */
function toolList(){
  const seen=new Map();
  PROJECTS.forEach(p=>p.stack.forEach(s=>{const k=s.trim();if(!seen.has(k))seen.set(k,[]);seen.get(k).push(p)}));
  CVDOC.skills.filter(s=>/^(SQL|Java|JavaScript|Python|Git and GitHub|UML Modeling)$/.test(s))
    .forEach(s=>{if(!seen.has(s))seen.set(s,[])});
  return [...seen.entries()];
}
/* every tool that has a mark gets it; the rest stand as their own name, set in the mono face.
   The marks are Simple Icons (CC0), stored in media/logos and drawn in the page's own ink. */
const LOGO={"Python":"python","pandas":"pandas","scikit-learn":"scikitlearn","DuckDB":"duckdb","FastAPI":"fastapi",
 "Next.js":"nextdotjs","React":"react","TypeScript":"typescript","Tailwind CSS":"tailwindcss",
 "JavaScript (ES modules)":"javascript","JavaScript":"javascript","CSS":"css3","HTML":"html5",
 "GitHub Pages":"githubpages","GitHub Actions":"githubactions","Node test runner":"nodedotjs","Node.js":"nodedotjs",
 "Cloudflare Workers":"cloudflare","Express 5":"express","Supabase (PostgreSQL)":"supabase","SQL":"postgresql",
 "Git and GitHub":"git","Java":"openjdk"};
function renderCloud(){
  const box=$("#cloud");if(!box)return;
  const items=toolList();
  /* a wall, not a list: the set is laid down several times at different sizes so it fills the page.
     The marks carry the name in their label and tooltip; only the few things with no mark are set as words. */
  const wall=[];
  for(let pass=0;pass<4;pass++)items.forEach((it,i)=>wall.push([it,i+pass*items.length,pass]));
  box.innerHTML=wall.map(([[name,ps],k,pass])=>{
    const p=ps[0],c=p?`--c:var(--${p.color})`:"--c:var(--n400)";
    const mark=LOGO[name];
    const sz=(.55+rnd(k*13+7)*1.35).toFixed(2),rot=((rnd(k*9+2)-.5)*8).toFixed(1);
    const op=(.3+rnd(k*5+11)*.55).toFixed(2);
    const face=mark
      ? `<img src="media/logos/${mark}.svg" alt="" loading="lazy" decoding="async">`
      : `<span class="tn only">${name}</span>`;
    const dup=pass>0?' tabindex="-1" aria-hidden="true"':"";
    return `<li style="${c};--sz:${sz};--rot:${rot}deg;--op:${op}">`
      +`<button type="button" class="tl${mark?"":" word"}"${dup}${p?` data-deep="${p.id}" title="${name}" aria-label="${name}"`:` disabled title="${name}"`}>${face}</button></li>`;
  }).join("");
  box.onclick=e=>{const b=e.target.closest("[data-deep]");if(b)openDeep(b.dataset.deep)};
}
/* certificates page: the degree leads, the certificates follow. DX under the degree opens the card
   that says what the track is and why it is the one I picked. */
function renderEdu(){
  const b=$("#edu");if(!b)return;
  b.innerHTML=`<div class="edul">
      <span class="eduk">${t("degh")}</span>
      <h2 id="certs-h">${t("edudeg")}</h2>
      <p class="edudx"><button type="button" class="dxchip" id="dxopen" aria-haspopup="dialog"><span class="dxab">${t("dxab")}</span><span class="dxcap">${t("dxopen")}</span></button><span class="eduw">${t("eduwhere")} · ${t("edudates")}</span></p>
    </div>
    <p class="edun"><b>${CERTS.length}</b><span>${t("n_certs")}</span></p>`;
  $("#dxopen").onclick=openDX;
}
/* the DX card */
const dxdlg=$("#dxview");
function renderDX(){
  const c=$("#dxcard");if(!c)return;
  const mine=PROJECTS.filter(p=>p.id==="plm"||p.id==="cem");
  c.innerHTML=`<p class="dxk">${t("dxab")}</p>
    <h3 id="dx-h">${t("dxh")}</h3>
    <p>${t("dx1")}</p>
    <h4>${t("dx2")}</h4>
    <p>${t("dx3")}</p>
    <h4>${t("dx4")}</h4>
    <p class="dxsub">${t("dx5")}</p>
    <ul class="dxlinks">${mine.map(p=>`<li><button type="button" data-deep="${p.id}" style="--c:var(--${p.color})"><b>${t(p.id+"_t")}</b><span>${ptag(p)}</span></button></li>`).join("")}</ul>`;
  c.querySelectorAll("[data-deep]").forEach(b=>b.onclick=()=>{closeDX();openDeep(b.dataset.deep)});
}
function openDX(){renderDX();dxdlg.showModal()}
function closeDX(){if(dxdlg.open)dxdlg.close()}
$("#dxclose").onclick=closeDX;
dxdlg.addEventListener("click",e=>{if(e.target===dxdlg)closeDX()});

/* ---------- contact cards ---------- */
const ICON={
 email:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
 phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
 whatsapp:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
 github:'<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
 linkedin:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
 cv:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>'
};
const SEAL='<svg width="44" height="44" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="20" r="12"/><path d="M17 30l-3 13 10-5 10 5-3-13"/><path d="M19 20l4 4 7-8"/></svg>';
/* Few certificates (4 or fewer): big cards in a row. More than that: compact tiles in a grid, filter chips by issuer when there is more than one,
   and pages of 8 when there are more than 8. The viewer steps through whatever the filter currently shows. */
/* The whole Certificates page is a gallery wall. Frames hang the way they do in a real gallery: every row is centred on an eye-level line,
   frames come in a few slightly different sizes with an even gap between them, each hangs from its own nail on a wire, and they are never quite level.
   The frames shrink as there are more of them, so 10, 20 or more stay on one wall. Subjects (GENRES) order the wall. */
let certFilter="all",certNav=[],certOpen=null;
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function setCertOpen(i){certOpen=i}            /* the viewer's arrows call this; the wall has nothing to open */
function certGroups(){
  const known=GENRES.map(g=>g.k),groups=GENRES.map(g=>({g,items:[]}));
  let other=null;
  CERTS.forEach((c,i)=>{const k=known.includes(c.genre)?c.genre:null;
    if(k)groups[known.indexOf(k)].items.push({c,i});
    else{if(!other)other={g:{k:"other",color:"lime",en:"Other",ar:"أخرى"},items:[]};other.items.push({c,i})}});
  const list=groups.filter(x=>x.items.length);if(other)list.push(other);
  list.forEach(x=>x.items.forEach(o=>o.g=x.g));          /* each frame knows its field: its plaque colour comes from the field */
  return list;
}
const FIELD_FRAME={ai:"ink",cloud:"graphite",front:"ink",back:"graphite",systems:"white",biz:"white",ethics:"white"};
const FRAMES=["ink","white","graphite","white","ink"];
const SIZES=[1,.88,1.1,.94,1.04,.9];
function frameHTML(o,idx,fw){
  const {c,i}=o,x=c[lang]||c.en,col=(o.g&&o.g.color)||c.color||"violet",style=(o.g&&FIELD_FRAME[o.g.k])||"ink",mat=Math.max(5,Math.round(fw*.06));
  const rot=((rnd(i*3+1)-.5)*.5).toFixed(2),nail=20;
  const inner=c.img
    ?`<img src="${c.img}" alt="" loading="lazy" decoding="async">`
    :`<span class="paper"><span class="pseal">${SEAL}</span><b>${x.t}</b><span class="by">${x.by}</span></span>`;
  const body=`<span class="mat" style="--mat:${mat}px">${inner}</span><span class="glass" aria-hidden="true"></span>`;
  const btn=c.img
    ?`<button class="frame ${style}" type="button" data-i="${i}" aria-label="${t("certview")}: ${x.t}">${body}</button>`
    :c.href?`<a class="frame ${style}" href="${c.href}" target="_blank" rel="noopener" aria-label="${t("certverify")}: ${x.t}">${body}</a>`
    :`<div class="frame ${style}">${body}</div>`;
  return `<figure class="fr" style="--k:${idx};--sw:${(5.5+rnd(i*9+4)*4).toFixed(1)}s;--fw:${fw}px;--rot:${rot}deg;--nail:${nail}px;--c:var(--${col})">
    <span class="lamp" aria-hidden="true"></span>
    <svg class="wire" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M12 40L50 3L88 40" fill="none" stroke="currentColor" stroke-width="1.1" vector-effect="non-scaling-stroke"/></svg><i class="nailhead" aria-hidden="true"></i>
    ${btn}<figcaption class="plaque"><b>${x.t}</b><span>${x.by}${(x.date||c.date)?" · "+(x.date||c.date):""}</span></figcaption></figure>`;
}
/* rows of near-equal length; the biggest frames that let every certificate fit on the wall */
function wallLayout(n,W,H){
  const gap=Math.max(12,Math.min(26,W/55)),rowGap=16,plate=62,avg=.98,tall=1.1;
  let best=null;
  for(let rows=1;rows<=8;rows++){
    const per=Math.ceil(n/rows),byW=Math.floor((W-(per-1)*gap)/(per*avg));
    const byH=Math.floor(((H-(rows-1)*rowGap)/rows-plate)*1.42*.93/tall);
    const fw=Math.min(300,byW,byH);
    if(fw>=64&&(!best||fw>best.fw))best={rows,fw,gap,rowGap};
  }
  if(!best){const rows=Math.min(8,Math.ceil(n/12));best={rows,fw:Math.max(64,Math.floor((W-11*gap)/12)),gap,rowGap}}
  return best;
}
function renderCerts(){
  const rail=$("#certrail"),bar=$("#certbar");$("#certpager").innerHTML="";
  rail.classList.remove("library","shelves","compact","fan");rail.classList.add("wall");
  if(!CERTS.length){
    rail.hidden=!SHOW_UNSET;bar.hidden=true;certNav=[];
    rail.innerHTML=`<div class="rows"><div class="row">${[0,1,2].map(()=>`<figure class="fr ghostfr" style="--fw:230px;--nail:18px"><svg class="wire" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M12 40L50 3L88 40" fill="none" stroke="currentColor" stroke-width="1.1" vector-effect="non-scaling-stroke"/></svg><i class="nailhead"></i><div class="frame ghost"><span class="mat" style="--mat:12px"><span class="paper"></span></span></div><figcaption class="plaque"><b>${t("certadd")}</b></figcaption></figure>`).join("")}</div></div>`;return;
  }
  rail.hidden=false;
  const groups=certGroups();
  const items=groups.flatMap(x=>x.items);
  certNav=items.map(o=>o.i);
  if(PH()){renderCertsPhone(rail,bar,groups);return}
  rail.style.minHeight="";
  const phone=innerWidth<700,W=(rail.clientWidth||Math.min(innerWidth-40,1240))-(phone?24:60),H=(rail.clientHeight||Math.min(460,innerHeight*.5))-10;
  /* every shelf is the same size and holds 4 frames (2 on a phone); a field with more than that gets another shelf directly under the full one.
     Fields sit side by side in columns; we pick the number of columns that lets the frames be as big as possible while the whole wall still fits. */
  const per=phone?2:4,gap=phone?10:Math.max(10,Math.min(20,W/70)),cg=phone?0:gap*2.4,fg=22,plate=46,shelfStep=46,signH=30;
  const fields=groups.map(x=>({g:x.g,total:x.items.length,shelves:Array.from({length:Math.ceil(x.items.length/per)},(_,j)=>x.items.slice(j*per,(j+1)*per))}));
  const assign=cols=>{const cs=Array.from({length:cols},()=>({f:[],w:0}));
    fields.forEach(f=>{const w=f.shelves.length+.45;cs.sort((p,q)=>p.w-q.w);cs[0].f.push(f);cs[0].w+=w});
    cs.sort((p,q)=>(p.f[0]?fields.indexOf(p.f[0]):99)-(q.f[0]?fields.indexOf(q.f[0]):99));return cs.filter(x=>x.f.length)};
  const colH=(col,fw)=>col.f.reduce((h,f)=>h+signH+8+f.shelves.length*(fw*.78+plate+shelfStep),0)+(col.f.length-1)*fg;
  let best=null;
  for(let cols=1;cols<=(phone?1:5);cols++){
    const cs=assign(cols),n=cs.length,maxFw=Math.floor(((W-(n-1)*cg)/n-12-(per-1)*gap)/per);
    for(let fw=Math.min(phone?200:300,maxFw);fw>=(phone?56:64);fw-=2){
      if(phone||Math.max(...cs.map(col=>colH(col,fw)))<=H){if(!best||fw>best.fw)best={fw,cs};break}
    }
  }
  if(!best){const cs=assign(3),n=cs.length;best={fw:Math.max(64,Math.min(104,Math.floor(((W-(n-1)*cg)/n-12-(per-1)*gap)/per))),cs};
    /* too little height for these shelves: let the page grow and scroll, instead of scrolling inside the wall */
    rail.style.minHeight=Math.ceil(Math.max(...cs.map(col=>colH(col,best.fw)))+36)+"px"}
  const L=best,shelfW=per*L.fw+(per-1)*gap+12,visual=[];let k=0;
  const html=`<div class="row" style="--gap:${cg}px">${L.cs.map(col=>`<div class="col" style="--fg:${fg}px">${col.f.map(f=>{
    const nm=f.g[lang]||f.g.en;
    return `<section class="grp" style="--gc:var(--${f.g.color});--gap:${gap}px" aria-label="${nm}"><h3 class="sign"><i aria-hidden="true"></i>${nm}<em>${f.total}</em></h3><div class="shelves">${f.shelves.map(sh=>`<div class="grow" style="width:${shelfW}px">${sh.map(o=>{visual.push(o.i);return frameHTML(o,k++,L.fw)}).join("")}</div>`).join("")}</div></section>`}).join("")}</div>`).join("")}</div>`;
  certNav=visual;
  const rowGap=0;
  rail.style.setProperty("--rg",rowGap+"px");
  rail.innerHTML=`<div class="rows">${html}</div>`;
  $$("#certrail .frame[data-i]").forEach(b=>b.onclick=()=>openCert(+b.dataset.i,b));
  bar.hidden=true;bar.innerHTML="";
}
/* phone only: tapping anywhere on a certificate row opens it, not just the small picture */
$("#certrail").addEventListener("click",e=>{if(!PH())return;const fr=e.target.closest(".fr");if(!fr||e.target.closest(".frame"))return;const b=fr.querySelector("button.frame[data-i],a.frame");if(b)b.click()});
/* phone: the certificates become a few screen-sized panels; small fields share a panel and a big field is split, so nothing scrolls inside a panel */
function renderCertsPhone(rail,bar,groups){
  const avail=Math.max(280,innerHeight-56-64-16)-52,rowH=92,headH=44,gapH=14;
  const leadH=innerHeight<780?72:86;   /* the first panel also carries the title and where I study */
  const panels=[];let cur={h:leadH,parts:[]};
  const push=()=>{if(cur.parts.length)panels.push(cur);cur={h:0,parts:[]}};
  groups.forEach(g=>{
    let items=g.items.slice(),first=true;
    while(items.length){
      const room=avail-cur.h,need=headH+items.length*rowH;
      if(need<=room){cur.parts.push({g,items:items.slice(),first,total:g.items.length});cur.h+=need+gapH;items=[]}
      else if(cur.parts.length&&need<=avail){push()}
      else{let cap=Math.floor((room-headH)/rowH);
        if(cap<1&&cur.parts.length){push();continue}
        cap=Math.max(1,cap);
        cur.parts.push({g,items:items.splice(0,cap),first,total:g.items.length});first=false;push()}
    }
  });
  push();
  const visual=[];let k=0;
  const lead=`<div class="certlead"><h3>${t("certh")}</h3><p>${t("edudeg")} · ${t("eduwhere")} · ${t("edudates")}</p></div>`;
  rail.innerHTML=panels.map((p,n)=>`<section class="cpanel" data-ptop="${t("nav_certs")} · ${n+1}/${panels.length}">${n?"":lead}${p.parts.map(pt=>{
    const nm=pt.g.g[lang]||pt.g.g.en;
    return `<div class="grp" style="--gc:var(--${pt.g.g.color})"><h3 class="sign"><i aria-hidden="true"></i>${nm}<em>${pt.total}</em></h3><div class="shelves"><div class="grow">${pt.items.map(o=>{visual.push(o.i);return frameHTML(o,k++,92)}).join("")}</div></div></div>`}).join("")}</section>`).join("");
  certNav=visual;
  $$("#certrail .frame[data-i]").forEach(b=>b.onclick=()=>openCert(+b.dataset.i,b));
  bar.hidden=true;bar.innerHTML="";
}
let certResizeT=0;
addEventListener("resize",()=>{clearTimeout(certResizeT);certResizeT=setTimeout(()=>{if(CERTS.length)renderCerts()},150)});
const EXPAND='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>';

/* ---------- the certificate viewer: the card opens into the full certificate ---------- */
const dlg=$("#certview"),cvimg=$("#cvimg"),cvfig=$("#cvfig");let cvi=0,cvFrom=null,cvBusy=false;
const viewable=()=>certNav.filter(i=>CERTS[i].img);
function fillCert(i){
  const c=CERTS[i],x=c[lang]||c.en;cvi=i;
  cvimg.src=c.img;cvimg.alt=`${x.t}, ${x.by}`;
  $("#cvcap").innerHTML=`<b>${x.t}</b><span>${x.by}${(x.date||c.date)?", "+(x.date||c.date):""}</span>${c.img?`<a href="${c.img}" target="_blank" rel="noopener">${t("certfull")}</a>`:""}${c.href?`<a href="${c.href}" target="_blank" rel="noopener">${t("certverify")}</a>`:""}`;
  const many=viewable().length>1;$("#cvprev").hidden=$("#cvnext").hidden=!many;
  $("#cvclose").setAttribute("aria-label",t("certclose"));$("#cvprev").setAttribute("aria-label",t("certprev"));$("#cvnext").setAttribute("aria-label",t("certnext"));
}
function openCert(i,from){
  cvFrom=from;fillCert(i);dlg.showModal();
  if(reduce){return}
  const first=from.getBoundingClientRect();
  cvimg.decode().catch(()=>{}).then(()=>{
    const last=cvimg.getBoundingClientRect();if(!last.width)return;
    const dx=first.left+first.width/2-(last.left+last.width/2),dy=first.top+first.height/2-(last.top+last.height/2),k=first.width/last.width;
    cvfig.animate([{transform:`translate(${dx}px,${dy}px) scale(${k})`,opacity:.4},{transform:"none",opacity:1}],{duration:420,easing:"cubic-bezier(0.23,1,0.32,1)"});
    dlg.animate([{backgroundColor:"rgba(8,8,12,0)"},{backgroundColor:"rgba(8,8,12,.88)"}],{duration:260,easing:"ease-out"});
  });
}
function closeCert(){
  if(cvBusy||!dlg.open)return;
  if(reduce){dlg.close();return}
  cvBusy=true;
  const target=cvFrom&&document.body.contains(cvFrom)?cvFrom.getBoundingClientRect():null,last=cvimg.getBoundingClientRect();
  const out=target&&target.top<innerHeight&&target.bottom>0?[{transform:"none",opacity:1},{transform:`translate(${target.left+target.width/2-(last.left+last.width/2)}px,${target.top+target.height/2-(last.top+last.height/2)}px) scale(${target.width/last.width})`,opacity:0}]:[{opacity:1,transform:"none"},{opacity:0,transform:"scale(.96)"}];
  cvfig.animate(out,{duration:240,easing:"cubic-bezier(0.23,1,0.32,1)",fill:"forwards"});
  dlg.animate([{backgroundColor:"rgba(8,8,12,.88)"},{backgroundColor:"rgba(8,8,12,0)"}],{duration:240,easing:"ease-out",fill:"forwards"}).finished.then(()=>{dlg.close();cvBusy=false;cvfig.getAnimations().forEach(a=>a.cancel());dlg.getAnimations().forEach(a=>a.cancel())});
}
function stepCert(d){
  const v=viewable(),n=v.length;if(n<2)return;const j=v[(v.indexOf(cvi)+d+n)%n];
  cvFrom=$("#certrail .frame[data-i=\""+j+"\"]");fillCert(j);
  if(!reduce)cvfig.animate([{opacity:0,transform:`translateX(${d*24}px)`},{opacity:1,transform:"none"}],{duration:260,easing:"cubic-bezier(0.23,1,0.32,1)"});
}
$("#cvclose").onclick=closeCert;
$("#cvprev").onclick=()=>stepCert(root.dir==="rtl"?1:-1);$("#cvnext").onclick=()=>stepCert(root.dir==="rtl"?-1:1);
dlg.addEventListener("click",e=>{if(e.target===dlg)closeCert()});
{let sx=0,sy=0;dlg.addEventListener("touchstart",e=>{if(e.touches.length===1){sx=e.touches[0].clientX;sy=e.touches[0].clientY}},{passive:true});
 dlg.addEventListener("touchend",e=>{const t0=e.changedTouches[0],dx=t0.clientX-sx,dy=t0.clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)stepCert(dx<0?1:-1)},{passive:true})}
dlg.addEventListener("cancel",e=>{e.preventDefault();closeCert()});
dlg.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")stepCert(root.dir==="rtl"?1:-1);else if(e.key==="ArrowRight")stepCert(root.dir==="rtl"?-1:1)});
function renderContacts(){
  const C=CONTACT;
  const items=[
    {k:"email",   c:"violet",label:"c_email",val:C.email,href:C.email&&("mailto:"+C.email)},
    {k:"whatsapp",c:"mint",  label:"c_wa",   val:C.whatsapp&&("+"+C.whatsapp.replace(/\D/g,"")),href:C.whatsapp&&("https://wa.me/"+C.whatsapp.replace(/\D/g,""))},
    {k:"phone",   c:"mango", label:"c_phone",val:C.phone,href:C.phone&&("tel:"+C.phone.replace(/\s/g,""))},
    {k:"github",  c:"sky",   label:"c_gh",   val:C.github&&C.github.replace(/^https?:\/\//,""),href:C.github,ext:1},
    {k:"linkedin",c:"coral", label:"c_li",   val:C.linkedin&&C.linkedin.replace(/^https?:\/\/(www\.)?/,""),href:C.linkedin,ext:1},
    {k:"cv",      c:"lime",  label:"c_cv",   val:C.cv&&t("c_cvv"),href:C.cv,dl:1}
  ].filter(i=>i.href);   /* only what is filled in shows on the contact page */
  const arrow='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';
  $("#contacts").innerHTML=items.map((i,n)=>{
    const inner=`<span class="cl">${t(i.label)}</span><span class="cv">${i.k==="cv"?i.val:`<bdi dir="ltr">${i.val}</bdi>`}</span><span class="ca">${arrow}</span>`;
    const st="--c:var(--"+i.c+");--i:"+(n+1);
    return i.href
      ?`<li class="rv" style="--i:${n+1}"><a class="crow" style="${st}" href="${i.href}" ${i.ext?'target="_blank" rel="noopener"':""} ${i.dl?"download":""}>${inner}</a></li>`
      :`<li class="rv" style="--i:${n+1}"><div class="crow unset" style="${st}" aria-disabled="true">${inner}</div></li>`;
  }).join("");
}


/* ---------- the CV, on the contact page: the wording is the CV's own; a project opens its page and a certificate opens in the viewer ---------- */
const CVDOC={name:"Abdulelah Alsalamah",title:"Senior Software Engineering Student",
 summary:"Senior Software engineering student at Prince Sultan University with a strong ambition and a keen interest in the project and product management field. Possesses diverse experiences and excels in problem-solving, communication, and teamwork.",
 edu:{degree:"Bachelor's, Software Engineering (Digital Transformation)",school:"Prince Sultan University",dates:"01/2024, expected to graduate 07/2027",place:"Riyadh, Saudi Arabia"},
 skills:["Critical Thinking","Project Planning","Analytical Skills","Problem solving","Communication","Microsoft Office","UML Modeling","Git and GitHub","SQL","Java","JavaScript","Python"],
 job:{role:"Data Entry Operator",org:"Ministry of Hajj",dates:"07/2019 – 09/2019",place:"Makkah",text:"Organizing, Managing, And entering data of pilgrims, up to 300 entries a day, with accuracy and efficiency during the hajj season, Ensuing a proper record and smooth processing and order."},
 langs:[["Arabic","Native language"],["English","Fluent"]],
 projects:[{t:"Ma'al – SME Financial Health Platform",open:"maal",dates:"09/2026 – Present",text:"Senior capstone. A Sharia-compliant platform that turns a Saudi SME's bank transactions into a credit decision, a cash-flow forecast, unusual-transaction flags, and a Zakat calculation."},
  {t:"Campus Event Management",dates:"08/2025 – 06/2026",text:"Designed, documented, and deployed a centralized platform and database for managing university events, covering event creation, registration, attendance tracking, and feedback collection."},
  {t:"Technology and Digital Transformation Assessment",dates:"08/2025 – 12/2025",text:"Assessed technology capabilities and the digital transformation readiness of market companies, identifying key gaps and improvement opportunities."}]};
let cvOpen=false;   /* the CV starts folded: a short brief on the board, opened by the reader */
function renderCV(){
  const box=$("#cv");if(!box)return;
  const D=CVDOC,C=CONTACT;
  const certLink=(label,test)=>{const i=CERTS.findIndex(test),c=CERTS[i];
    if(!c)return label;
    return c.img?`<button type="button" class="cvl" data-cert="${i}">${label}</button>`:`<a class="cvl" href="${c.href}" target="_blank" rel="noopener">${label}</a>`};
  const img=f=>c=>c.img&&c.img.endsWith(f);
  const certs=[
    certLink("Artificial Intelligence Fundamentals",c=>c.en.by==="IBM")+" - IBM",
    certLink("Unix System Basics",img("coursera-unix.png"))+" - Codio",
    certLink("Generative AI",img("databricks.png"))+" -DataBricks Academy",
    certLink("HTML",img("html.png"))+", "+certLink("CSS",img("css.png"))+", "+certLink("JS",img("js101.png"))+" - Tuwaiq",
    certLink("AWS AI Practitioner",img("aws-ai.png"))+" - MCIT",
    certLink("AWS Cloud Practitioner",img("aws-learning-path.png"))+" - MCIT"];
  const row=(l,r)=>`<div class="cvrow"><b>${l}</b><span>${r}</span></div>`;
  const proj=p=>`<div class="cvitem"><div class="cvrow"><b>${p.open?`<button type="button" class="cvl" data-open="${p.open}">${p.t}</button>`:p.t}</b><span>${p.dates}</span></div><p>${p.text}</p></div>`;
  const hd=(txt)=>`<h4>${txt}</h4>`;
  const bar=`<div class="cvbar"><div><h3 class="cvh">${t("cvh")}</h3><p class="cvhint">${t("cvhint")}</p></div><a class="btn" href="${C.cv}" download>${t("cvdl")}</a></div>`;
  const sk=`<section>${hd("Skills")}<ul class="cvskills">${D.skills.map(s=>`<li>${s}</li>`).join("")}</ul></section>`;
  const top=`<header class="cvtop"><b class="cvname">${D.name}</b><i>${D.title}</i><span class="cvmeta"><a href="mailto:${C.email}">${C.email.replace("outlook","Outlook")}</a><a href="tel:${C.phone.replace(/\s/g,"")}">+966505567821</a><span>Riyadh, Saudi Arabia</span><a href="${C.github}" target="_blank" rel="noopener">github.com/AbdulelahHA</a><a href="${C.linkedin}" target="_blank" rel="noopener">linkedin.com/in/abdulelah-alsalamah-463622360</a></span></header>`;
  const sum=`<section>${hd("Summary")}<p>${D.summary}</p></section>`;
  const edu=`<section>${hd("Education")}<div class="cvrow"><b>${D.edu.degree}</b><span>${D.edu.dates}</span></div><div class="cvrow"><i>${D.edu.school}</i><span>${D.edu.place}</span></div></section>`;
  const exp=`<section>${hd("Professional Experience")}<div class="cvrow"><b>${D.job.role}</b><span>${D.job.dates}</span></div><div class="cvrow"><i>${D.job.org}</i><span>${D.job.place}</span></div><p>${D.job.text}</p></section>`;
  const lng=`<section>${hd("Languages")}<div class="cvlangs">${D.langs.map(l=>`<div><b>${l[0]}</b><span>${l[1]}</span></div>`).join("")}</div></section>`;
  const crt=`<section>${hd("Certificates")}<ul class="cvcerts">${certs.map(c=>`<li>${c}</li>`).join("")}</ul></section>`;
  const prj=`<section>${hd("Projects")}${D.projects.map(proj).join("")}</section>`;
  const wrap=h=>`<div class="cvbody" dir="ltr" lang="en">${h}</div>`;
  const sheet=h=>`<div class="sheet"><div class="sheet-in">${h}</div><span class="sheet-edge" aria-hidden="true"></span></div>`;
  /* the board the paper is clipped to, and the pen lying across it */
  const CLIP=`<span class="clip" aria-hidden="true"><i class="clip-arm"></i><i class="clip-jaw"></i></span>`;
  const PEN=`<svg class="pen" viewBox="0 0 220 64" aria-hidden="true">
    <path class="pen-tick" d="M34 36l16 15 34-37" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="6"/>
    <g class="pen-body">
      <rect x="96" y="22" width="104" height="15" rx="7.5"/>
      <path d="M96 22l-19 7.5L96 37z" class="pen-nib"/>
      <rect x="186" y="24.5" width="26" height="10" rx="5" class="pen-cap"/>
      <rect x="120" y="26" width="48" height="3.4" rx="1.7" class="pen-line"/>
    </g></svg>`;
  const board=(inner,open)=>`<div class="board${open?" open":""}">${CLIP}${inner}${PEN}</div>`;
  if(!PH()){
    /* desktop: a small clipboard on the reading side holding the short brief, and the ways to reach
       me beside it. The whole CV unfolds over the page when it is asked for. */
    const ticks=`<ul class="cvticks">${t("cvtick").map(x=>`<li>${x}</li>`).join("")}</ul>`;
    const briefSheet=sheet(wrap(`<header class="cvtop"><b class="cvname">${D.name}</b><i>${D.title}</i></header>`+ticks));
    const fullSheet=sheet(wrap(top+sum+edu+sk)+wrap(exp+lng+crt+prj));
    box.innerHTML=`<div class="cvbrief">${bar}${board(briefSheet)}
        <p class="cvtoggle"><button type="button" class="btn" id="cvmore">${t("cvexpand")}</button></p>
      </div>
      <div class="cvfull" hidden>${fullSheet}
        <p class="cvtoggle"><button type="button" class="btn" id="cvless">${t("cvcollapse")}</button></p>
      </div>`;
    const brief=box.querySelector(".cvbrief"),full=box.querySelector(".cvfull"),bd=box.querySelector(".board");
    const set=open=>{full.hidden=!open;brief.hidden=open;box.classList.toggle("open",open);
      $("#contact").classList.toggle("cvopen",open)};
    $("#cvmore").onclick=()=>set(true);
    $("#cvless").onclick=()=>set(false);
    requestAnimationFrame(()=>bd.classList.add("ticked"));
  }else{
    /* phone: the same sheet, torn into pages. The tear points are measured, not guessed, so no page
       is ever cut off: the sections are laid out once, then packed into as many sheets as they need. */
    /* the projects list is the one block too tall for a page, so each project is its own block */
    const ticks=`<ul class="cvticks">${t("cvtick").map(x=>`<li>${x}</li>`).join("")}</ul>`;
    const briefPanel=`<div class="cvp cvlead" data-ptop="${t("cvh")} · ${t("cvbrief")}">${bar}`
      +board(sheet(wrap(top+ticks)),true)
      +`<p class="cvtoggle"><button type="button" class="btn" id="cvmore">${cvOpen?t("cvcollapse"):t("cvexpand")}</button></p></div>`;
    if(!cvOpen){
      box.innerHTML=briefPanel;
      $("#cvmore").onclick=()=>{cvOpen=true;renderCV();fitSoon();
        requestAnimationFrame(()=>{const p=box.querySelectorAll(".cvp")[1];if(p)p.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"})})};
      box.querySelectorAll(".board").forEach(b=>requestAnimationFrame(()=>b.classList.add("ticked")));
      return;
    }
    const prjs=D.projects.map((p,i)=>`<section>${i?"":hd("Projects")}${proj(p)}</section>`);
    const secs=[top,sum,edu,sk,exp,lng,crt,...prjs];
    const page=h=>board(sheet(wrap(h)),true);
    box.innerHTML=`<div class="cvp cvmeasure">${page(secs.join(""))}</div>`;
    const px=(el,p)=>parseFloat(getComputedStyle(el)[p])||0;
    const inOne=box.querySelector(".sheet-in"),bodyEl=box.querySelector(".cvbody"),bdEl=box.querySelector(".board");
    const gap=px(bodyEl,"rowGap")||14;
    const hs=[...bodyEl.children].map(k=>k.getBoundingClientRect().height);
    const cvp=box.querySelector(".cvp");
    const chrome=px(inOne,"paddingTop")+px(inOne,"paddingBottom")+px(cvp,"paddingTop")+px(cvp,"paddingBottom")
      +px(bdEl,"paddingTop")+px(bdEl,"paddingBottom")+34;
    const full=($("#about")||{getBoundingClientRect:()=>({height:innerHeight-120})}).getBoundingClientRect().height;
    const room=Math.max(200,full-chrome);             /* the brief has its own panel, so every page here is all sheet */
    const parts=[];let cur=[],h=0;const cap=room;
    hs.forEach((sh,i)=>{
      const need=sh+(cur.length?gap:0);
      if(cur.length&&h+need>cap){parts.push(cur);cur=[];h=0}
      cur.push(secs[i]);h+=cur.length>1?need:sh;
    });
    if(cur.length)parts.push(cur);
    box.innerHTML=briefPanel
      +parts.map((p,i)=>`<div class="cvp" data-ptop="${t("cvh")} · ${i+1}/${parts.length}">${page(p.join(""))}</div>`).join("");
    $("#cvmore").onclick=()=>{cvOpen=false;renderCV();fitSoon();
      requestAnimationFrame(()=>{const p=box.querySelector(".cvp");if(p)p.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"})})};
    box.querySelectorAll(".board").forEach(b=>requestAnimationFrame(()=>b.classList.add("ticked")));
  }
  box.onclick=e=>{
    const b=e.target.closest("[data-cert]");if(b){openCert(+b.dataset.cert,b);return}
    const p=e.target.closest("[data-open]");if(p)openDeep(p.dataset.open);
  };
}
/* ---------- Ma'al lens demo (synthetic data, labelled as a sample) ---------- */
function lensSVG(){
  const d=[42,44,43,46,48,47,50,52,51,54,53,56,58,57,60,38,61,63,62,65,88,66,68,67],f=[69,70,72,73,75,76],odd=[15,20];
  const W=520,H=210,pl=14,pr=14,pt=22,pb=26,n=d.length+f.length;
  const x=i=>pl+i*(W-pl-pr)/(n-1),y=v=>H-pb-(v-30)*(H-pt-pb)/(95-30),P=(i,v)=>`${x(i).toFixed(1)} ${y(v).toFixed(1)}`;
  const line=d.map((v,i)=>(i?"L":"M")+P(i,v)).join(" ");
  const fp=[d[d.length-1],...f],k0=d.length-1;
  const fl=fp.map((v,k)=>(k?"L":"M")+P(k0+k,v)).join(" ");
  const up=fp.map((v,k)=>P(k0+k,v+k*1.5)),lo=fp.map((v,k)=>P(k0+k,v-k*1.5)).reverse();
  const band="M"+up.join(" L")+" L"+lo.join(" L")+" Z";
  const rings=odd.map(i=>`<circle cx="${x(i).toFixed(1)}" cy="${y(d[i]).toFixed(1)}" r="8" fill="none" stroke="var(--coral)" stroke-width="3"/>`).join("");
  const label=`<text x="${(x(20)+12).toFixed(1)}" y="${(y(88)+4).toFixed(1)}" style="fill:var(--coral);font-weight:700">${t("unusual")}</text>`;
  const flabel=`<text x="${(x(n-1)-4).toFixed(1)}" y="${(y(76+8*1.5)-8).toFixed(1)}" text-anchor="end" style="fill:var(--violet);font-weight:700">${t("forecast")}</text>`;
  return `<svg class="chart" data-lens="anomaly" viewBox="0 0 ${W} ${H}" role="img" aria-label="${t("sample")}">
    <path d="${line}" pathLength="1" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <g class="g g-anom">${rings}${label}</g>
    <g class="g g-fore"><path d="${band}" fill="var(--violet)" opacity=".16"/><path d="${fl}" fill="none" stroke="var(--violet)" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>${flabel}</g>
  </svg>`;
}

/* ---------- project deep-dive slides ---------- */
const contactSlide=$("#contact");let openId=null;
PROJECTS.forEach(p=>{const s=document.createElement("section");s.className="slide proj";s.id=p.id;s.dataset.title=p.id;s.hidden=true;contactSlide.before(s)});
const ptag=p=>(lang==="ar"&&p.tagAr)||p.tag||t(p.tagKey);
const tagHTML=p=>`<span class="tag ${p.white?"w":""}" style="--c:var(--${p.color})">${ptag(p)}</span>`;

/* each project gets its own question; new projects take the next one in the list */
const ctaFor=p=>{const L=T[lang];return L[p.id+"_cta"]||L.ctas[PROJECTS.indexOf(p)%L.ctas.length]};
const hl=txt=>`<span class="hl">${txt}</span>`;
function renderMore(){
  $("#ovmini").innerHTML=PROJECTS.filter(p=>p.id!==openId).map(p=>`<div class="m" style="--c:var(--${p.color})">${tagHTML(p)}<b>${hl(t(p.id+"_t"))}</b><button class="${p.white?"w":""}" data-open="${p.id}">${ctaFor(p)}</button></div>`).join("");
  $$("#ovmini [data-open]").forEach(b=>b.onclick=()=>openDeep(b.dataset.open));
}

function renderProjects(){
  PROJECTS.forEach(p=>{
    const sec=$("#"+p.id),c=`--c:var(--${p.color})`,w=p.white?"w":"";
    const L=T[lang];
    const rows=[["what",L[p.id+"_w"]],["who",L[p.id+"_who"]],["more",L[p.id+"_more"]]].filter(r=>r[1]);
    const mine=L[p.id+"_mine"];
    const video=p.video?`<div class="frame"><video controls playsinline preload="metadata" src="${p.video}"></video></div>`
      :`<div class="frame"><div><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M10 8.5l6 3.5-6 3.5z"/></svg>${t("soon")}</div></div>`;
    /* order is the story: the project first, then what I did, then the extras */
    const stackRow=p.stack&&p.stack.length?`<div><dt>${t("builtwith")}</dt><dd><ul class="chips">${p.stack.map(x=>`<li>${x}</li>`).join("")}</ul></dd></div>`:"";
    const parts=[{k:"brief",label:t("tab_brief"),html:`<dl class="brief">${rows.map(r=>`<div><dt>${t(r[0])}</dt><dd>${r[1]}</dd></div>`).join("")}</dl>`}];
    if(mine)parts.push({k:"mine",label:t("tab_mine"),html:`<ul class="mine">${mine.map(m=>`<li>${m}</li>`).join("")}</ul>`+(PH()&&p.stack&&p.stack.length?`<div class="builtwith"><h4>${t("builtwith")}</h4><ul class="chips">${p.stack.map(x=>`<li>${x}</li>`).join("")}</ul></div>`:"")});
    const dl=list=>`<dl class="brief">${list.map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl>`;
    if(L["bv_"+p.id]&&L["tv_"+p.id]){
      /* on a short phone screen each view is cut into panels of two points, so every panel fits one screen */
      const per=PH()&&innerHeight<780?2:99,cut=l=>{const o=[];for(let i=0;i<l.length;i+=per)o.push(l.slice(i,i+per));return o};
      const vs=(cls,chip,list)=>cut(list).map((c,i,all)=>`<section class="v ${cls}" data-part="${all.length>1?(i+1)+"/"+all.length:""}"><h3><span class="dkchip ${chip}">${t(cls==="biz"?"bizl":"techl")}</span></h3>${dl(c)}</section>`).join("");
      parts.push({k:"views",label:t("tab_views"),html:`<div class="views2">${vs("biz",w,L["bv_"+p.id])}${vs("tech","t",L["tv_"+p.id])}</div>`});
    }
    if(p.demo)parts.push({k:"lens",label:t("tab_lens"),html:`<div class="lens"><div class="seg" role="group"><button data-lens="anomaly" aria-pressed="true">${t("lens_a")}</button><button data-lens="forecast" aria-pressed="false">${t("lens_f")}</button></div>${lensSVG()}<p class="lenscap" aria-live="polite">${t("lens_ca")}</p><p class="note">${t("sample")}</p></div>`});
    if(p.video)parts.push({k:"video",label:t("tab_video"),html:video});
    const links=p.links.filter(l=>l.href).map(l=>`<a href="${l.href}" target="_blank" rel="noopener">${(lang==="ar"&&l.ar)||l.label}</a>`).join("");
    sec.setAttribute("aria-labelledby",p.id+"-h");sec.dataset.p=p.id;
    sec.innerHTML=`
      <div class="info" style="${c}">
        <a class="back rv" style="--i:0" href="#projects" data-go="projects">${t("back")}</a>
        <div class="rv" style="--i:0">${tagHTML(p)}</div>
        <h2 class="rv" id="${p.id}-h" style="--i:1">${t(p.id+"_t")}</h2>
        <div class="tabs rv" role="tablist" style="--i:2">${parts.map((b,i)=>`<button role="tab" class="${w}" aria-selected="${i==0}" aria-controls="${p.id}-${b.k}" data-tab="${b.k}">${b.label}</button>`).join("")}</div>
        ${(p.id==="afc"||p.id==="wc")?`<ul class="spages rv" style="--i:3">${["sp1","sp2","sp3","sp4"].map(k=>`<li>${t(k)}</li>`).join("")}</ul>`:""}
        ${links?`<p class="links rv" style="--i:3">${links}</p>`:""}
      </div>
      <div class="stage rv" style="--i:2;${c}">
        ${parts.map((b,i)=>`<div class="panel" id="${p.id}-${b.k}" role="tabpanel" ${i?"hidden":""}>${b.html}${i<parts.length-1?`<button class="next ${w}" data-to="${parts[i+1].k}">${t("nextbtn")}: ${parts[i+1].label}</button>`:""}</div>`).join("")}
      </div>${p.id==="plm"?`<div class="pl-title rv" style="--i:4" aria-hidden="true"><div><span>${t("pl1")}</span><b>PLM</b></div><div><span>${t("pl2")}</span><b>Zamil</b></div><div><span>${t("pl3")}</span><b>1 / 1</b></div></div>`:""}`;
    sec.querySelectorAll(".panel").forEach((pn,i)=>{pn.dataset.ptop=ptag(p)+" · "+parts[i].label});
    sec.querySelectorAll(".v").forEach(v=>{v.dataset.ptop=ptag(p)+" · "+t(v.classList.contains("biz")?"bizl":"techl")+(v.dataset.part?"  "+v.dataset.part:"")});
    const show=k=>{
      sec.querySelectorAll("[data-tab]").forEach(x=>x.setAttribute("aria-selected",x.dataset.tab===k));
      sec.querySelectorAll(".panel").forEach(pn=>pn.hidden=pn.id!==`${p.id}-${k}`);
      if(k!=="video")sec.querySelectorAll("video").forEach(v=>v.pause());
    };
    sec.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>show(b.dataset.tab));
    sec.querySelectorAll("[data-to]").forEach(b=>b.onclick=()=>show(b.dataset.to));
    sec.querySelectorAll("[data-lens]").forEach(b=>b.onclick=()=>{
      sec.querySelectorAll("[data-lens]").forEach(x=>x.setAttribute("aria-pressed",x===b));
      sec.querySelector(".chart").dataset.lens=b.dataset.lens;
      sec.querySelector(".lenscap").textContent=t(b.dataset.lens==="anomaly"?"lens_ca":"lens_cf");
    });
  });
}

/* ---------- projects: a pile of cards, the front one is the project ---------- */
const esc=x=>x.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
let fi=0;
const ARROW='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';
function cardHTML(p,i){
  const w=p.white?"w":"";
  /* the card is the cover, not the project: the tag, the title, one line, the two views named,
     and the way in. Everything else waits on the project page. */
  return `<article class="dkcard" data-i="${i}" style="--c:var(--${p.color})" tabindex="0"><div class="dkface">
    <div class="dkhead">${tagHTML(p)}<h3>${hl(t(p.id+"_t"))}</h3></div>
    <div class="dkmain">
      <p class="dkwhat">${t(p.id+"_w")}</p>
      <p class="dktwo"><span class="dkchip ${w}">${t("bizl")}</span><span class="dkchip t">${t("techl")}</span></p>
      <button class="dkgo ${w}" type="button" data-open="${p.id}"><span class="dklabel">${ctaFor(p)}</span><span class="dkarrow">${ARROW}</span></button>
    </div>
    ${markerHTML(i)}
    <span class="dkcorner" aria-hidden="true">${ptag(p)}</span>
  </div></article>`;
}
/* the page marker on every card: tap a number to bring that project to the front */
function markerHTML(i){
  return `<nav class="dkmark" aria-label="${t("markerlabel")}">${PROJECTS.map((q,j)=>
    `<button type="button" data-pick="${j}" style="--c:var(--${q.color})" aria-current="${j===i}" aria-label="${j+1}. ${t(q.id+"_t")}"><b>${j+1}</b></button>`).join("")}</nav>`;
}
function layoutDeck(){
  const n=PROJECTS.length;
  $$(".dkcard").forEach((el,i)=>{
    const d=(i-fi+n)%n;el.dataset.d=d;
    el.setAttribute("aria-label",(i+1)+"/"+n+" "+t(PROJECTS[i].id+"_t"));
    el.tabIndex=0;el.setAttribute("aria-hidden","false");            /* every card stays reachable */
    el.querySelectorAll("[data-pick]").forEach(b=>b.setAttribute("aria-current",String(+b.dataset.pick===fi)));
    if(d!==0){const f=el.querySelector(".dkface");f.style.setProperty("--rx","0deg");f.style.setProperty("--ry","0deg")}
  });
}
function selectProject(i){const n=PROJECTS.length;i=(i+n)%n;if(i===fi)return;fi=i;layoutDeck()}
const fine=matchMedia("(hover:hover) and (pointer:fine)").matches&&!reduce;
function renderDeck(){
  $("#work-h").textContent=t("workh");
  const deck=$("#deck");deck.innerHTML=PROJECTS.map(cardHTML).join("");
  $$(".dkcard").forEach((c,i,all)=>c.dataset.ptop=t("nav_projects")+" \u00b7 "+(i+1)+"/"+all.length);
  $$(".dkcard").forEach(card=>{
    const i=+card.dataset.i,face=card.querySelector(".dkface");let sx=0,id=null,dx=0,busy=false;
    card.addEventListener("click",e=>{if(+card.dataset.d>0&&!e.target.closest("button"))selectProject(i)});
    card.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&+card.dataset.d>0&&e.target===card){e.preventDefault();selectProject(i)}});
    const go=card.querySelector("[data-open]");go.onclick=e=>{e.stopPropagation();openDeep(go.dataset.open)};
    /* the page marker: jump straight to any project in the pile */
    card.querySelectorAll("[data-pick]").forEach(b=>b.onclick=e=>{e.stopPropagation();selectProject(+b.dataset.pick)});
    /* swipe the front card away */
    card.addEventListener("pointerdown",e=>{if(PH()||+card.dataset.d!==0||e.target.closest("button"))return;sx=e.clientX;id=e.pointerId;dx=0;busy=true;card.setPointerCapture(id);card.classList.add("drag")});
    card.addEventListener("pointermove",e=>{if(id===null)return;dx=e.clientX-sx;card.style.transform="translateX("+dx+"px) rotate("+(dx/60)+"deg)"});
    const end=()=>{if(id===null)return;id=null;busy=false;card.classList.remove("drag");
      if(Math.abs(dx)>90){card.classList.add("fly");card.style.transform="translateX("+(dx>0?130:-130)+"%) rotate("+(dx>0?8:-8)+"deg)";card.style.opacity=0;
        setTimeout(()=>{card.classList.remove("fly");card.style.transform="";card.style.opacity="";selectProject(fi+(dx<0?1:-1))},240)}
      else card.style.transform=""};
    card.addEventListener("pointerup",end);card.addEventListener("pointercancel",end);
    if(fine){
      /* a small tilt toward the pointer, and a glare that follows it (front card only) */
      face.addEventListener("pointermove",e=>{if(+card.dataset.d!==0||busy)return;const r=face.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width,ny=(e.clientY-r.top)/r.height;
        face.style.setProperty("--ry",((nx-.5)*3.2).toFixed(2)+"deg");face.style.setProperty("--rx",((.5-ny)*2.4).toFixed(2)+"deg");
        face.style.setProperty("--gx",(nx*100).toFixed(1)+"%");face.style.setProperty("--gy",(ny*100).toFixed(1)+"%")});
      face.addEventListener("pointerleave",()=>{face.style.setProperty("--rx","0deg");face.style.setProperty("--ry","0deg")});
      const arrow=card.querySelector(".dkarrow");
      go.addEventListener("pointermove",e=>{const r=arrow.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
        const lim=v=>Math.max(-9,Math.min(9,v));arrow.style.setProperty("--ax",lim((e.clientX-cx)*.18)+"px");arrow.style.setProperty("--ay",lim((e.clientY-cy)*.18)+"px")});
      go.addEventListener("pointerleave",()=>{arrow.style.setProperty("--ax","0px");arrow.style.setProperty("--ay","0px")});
    }
  });
  layoutDeck();
}

/* ---------- feed navigation; project slides are a branch the reader opts into ---------- */
let SLIDES=[],cur=0,deep=false;
const refresh=()=>{SLIDES=$$(".slide:not([hidden])");
  $("#dots").innerHTML=SLIDES.map((s,i)=>`<button type="button" data-i="${i}"></button>`).join("");
  $$("#dots button").forEach(b=>b.onclick=()=>go(+b.dataset.i));
  labelDots();$$("#dots button").forEach((b,i)=>b.setAttribute("aria-current",i===cur))};
const PH = () => matchMedia("(max-width:900px),(hover:none) and (pointer:coarse)").matches;   /* phone and touch: used by the phone-only parts */
const SNAPSEL="#about,#intro,#tools,#contact .cwrap,.cvp,#more,.cpanel,.dkcard,.slide.proj>.info,.slide.proj .panel:not([id$='-views']),.slide.proj .v";
function fitPhone(){
  if(!PH())return;
  $$(SNAPSEL).forEach(card=>{
    if(!card.offsetHeight)return;
    const el=card.matches(".dkcard")?card.querySelector(".dkface"):card;   /* a project card clips inside its face */
    el.classList.remove("scrolls");const kids=[...el.children];kids.forEach(c=>c.style.zoom="");
    let z=1;
    while(el.scrollHeight>el.clientHeight+1&&z>.88){z=Math.round((z-.04)*100)/100;kids.forEach(c=>c.style.zoom=z)}
    if(el.scrollHeight>el.clientHeight+1)el.classList.add("scrolls");
  });
}
let fitT=0;const fitSoon=()=>{clearTimeout(fitT);fitT=setTimeout(fitPhone,120)};
let tier=PH()&&innerHeight<780;addEventListener("resize",()=>{const t2=PH()&&innerHeight<780;if(t2!==tier){tier=t2;if(typeof apply==="function")apply(lang)}fitSoon()});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitSoon);
/* phone feed: a deliberate swipe (a flick, or a drag of about 40px) moves exactly one panel, up or down; a tiny touch does nothing */
{
  const PAGESEL=SNAPSEL.replace(".dkcard,",".slide.work .dk,");
  const panels=()=>$$(PAGESEL).filter(e=>e.offsetHeight&&getComputedStyle(e).display!=="contents");
  const here=list=>{let best=0,d=1e9;list.forEach((p,i)=>{const x=Math.abs(p.getBoundingClientRect().top-56);if(x<d){d=x;best=i}});return best};
  let st=null;
  addEventListener("touchstart",e=>{
    if(!PH()||e.touches.length!==1||dlg.open||e.target.closest("input,select,textarea,video,[role=slider],.scrolls"))return;
    st={x:e.touches[0].clientX,y:e.touches[0].clientY,t:performance.now(),i:here(panels())};
  },{passive:true});
  addEventListener("touchend",e=>{
    if(!st)return;const s=st;st=null;
    const t0=e.changedTouches[0],dx=t0.clientX-s.x,dy=t0.clientY-s.y,dt=Math.max(1,performance.now()-s.t);
    if(Math.abs(dy)<40||Math.abs(dy)<Math.abs(dx)*1.3)return;           /* not a vertical swipe */
    if(Math.abs(dy)<140&&Math.abs(dy)/dt<.12)return;                    /* a slow short drag: let it settle back */
    setTimeout(()=>{
      const list=panels(),want=Math.max(0,Math.min(list.length-1,s.i+(dy<0?1:-1)));
      if(here(list)!==want)list[want].scrollIntoView({behavior:"smooth",block:"start"});
    },70);
  },{passive:true});
}
/* every page belongs to one of the four stops in the bottom bar; the dots on a desktop show every page */
const grpOf=s=>s.dataset.grp||(s.matches(".proj")?"proj":"about");
const GRPS=["about","proj","certs","contact"];
function markHere(){
  const g=SLIDES[cur]?grpOf(SLIDES[cur]):"about";
  $$("#dots button").forEach((b,i)=>{
    b.dataset.here=String(i===cur||(b.dataset.lead==="true"&&b.dataset.g===g));
  });
}
function labelDots(){
  $$("#dots button").forEach((b,i)=>{
    const s=SLIDES[i],h=s.querySelector("h1,h2");const txt=h?h.textContent.trim():s.dataset.title;
    b.setAttribute("aria-label",txt);b.title=txt;
    const g=grpOf(s);b.dataset.g=g;
    b.dataset.nav=T[lang]["nav_"+g]||T[lang]["nav_"+s.dataset.title]||"";
    /* the bottom bar shows one button per stop: the first page of that stop */
    b.dataset.lead=String(SLIDES.findIndex(x=>grpOf(x)===g)===i&&GRPS.includes(g));
  });
  markHere();
}
/* how far through the page you are, the way the reference site shows it */
let pctT=0;
function tickProgress(){
  const h=document.documentElement.scrollHeight-innerHeight;
  const p=h>0?Math.round(Math.min(1,Math.max(0,scrollY/h))*100):0;
  const el=$("#pct");if(el)el.textContent=p+"%";
  const bar=$("#progress");if(bar)bar.style.setProperty("--p",p+"%");
}
addEventListener("scroll",()=>{if(pctT)return;pctT=requestAnimationFrame(()=>{pctT=0;tickProgress()})},{passive:true});
addEventListener("resize",tickProgress);
function go(i){i=Math.max(0,Math.min(SLIDES.length-1,i));SLIDES[i].scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"})}
function goId(id){const i=SLIDES.findIndex(s=>s.id===id);if(i>=0)go(i)}
function openDeep(id){
  const sec=$("#"+id),more=$("#more");
  PROJECTS.forEach(p=>{if(p.id!==id)$("#"+p.id).hidden=true});
  $("#projects").after(sec);sec.after(more);
  sec.hidden=false;more.hidden=false;openId=id;deep=true;
  renderMore();refresh();fitSoon();
  requestAnimationFrame(()=>requestAnimationFrame(()=>goId(id)));
}
document.addEventListener("click",e=>{const a=e.target.closest("[data-go]");if(!a)return;e.preventDefault();goId(a.dataset.go)});
/* every page plays an entrance when it arrives and an exit when it is left (see "page transitions" in the stylesheet) */
const tTimers=new WeakMap();
function playPage(slide,kind){
  if(reduce)return;
  clearTimeout(tTimers.get(slide));
  slide.classList.remove("entering","leaving");void slide.offsetWidth;
  slide.classList.add(kind);
  tTimers.set(slide,setTimeout(()=>slide.classList.remove(kind),kind==="entering"?1500:700));
}
const io=new IntersectionObserver(es=>es.forEach(e=>{
  const sl=e.target,was=sl.classList.contains("is-active");
  if(e.isIntersecting===was)return;
  sl.classList.toggle("is-active",e.isIntersecting);
  if(e.isIntersecting){cur=SLIDES.indexOf(sl);
    $$("#dots button").forEach((b,i)=>b.setAttribute("aria-current",i===cur));markHere();
    if(cur>0)document.body.classList.add("moved");
    playPage(sl,"entering");
  }else playPage(sl,"leaving");
}),{rootMargin:"-30% 0px -30% 0px"});
$$(".slide").forEach(s=>io.observe(s));
addEventListener("keydown",e=>{
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  if(dlg.open||e.target.closest("input,textarea,select,video,[role=slider]"))return;
  const k=e.key;
  if(k==="ArrowDown"||k==="PageDown"){e.preventDefault();go(cur+1)}
  else if(k==="ArrowUp"||k==="PageUp"){e.preventDefault();go(cur-1)}
  else if(k==="Home"){e.preventDefault();go(0)}
  else if(k==="End"){e.preventDefault();go(SLIDES.length-1)}
});

/* ---------- language + theme ---------- */
function apply(l){
  lang=l;root.lang=l;root.dir=l==="ar"?"rtl":"ltr";
  $$("[data-i18n]").forEach(el=>{const v=T[l][el.dataset.i18n];if(v)el.textContent=v});
  $("#lang").textContent=T[l].other;$("#theme").textContent=T[l][root.dataset.theme==="dark"?"light":"dark"];
  renderAsk();renderAscii();renderTerm();renderRoles();renderCounts();renderIntro();renderWho();renderMag();renderCloud();
  renderProjects();renderDeck();renderEdu();renderCerts();renderContacts();renderCV();if(openId)renderMore();
  if(!SLIDES.length)refresh();else labelDots();
  fitSoon();tickProgress();
  SLIDES.forEach((s,i)=>s.classList.toggle("is-active",i===cur));
}
$("#lang").onclick=()=>{const next=lang==="en"?"ar":"en";
  if(reduce){apply(next);return}
  document.body.classList.add("swapping");setTimeout(()=>{apply(next);document.body.classList.remove("swapping")},180)};
const saved=localStorage.getItem("theme");if(saved)root.dataset.theme=saved;
$("#theme").onclick=e=>{
  const next=root.dataset.theme==="dark"?"light":"dark";
  const set=()=>{root.dataset.theme=next;localStorage.setItem("theme",next);
    document.querySelector("meta[name=theme-color]").content=next==="dark"?"#0b0b0d":"#ffffff";
    $("#theme").textContent=T[lang][next==="dark"?"light":"dark"]};
  const r=e.currentTarget.getBoundingClientRect();
  root.style.setProperty("--tx",r.left+r.width/2+"px");root.style.setProperty("--ty",r.top+r.height/2+"px");
  if(document.startViewTransition&&!reduce)document.startViewTransition(set);else set();
};

/* the page opens in English; ?lang=ar opens the Arabic version directly */
/* preview helper: add ?demo=14 to the address to see the page with 14 sample certificates (nothing is saved) */
{const n=+new URLSearchParams(location.search).get("demo");
 const need=Math.min(n-CERTS.length,40);for(let k=0;k<need;k++){const by=["Coursera","Satr, Tuwaiq Academy","Udemy"][k%3];
  CERTS.push({genre:GENRES[k%GENRES.length].k,color:["violet","mango","mint","coral","sky"][k%5],en:{t:"Sample course "+(k+1),by,date:"2025"},ar:{t:"دورة تجريبية "+(k+1),by,date:"2025"}})}}
apply(new URLSearchParams(location.search).get("lang")==="ar"?"ar":"en");
const h=location.hash.slice(1);if(PROJECTS.some(p=>p.id===h))openDeep(h);
