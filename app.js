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
  {"genre":"ai","color":"violet","img":"media/certs/aws-ai-certified.png","fit":"contain","en":{"t":"AWS Certified AI Practitioner","by":"Amazon Web Services","date":"Dec 2026"},"ar":{"t":"AWS Certified AI Practitioner","by":"أمازون ويب سيرفيسز","date":"ديسمبر 2026"},"href":"https://www.credly.com/badges/89c96b4b-5a63-438f-a826-b8d3bd9fa046/public_url"},
  {"genre":"ai","color":"violet","img":"media/certs/aws-ai.png","en":{"t":"AWS AI Practitioner learning path","by":"Amazon Web Services","date":"Sep 2026"},"ar":{"t":"المسار التدريبي AWS AI Practitioner","by":"أمازون ويب سيرفيسز","date":"سبتمبر 2026"},"href":"https://mcit.futurex.sa/certificates/168290a937df45448a877d6cdc810d4c"},
  {"genre":"ai","color":"violet","img":"media/certs/databricks.png","en":{"t":"Databricks Generative AI","by":"Databricks","date":"Jan 2026"},"ar":{"t":"Databricks للذكاء الاصطناعي التوليدي","by":"Databricks","date":"يناير 2026"}},
  {"genre":"ai","color":"violet","img":"media/certs/ibm-ai.png","fit":"contain","en":{"t":"Artificial Intelligence Fundamentals","by":"IBM","date":"Oct 2025"},"ar":{"t":"أساسيات الذكاء الاصطناعي","by":"IBM","date":"أكتوبر 2025"},"href":"https://www.credly.com/badges/d647bc3d-7164-4f0f-96f7-e37f49cca359/linked_in_profile"},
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
  {"genre":"biz","color":"mint","img":"media/certs/mckinsey-forward.png","fit":"contain","en":{"t":"McKinsey.org Forward Program","by":"McKinsey &amp; Company","date":"Dec 2026"},"ar":{"t":"برنامج McKinsey.org Forward","by":"ماكنزي آند كومباني","date":"ديسمبر 2026"},"href":"https://www.credly.com/badges/5e0d0716-a5be-4e83-ad1c-39bf2edbe077/linked_in_profile"},
  {"genre":"ethics","color":"violet","img":"media/certs/coursera-ethics.png","en":{"t":"Ethics, Technology and Engineering","by":"Coursera","date":"Apr 2025"},"ar":{"t":"الأخلاقيات والتقنية والهندسة","by":"Coursera","date":"أبريل 2025"},"href":"https://coursera.org/verify/ELLA455TU2FJ"}
];
const PROJECTS=[
  {"id":"maal","app":"https://at1808.github.io/maal-sme-platform/en/","appAr":"https://at1808.github.io/maal-sme-platform/ar/","color":"violet","white":true,"logo":"media/projects/maal.svg","tag":"Ma'al","tagAr":"مآل","stack":["Python","pandas","scikit-learn","Isolation Forest","DuckDB","FastAPI","Next.js","React","TypeScript","Tailwind CSS"],"demo":true,"thumb":"","date":"","video":"","links":[]},
  {"id":"plm","color":"coral","tag":"Product life cycle","tagAr":"دورة حياة المنتج","stack":[],"thumb":"","date":"","video":"","links":[]},
  {"id":"afc","app":"https://abdulelahha.github.io/AFC2027/","color":"mint","logo":"media/projects/afc2027.png","tag":"AFC2027","tagAr":"AFC2027","stack":["JavaScript (ES modules)","CSS","GitHub Pages","GitHub Actions","Node test runner","Cloudflare Workers","Web Push","VAPID"],"thumb":"media/afc2027.png","date":"","video":"","links":[{"label":"Live site","ar":"الموقع المباشر","href":"https://abdulelahha.github.io/AFC2027"}]},
  {"id":"wc","app":"https://abdulelahha.github.io/WC26/","color":"sky","tag":"WC26","tagAr":"WC26","stack":["JavaScript (ES modules)","CSS","GitHub Pages","GitHub Actions","Node test runner","Cloudflare Workers"],"thumb":"","date":"","video":"","links":[{"label":"Live site","ar":"الموقع المباشر","href":"https://abdulelahha.github.io/WC26"}]},
  {"id":"cem","color":"mango","tag":"Campus Events","tagAr":"فعاليات الجامعة","stack":["Node.js","Express 5","Supabase (PostgreSQL)","SQL","HTML","CSS","JavaScript"],"thumb":"","date":"","video":"","links":[]}
];

const T={
 en:{name:"Abdulelah Alsalamah",contactnav:"Contact",coop:"Looking for a co-op in technology product management, project management or business analysis.",cooptop:"Open to co-op: product management, project management, business analysis",cvh:"CV",cvhint:"Tap a project or a certificate to open it.",cvdl:"Download PDF",nav_about:"About",nav_certs:"Certificates",nav_projects:"Projects",nav_contact:"Contact",ask:"Who is Abdulelah?",headline:"Senior software engineering student in the Digital Transformation track, working where business meets tech.",
  about:"I build software, and I work out what a business needs from it.",
  status:"Software Engineering at Prince Sultan University (PSU)",statuss:"Digital Transformation track, Riyadh",club:"Member, Software Engineering Club (PSU), Sep 2024 to Dec 2026",ilabel:"Fields I'm interested in",f1:"Product management",f2:"Project management",f3:"Business analysis",swipe:"Scroll down",
  nav_intro:"About",nav_tools:"About",nav_more:"Projects",
  n_projects:"projects",n_certs:"certificates",cvtop:"My CV",
  fname:"Abdulelah",lname:"Alsalamah",photoalt:"Abdulelah Alsalamah",
  degh:"Degree",dxh:"Digital Transformation",dxab:"Digital transformation",dxmore:"What is digital transformation?",
  dx1:"Digital transformation is the work of changing how an organisation runs, using technology as the means rather than the point. It starts with the business: what the work actually is, where it loses time or information, and which decisions are made without the evidence to make them well. The software comes after that.",
  dx2:"Why I chose the track",
  dx3:"Because the part I enjoy is the part before the code: sitting with the problem until the gap is clear, then building the smallest thing that closes it. The track puts process modelling, requirements and systems analysis next to the engineering, which is the pairing I want to work in.",
  dx4:"Where it shows up here",
  dx5:"Both of these came out of the track:",
  dxclose:"Close",
  cvbrief:"The short version",cvexpand:"Read the whole CV",cvcollapse:"Fold it back up",
  cvtick:["Software Engineering at PSU, Digital Transformation track","Five projects, business side and tech side","16 certificates in AI, cloud, web and business","Looking for a co-op in product management, project management or business analysis"],
  toolsh:"What I build with",toolsub:"Every tool here is one I used on a project or a course below. The colour says which project.",
  eduh:"Education",eduwhere:"Prince Sultan University, Riyadh",edudeg:"Bachelor's, Software Engineering (Digital Transformation)",edudates:"Jan 2024 - expected July 2027",
  termleft:"abdulelah@portfolio",termright:"software engineering \u00b7 digital transformation",
  markerlabel:"Projects",dxopen:"What this track is",
  bridgeh:"Where business meets tech",bsub:"Two views of every project.",bh_a:"Where",bh_biz:"business",bh_mid:"meets",bh_tech:"tech",bizl:"Business view",techl:"Tech and coding view",techv:"Tech view",magp:"Personality",magi:"Outside work",tr_curious:"Curious",tr_detail:"Detail-oriented",tr_team:"Team player",tr_calm:"Calm under pressure",trd_curious:"I learned how live websites work by building one during the 2026 World Cup.",trd_detail:"Before choosing a product for my lifecycle project, I checked that the data we needed really existed, so we'd never have to guess halfway through.",trd_team:"",trd_calm:"",workh:"Projects I worked on",sp1:"Schedule",sp2:"Groups",sp3:"Knockout",sp4:"Stats",pl1:"Project",pl2:"For",pl3:"Sheet",builtwith:"Built with",worksub:"One card per project. Click a card behind, or swipe the front one away.",stackh:"Stack",seamlabel:"Drag to give a side more room",
  legb:"Business side: understanding the problem",legt:"Tech side: building the solution",hintcap:"Drag the line, or tap a project.",sideb:"Business side",sidet:"Tech side",open:"Open project",
  b_plm:"Transformation blueprint for Zamil's chillers",b_maal:"Anomaly and forecast lenses",t_maal:"Desktop and mobile UI",t_sites:"Built and shipped both sites",
  ovh:"Projects",ovs:"The short version of each one. Open the ones that catch your eye.",ctas:["Wanna explore this?","Wanna dig into this?","Curious how it works?","Want the full story?","Caught your interest?"],csub:"Pick whichever is easiest for you.",myrole:"My role",moreh:"More projects",view:"View",morep:"Since that caught your interest, you should explore the rest.",back:"Back to the overview",
  side:"Side project, shipped",
  maal_t:"A financial health check for small businesses",
  maal_w:"Small businesses make hundreds of transactions a week, and nobody sorts them. The bank app shows the numbers, but it can't tell an owner whether they're making a profit or where the business is heading. Ma'al turns those transactions into answers.",
  maal_who:"Owners of small and medium businesses in Saudi Arabia, and the lenders and support programs deciding whether to back them.",
  maal_more:"Senior project at PSU, team of five: Abdulrahman Alharbi, Ahmed Altunusi, Faris Alsharifi, Mohammad Alshaibani and me. Supervisor: Dr. Suliman Mohamed Fati. We trained it on synthetic data, then tested it on real bank records from the Czech Berka dataset. Presented at the CCIS Expo, PSU.",
  maal_mine:["The forecast that shows where the cash is heading","The anomaly check that flags transactions that don't fit","The web app and its mobile web version"],
  bv_maal:[["The name","In Arabic, ma'al is the place you turn to when you need to feel safe. For a small business owner, not knowing where the money is heading is the opposite of safe."],["The gap","A small business that wants a loan often has bank transactions but no credit history, so a lender has nothing to score it on."],["Who feels it","The owner, who can't tell whether the business is healthy or where it's heading, and the lender, who has no score to rely on."],["Why what exists falls short","A bank app shows the numbers but doesn't explain them. Cash flow, unusual charges and Zakat each sit in a different tool, so nobody sees the whole picture."],["The idea","Ma'al reads a business's own transactions once and builds a single profile of 71 measures. Five parts look at that same profile: credit, forecast, unusual transactions, Sharia screening and Zakat. When there isn't enough data, Ma'al says so instead of guessing."]],
  tv_maal:[["Models","Python 3.13 with pandas and scikit-learn. Credit: L2 logistic regression (XGBoost was tested and lost). Anomalies: Isolation Forest. Forecast: naive90 (Prophet and ARIMA were tested and lost)."],["Data and API","A DuckDB store and a FastAPI API with 10 routes, API-key auth and rate limiting."],["Trust","Every response carries a SHA-256 receipt, and a verifier re-runs any saved decision byte for byte. About 30 evaluation harnesses, and the build fails if a quoted figure drifts."],["Frontend","Next.js 16, React 19, TypeScript and Tailwind 4, with Arabic and English routes. Tested with Vitest, Playwright and axe accessibility checks."]],
  bvs_maal:["The gap: small businesses with no credit history","Lenders have nothing to score","Separate tools for cash flow, anomalies and Zakat","The idea: their own transactions are the history"],
  tvs_maal:["credit   = logistic_regression(l2)","anomaly  = isolation_forest","forecast = naive90","duckdb + fastapi (10 routes)","sha256 receipt on every response"],
  plm_t:"Product and Market Lifecycle Analysis",
  plm_w:"We picked one product, Zamil's air conditioning chillers, and followed it from the day it's designed to the day it's thrown away. At each step we asked what the company knows and what it's missing. Then we found where things slip through the cracks, and proposed a digital way to fix them.",
  plm_who:"Zamil Air Conditioners, and the teams that design, build and service its chillers.",
  plm_more:"Product Lifecycle Management course project at PSU, team of three: Faisal Almansour, Hussain Al Quraish and me. Instructor: Dr. Saeed Abo Oleet. Delivered as a written report and a slide deck.",
  bv_plm:[["The gap","Zamil's chillers had three blind spots. Records for each model were scattered. Once a chiller was installed, the company lost track of how it was doing. And nobody could see one unit's full story from start to finish."],["Who feels it","Zamil, which builds 35 chiller sizes and can't follow a single unit across its life."],["Why what exists falls short","Zamil already has strong systems for design, manufacturing and customer service. The systems exist. What's missing is the link between them."],["The idea","Give every chiller one digital record, linked by its serial number and built on the systems Zamil already uses. Test it first on 10 chillers at 2 sites, only reading data, before changing anything."],["The decision","We compared five ideas against these gaps in a scoring table and picked the one that scored highest."]],
  tv_plm:[["Systems mapped","PTC Creo and Windchill+, Oracle Fusion Cloud ERP and MES, Incorta analytics, Genesys Cloud CX, the ASY controller (BACnet, Modbus, GSM) and a ThingWorx proof of concept."],["Target state","It reuses the existing systems, with the serial number as the join key across lifecycle phases."],["The decision","Five concepts were scored in a weighted decision matrix. C5 won at 3.80 out of 5."]],
  bvs_plm:["The gap: no thread from design to service","Field data never returns to Zamil","The systems exist, the link is missing","The idea: one record per serial number"],
  tvs_plm:["PTC Creo + Windchill+","Oracle Fusion ERP / MES","Incorta + Genesys Cloud CX","ASY: BACnet, Modbus, GSM","join key = serial number"],
  afc_t:"Asian Cup 2027, made for its host",
  afc_w:"The 2027 Asian Cup is coming to Saudi Arabia, and I wanted a site made for this tournament and this country. Each visit wears a different regional style, from Najd and the Hejaz to Asir and Al-Ahsa. It runs on the engine I built for my World Cup site, so the next tournament only needs a new folder of data.",
  afc_who:"Football fans in Saudi Arabia following the Asian Cup in Arabic.",
  afc_more:"Group tables, the full bracket, stats and lineups on a pitch, and goal alerts to your phone. It only marks a team \"Qualified\" when it's certain, and never shows a score it hasn't confirmed.",
  afc_mine:["Came up with the idea, system workflow and design","Led the build: an AI agent challenged the idea and wrote the code","Shipped it live on GitHub Pages"],
  bv_afc:[["The gap","Fans follow the Asian Cup on general score apps that cover every league the same way."],["Who feels it","Saudi fans following a tournament played in their own country."],["Why what exists falls short","Those apps are built for every league at once, so none of them feels like this tournament or this country, and their data feeds are often messy."],["The idea","One site only for this tournament, dressed in a different Saudi regional style each visit, with honest data. Keep the engine general, so a new tournament is just a new folder."]],
  tv_afc:[["Stack","Zero-dependency vanilla JavaScript (ES modules) and plain CSS on GitHub Pages, with no build step. Tested with the Node test runner; GitHub Actions tests, then deploys."],["Push alerts","Goal alerts run on a Cloudflare Worker with Web Push (RFC 8291) and VAPID (RFC 8292), with no dependencies."],["One engine","Tournament facts live as JSON in a folder, so a new tournament is a new folder. The same engine runs WC26."]],
  bvs_afc:["The gap: score apps are English-first","Wrong time zone, same look every tournament","The idea: Arabic-first, Mecca time","Honest data, a Saudi look each visit"],
  tvs_afc:["vanilla js + css, no build step","github pages + github actions","push = a cloudflare worker","web push rfc 8291, vapid 8292","tournament = a json folder"],
  wc_t:"World Cup 2026, my first step toward 2034",
  wc_w:"I built this during the 2026 World Cup to learn how a live website works, starting with nothing more than a match schedule. It grew into a full tournament app that a football fan, a non-fan and someone new to technology could all use. It's my first step toward 2034, when Saudi Arabia hosts the World Cup.",
  wc_who:"Football fans following the 2026 World Cup.",
  wc_more:"This was a summer project to learn by doing. It started as a match schedule, then a live countdown, then live scores, then the whole tournament. The longer plan is to learn from 2026, build on it for 2030, and be ready for 2034 with an app that covers the whole fan experience, from the scores to the stadiums and how to get there.",
  wc_mine:["Came up with the idea, system workflow and design","Led the rebuild: an AI agent challenged the idea and wrote the code","Tested it with a football fan, a non-fan and someone new to technology, and reshaped it from what they said"],
  bv_wc:[["The gap","The free match data ran late, mixed up player names and left out things fans ask about, like which keepers kept a clean sheet."],["Who feels it","Anyone following the tournament. I tested it with a football fan, someone who doesn't follow football and someone who isn't comfortable with technology."],["Why what exists falls short","A site that only shows the feed shows its mistakes too."],["The idea","Keep the site's own match clock, check names against the lineups, and work out the missing stats. Archive the finished tournament so the site keeps working after the feed is gone, and reuse the engine for the Asian Cup."]],
  tv_wc:[["Stack","The same as AFC2027: zero-dependency vanilla JavaScript (ES modules), plain CSS, GitHub Pages, no build step, and the Node test runner."],["Data","Two Cloudflare Workers act as an API-key proxy. The knockout bracket is computed and tested against FIFA's published Round of 32. It has its own match clock and a clean-sheets stat no source offered."]],
  bvs_wc:["The gap: a site that dies with its feed","Version 1 was 5,000 lines in one file","No source offered clean sheets","The idea: archive it, make the engine reusable"],
  tvs_wc:["5,000 lines -> 270 + 7 css files","~20 es modules, no build","2 workers = api-key proxy","bracket tested vs FIFA's R32","own match clock"],
  cem_t:"One place for every campus event",
  cem_w:"At Prince Sultan University, events were shared through WhatsApp, email and social media, so students missed the ones they cared about and organizers never knew who they reached. We built one place where students and faculty find events, register, and get a personal QR code that shows who actually came.",
  cem_who:"The staff and students who run events at the university, and the students who attend them.",
  cem_more:"This project moved with me across three courses at PSU, from August 2025 to June 2026: from requirements, to design, to the database, and into a working app. It runs from GitHub; the university doesn't use it.",
  cem_mine:["Set up the project's database on Supabase","Built the student and faculty side, from the tables to the pages","Worked on it at every stage, from requirements and design to the database and the working app"],
  bv_cem:[["The gap","Events at PSU are announced through WhatsApp groups, email and social media, with no single place to see what's on. Students miss events they would have gone to."],["Who feels it","Students who miss events they care about, and organizers who can't tell whether their audience is being reached."],["Why what exists falls short","General event tools are built for ticketed public events with a clear seller and buyer. On a campus the same person is a student at one event and the organiser of the next, the people are already in the university's own records, and the history has to outlast the semester."],["The idea","Put every event in one place. Students and faculty register there and get a personal QR code, which they show at the door, so the organizer sees who came and who didn't, and events with limited seats can't be overbooked."]],
  tv_cem:[["Stack","Node with Express 5, a Supabase PostgreSQL database, and plain HTML, CSS and JavaScript pages served as static files. No build step."],["Data model","Eight tables: User with student, faculty and admin as subtypes, then Event, registration, attendance and feedback. Roles are separate tables rather than a column, so each role carries only its own fields."],["The API","Five routers, one per feature, ten queries each: five plain reads and writes, and five that answer a real question — attendance rate per event, who registered but never came, most attended events, average rating per event, events running out of room."],["Decisions","The database's relationship cache was not set up, so joins are done in the API: fetch both sides, merge by id. Check-in refuses a second record for the same registration, and inserts work out the next event id instead of relying on the database."]],
  bvs_cem:["The gap: every event organised on its own","No record of who actually turned up","The idea: one record, not three lists","Registration, check-in and feedback joined"],
  tvs_cem:["express 5 + supabase (postgres)","8 tables, user -> student/faculty/admin","5 routers x 10 queries","joins merged in the api layer","no duplicate check-in"],
  tab_brief:"The project",tab_views:"Business and tech",tab_biz:"Business view",tab_tech:"Tech view",tab_mine:"What I did",tab_lens:"Try the lenses",tab_video:"Watch",nextbtn:"Next",
  what:"What it is",who:"Who it's for",more:"More",soon:"Video coming soon",
  lens_a:"Anomaly lens",lens_f:"Forecast lens",lens_ca:"Two months stand out from the usual pattern.",lens_cf:"The next six months, with the range widening further out.",sample:"Sample data for illustration, not real client numbers.",unusual:"Unusual",forecast:"Forecast",
  certh:"Certificates",certsub:"Courses and learning paths I have completed. Click a frame to read the certificate.",certverify:"Verify",certfull:"Full size",certall:"All",certpg:"Page",certview:"View certificate",certclose:"Close",certprev:"Previous",certnext:"Next",certadd:"Add a certificate",contacth:"Contact",availline:"Available for co-op: [dates]",c_email:"Email",c_phone:"Phone",c_wa:"WhatsApp",c_gh:"GitHub",c_li:"LinkedIn",c_cv:"CV",c_cvv:"Download my CV",unset:"Not added yet",dark:"Dark",light:"Light",other:"عربي"},
 ar:{name:"عبدالإله السلامة",contactnav:"تواصل",coop:"أدوّر فرصة تدريب تعاوني (Co-op) في تحليل الأعمال وإدارة المنتجات وإدارة المشاريع.",cooptop:"أدوّر فرصة تدريب تعاوني: تحليل الأعمال، إدارة المنتجات، إدارة المشاريع",cvh:"السيرة الذاتية",cvhint:"اضغط على مشروع أو شهادة عشان تفتحها.",cvdl:"حمّل ملف PDF",nav_about:"نبذة",nav_certs:"الشهادات",nav_projects:"المشاريع",nav_contact:"تواصل",ask:"منهو عبدالإله؟",headline:"طالب هندسة برمجيات في سنته الأخيرة، متخصص في التحول الرقمي.",
  about:"أبني البرامج، وأعرف وش تحتاج الأعمال منها.",
  status:"أدرس هندسة البرمجيات في جامعة الأمير سلطان (PSU)",statuss:"مسار التحول الرقمي، الرياض",club:"عضو في نادي هندسة البرمجيات بالجامعة، من سبتمبر 2024 إلى ديسمبر 2026",ilabel:"المجالات اللي تهمني",f1:"تحليل الأعمال",f2:"المنتجات",f3:"إدارة المشاريع",swipe:"مرّر لتحت",
  nav_intro:"نبذة",nav_tools:"نبذة",nav_more:"المشاريع",
  n_projects:"مشاريع",n_certs:"شهادة",cvtop:"سيرتي الذاتية",
  fname:"عبدالإله",lname:"السلامة",photoalt:"عبدالإله السلامة",
  degh:"الدرجة",dxh:"التحول الرقمي",dxab:"Digital transformation",dxmore:"وش يعني التحول الرقمي؟",
  dx1:"التحول الرقمي هو تغيير طريقة شغل المنشأة، والتقنية فيه وسيلة مو هدف. يبدأ من الأعمال نفسها: وش هو الشغل فعلاً، ووين يضيع الوقت أو المعلومة، وأي قرار ينتخذ بدون أدلة تكفي. والبرمجة تجي بعد هذا كله.",
  dx2:"ليش اخترت هذا المسار",
  dx3:"لأن الجزء اللي أستمتع فيه هو اللي قبل الكود: أقعد مع المشكلة إلى أن تتضح الفجوة، وبعدين أبني أصغر شي يسدها. والمسار يحط نمذجة العمليات وتحليل المتطلبات وتحليل الأنظمة جنب الهندسة، وهذا بالضبط الجمع اللي أبي أشتغل فيه.",
  dx4:"وين يبان في الموقع",
  dx5:"هذين المشروعين طلعوا من المسار:",
  dxclose:"إغلاق",
  cvbrief:"النسخة المختصرة",cvexpand:"اقرأ السيرة كاملة",cvcollapse:"اطوِها",
  cvtick:["هندسة برمجيات في جامعة الأمير سلطان، مسار التحول الرقمي","خمسة مشاريع، بمنظور الأعمال والمنظور التقني","16 شهادة في الذكاء الاصطناعي والسحابة والويب والأعمال","أدوّر تدريب تعاوني في تحليل الأعمال أو المنتجات أو المشاريع"],
  toolsh:"وش أبني فيه",toolsub:"كل أداة هنا استخدمتها في مشروع أو دورة تحت. واللون يقول في أي مشروع.",
  eduh:"الدراسة",eduwhere:"جامعة الأمير سلطان، الرياض",edudeg:"بكالوريوس هندسة البرمجيات، مسار التحول الرقمي",edudates:"يناير 2024 - التخرج المتوقع يوليو 2027",
  termleft:"abdulelah@portfolio",termright:"هندسة برمجيات · تحول رقمي",
  markerlabel:"المشاريع",dxopen:"عن هذا المسار",
  bridgeh:"حيث يلتقي الأعمال بالتقنية",bsub:"منظوران لكل مشروع.",bh_a:"حيث يلتقي",bh_biz:"الأعمال",bh_mid:"مع",bh_tech:"التقنية",bizl:"منظور الأعمال",techl:"المنظور التقني والبرمجة",magp:"شخصيتي",magi:"خارج العمل",tr_curious:"فضولي",tr_detail:"أهتم بالتفاصيل",tr_team:"أشتغل بروح الفريق",tr_calm:"هادي تحت الضغط",trd_curious:"",trd_detail:"",trd_team:"",trd_calm:"",workh:"مشاريع اشتغلت عليها",sp1:"المباريات",sp2:"المجموعات",sp3:"الإقصائيات",sp4:"الإحصاءات",pl1:"المشروع",pl2:"لصالح",pl3:"اللوحة",builtwith:"التقنيات المستخدمة",worksub:"لكل مشروع بطاقة. اضغط على اللي ورا، أو اسحب اللي قدّام.",stackh:"الأدوات",seamlabel:"اسحب لتمنح أحد الجانبين مساحة أكبر",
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
  certh:"الشهادات",certsub:"دورات ومسارات أنهيتها. اضغط على الشهادة عشان تشوفها.",certverify:"تحقق",certfull:"حجم كامل",certall:"الكل",certpg:"الصفحة",certview:"عرض الشهادة",certclose:"إغلاق",certprev:"السابقة",certnext:"التالية",certadd:"أضف شهادة",contacth:"تواصـــل معي",availline:"متاح للتدريب التعاوني: [التواريخ]",c_email:"البريد الإلكتروني",c_phone:"الهاتف",c_wa:"واتساب",c_gh:"GitHub",c_li:"LinkedIn",c_cv:"السيرة الذاتية",c_cvv:"حمّل سيرتي الذاتية",unset:"لم تُضف بعد",dark:"داكن",light:"فاتح",other:"English"}
};

/* ===== copy for the new layout (the older keys above stay: project texts, certificates, CV) ===== */
Object.assign(T.en,{
 cv_sumh:"Summary",cv_sum:"Senior software engineering student at Prince Sultan University, in the Digital Transformation track. I’m aiming for product and project management, and I bring problem-solving, clear communication and teamwork.",cv_exph:"Experience",cv_role:"Data Entry Operator",cv_when:"Jul – Sep 2019",cv_org:"Ministry of Hajj, Makkah",cv_numpre:"Up to",cv_numl:"entries a day",cv_text:"I organized and entered pilgrims’ records during the Hajj season, accurately and on time, so every record was complete and processing ran smoothly.",cert_count:"{n} certificates in {g} fields.",cert_hint:"Pick a folder, then tap a certificate to read it.",
 how_l:["Requirements gathering","Gap analysis","Weighing options in a scoring table","Project planning","UML modeling"],
 how_h:"How I work",
 plm_mine:["Assessed the systems Zamil uses today and where they fall short","Looked for technology that fits those gaps and could improve the product"],
 maal_h:"Ma'al: where a small business goes to feel safe",
 about:"I find what a business is missing, and I know what it takes to build it.",
 do_h:"The roles I'm after",do_add:"What my engineering background adds",
 do_ba_t:"Business Analyst",do_ba_w:"Turns what the business needs into clear requirements.",do_ba_x:"I know what code can and can't do, so the requirements I write are ones developers can actually build.",
 do_pr_t:"Product Manager",do_pr_w:"Decides what gets built, and what doesn't.",do_pr_x:"Digital transformation taught me to start from the business problem. Engineering lets me weigh what each feature really costs, with the developers and not around them.",
 do_pm_t:"Project Manager",do_pm_w:"Plans the work and keeps it moving.",do_pm_x:"Knowing how software is built helps me set realistic timelines and spot technical risk early.",
 c_wa_link:"Message me on WhatsApp",signoff:"Designed and built by Abdulelah. Thanks for scrolling all the way down.",
 bookhint:"Pick up a notebook to switch project",br_biz:"Business needs",br_bizx:"goals, processes, people",br_code:"Code & apps",br_codex:"data, systems, software",cvhint:"From my CV: the parts the rest of this page does not cover.",
 whyh:"Why I chose the Digital Transformation track",whyq:"The part I enjoy is the part *before* the code.",whyx:"Sitting with the problem until the gap is clear, then building the smallest thing that closes it. The track puts process modelling, requirements and systems analysis next to the engineering, which is the pairing I want to work in.",
 toolsh:"Tools I've worked with",prog_lbl:"of the degree done",edustart:"Jan 2024",eduend:"Jul 2027",certpick:"Certificate fields",
 nav_about:"About",nav_do:"What I do",nav_build:"Build",nav_projects:"Projects",nav_edu:"Education",nav_contact:"Contact",
 ask:"Who is Abdulelah?",sticker:"Open to co‑op",swipe:"Scroll down",
 fl_study:"Studying",fl_track:"Track",fl_club:"Club",fl_where:"Based in",fl_lang:"Languages",
 v_study:"Software Engineering, Prince Sultan University",v_track:"Digital Transformation",v_club:"Software Engineering Club, Sep 2024 to Dec 2026",v_where:"Riyadh, Saudi Arabia",v_lang:"Arabic (native), English (fluent)",
 toolsub:"Tools from my projects and courses.",
 workh:"Projects",worksub:"Five projects. Each one has a business view and a tech view.",explore:"Explore the projects",
 open:"Open project",back:"Back to projects",nextp:"Next project",pmarklabel:"Choose a project",
 eduh:"Education",degh:"Degree",certh:"Certificates",certsub:"Courses and learning paths I have completed. Tap one to read it.",
 dxk:"Digital transformation",dxt:"Digital transformation",dxdef:"Changing how an organisation works, with technology as the means rather than the point.",
 dxs1_t:"Understand the business",dxs1_x:"Where the work really loses time or information.",
 dxs2_t:"Redesign the process",dxs2_x:"Decide what should change before anything is built.",
 dxs3_t:"Build the technology",dxs3_x:"Software comes last, as the means.",
 dxfoot:"The track I study at PSU",
 contacth:"Contact",cvh:"CV",cvdl:"Download PDF"
});
/* ===== wording round 2 (English): plainer lines, replacing only the keys listed here =====
   Technical facts checked against the projects' code on 2026-12-15. Where the code differed, the code's value is used:
   tv_maal "Trust" (35 evaluation scripts; the number check is a script, not part of the build) and tv_cem
   "Data model" and "Decisions" (ten tables; the duplicate check-in is flagged, not refused). */
Object.assign(T.en,{
 ask:"Hi, I'm",
 nav_do:"Roles",
 nav_build:"Tools",
 nav_tools:"Tools",
 prog_lbl:"of my degree done",
 do_pr_t:"Product manager",
 do_pm_t:"Project manager",
 do_ba_t:"Business analyst",
 do_pr_x:"My track taught me to start from the business problem. As an engineer, I can talk with developers about what each feature really costs.",
 do_pm_x:"I've taken a project from requirements to a working app, so I know where software timelines slip.",
 do_ba_x:"I've built software myself, so the requirements I write are ones developers can build.",
 how_l:["Gathering requirements", "Finding the gaps in a process", "Comparing options in a scoring table", "Planning projects", "UML diagrams"],
 whyh:"Why I chose Digital Transformation",
 whyq:"I enjoy the work that comes *before* the code.",
 whyx:"I like staying with a problem until I can see exactly what's missing, then building the smallest thing that fixes it. My track teaches process modeling, requirements and systems analysis alongside software engineering, and I want a job that uses both.",
 techl:"Tech view",
 br_code:"Software",
 br_bizx:"what the business is trying to fix",
 br_codex:"the software that fixes it",
 worksub:"For each project you can read the business side, the tech side, or both.",
 bookhint:"Tap a notebook to switch projects",
 more:"Background",
 tab_mine:"My part",
 tab_lens:"Try it",
 lens_a:"Unusual transactions",
 lens_f:"Cash forecast",
 lens_ca:"Two months don't fit the usual pattern.",
 lens_cf:"The next six months. The further out, the wider the range.",
 sample:"Made-up numbers, for illustration only.",
 bv_maal:[["The name", "In Arabic, ma'al is the place you turn to when you need to feel safe. For a small business owner, not knowing where the money is heading is the opposite of safe."], ["The problem", "A small business that wants a loan often has bank transactions but no credit history, so a lender has nothing to score it on."], ["Who has it", "The owner, who can't tell whether the business is healthy or where it's heading, and the lender, who has no score to rely on."], ["What people use now", "A bank app shows the numbers but doesn't explain them. Cash flow, unusual charges and Zakat each sit in a different tool, so nobody sees the whole picture."], ["The idea", "Ma'al reads a business's own transactions once and builds a single profile of 71 measures. Five parts look at that same profile: credit, forecast, unusual transactions, Sharia screening and Zakat. When there isn't enough data, Ma'al says so instead of guessing."]],
 tv_maal:[["Models", "Python 3.13 with pandas and scikit-learn. Credit: L2 logistic regression, which beat XGBoost. Unusual transactions: Isolation Forest. Forecast: a naive baseline (naive90), which beat Prophet and ARIMA."], ["Data and API", "A DuckDB store and a FastAPI API with 10 routes, API-key auth and rate limiting."], ["Trust", "Every response carries a SHA-256 receipt, and a verifier re-runs any saved decision byte for byte. 35 evaluation scripts check the results, and a check script fails if a quoted figure no longer matches its source."], ["Frontend", "Next.js 16, React 19, TypeScript and Tailwind 4, with Arabic and English routes. Tested with Vitest, Playwright and axe accessibility checks."]],
 bv_plm:[["The problem", "Zamil's chillers had three blind spots. Records for each model were scattered. Once a chiller was installed, the company lost track of how it was doing. And nobody could see one unit's full story from start to finish."], ["Who has it", "Zamil, which builds 35 chiller sizes and can't follow a single unit across its life."], ["What people use now", "Zamil already has good systems for design, manufacturing and customer service, but they don't share information with each other."], ["The idea", "Give every chiller one digital record, linked by its serial number and built on the systems Zamil already uses. Test it first on 10 chillers at 2 sites, only reading data, before changing anything."], ["The decision", "We compared five ideas against these gaps in a scoring table and picked the one that scored highest."]],
 tv_plm:[["Systems mapped", "PTC Creo and Windchill+, Oracle Fusion Cloud ERP and MES, Incorta analytics, Genesys Cloud CX, the ASY controller (BACnet, Modbus, GSM) and a ThingWorx proof of concept."], ["The plan", "Keep the systems Zamil has and link them through each chiller's serial number, from design to service."], ["The decision", "We scored five ideas in a weighted decision matrix. The winner, a digital record for each chiller (a lifecycle twin), scored 3.80 out of 5."]],
 afc_w:"The 2027 Asian Cup is in Saudi Arabia, so I built a site for it that looks Saudi. Each visit uses the style of a different region, such as Najd, the Hejaz, Asir or Al-Ahsa. It runs on the engine from my World Cup site, so a new tournament only needs a new folder of data.",
 afc_who:"Football fans in Saudi Arabia following the Asian Cup.",
 afc_more:"You can follow your team from the group table to the final, and get a phone alert when they score. It only marks a team as qualified once it's certain, and it never shows a score it hasn't confirmed.",
 afc_mine:["Came up with the idea, the design and how the system works", "Led the build, with an AI coding agent that questioned my ideas and wrote the code", "Put it live on GitHub Pages"],
 bv_afc:[["The problem", "Fans follow the Asian Cup on general score apps. Those apps treat every league the same way, so nothing about them feels like this tournament."], ["Who has it", "Saudi fans following a tournament played in their own country."], ["What people use now", "Big score apps built for every league at once, with data feeds that are often messy."], ["The idea", "A site just for this tournament, with a different Saudi regional style each visit and only scores it has confirmed. The engine stays general, so the next tournament is just a new folder."]],
 tv_afc:[["Stack", "Plain JavaScript (ES modules) and CSS, with no libraries and no build step, hosted on GitHub Pages. GitHub Actions runs the tests with the Node test runner, then deploys."], ["Push alerts", "Goal alerts come from a Cloudflare Worker that uses the Web Push standard with VAPID keys, written without libraries."], ["One engine", "Each tournament's facts sit in one folder of JSON files. The same engine runs my World Cup 2026 site."]],
 wc_w:"I built this during the 2026 World Cup to learn how a live website works. It started as a match schedule and grew into an app for the whole tournament. It's my first step toward 2034, when Saudi Arabia hosts the World Cup.",
 wc_who:"Anyone following the 2026 World Cup, football fan or not.",
 wc_more:"I added one piece at a time: a live countdown, then live scores, then the whole tournament. Next I want to build on it for 2030, and by 2034 cover everything a fan needs, from the scores to the stadiums and how to get there.",
 wc_mine:["Came up with the idea, the design and how the system works", "Led the rebuild, with an AI coding agent that questioned my ideas and wrote the code", "Tested it with a football fan, someone who doesn't follow football and someone new to technology, then changed it based on what they told me"],
 bv_wc:[["The problem", "The free match data ran late, mixed up player names and left out things fans ask about, like which keepers kept a clean sheet."], ["Who has it", "Anyone following the tournament, whether they follow football closely or not."], ["What people use now", "Sites that pass the free feed straight through, so fans see every late score and wrong name."], ["The idea", "Keep the site's own match clock, check names against the lineups, and work out the missing stats. Archive the finished tournament so the site keeps working after the feed is gone, and reuse the engine for the Asian Cup."]],
 tv_wc:[["Stack", "Same as my Asian Cup site: plain JavaScript (ES modules) and CSS, no libraries, no build step, on GitHub Pages, tested with the Node test runner."], ["Data", "Two Cloudflare Workers keep the data provider's API key off the page. The site works out the knockout bracket itself, and I tested it against FIFA's published Round of 32. It keeps its own match clock and counts clean sheets, which no data source offered."]],
 cem_who:"Students and staff who run events at PSU, and the students who go to them.",
 bv_cem:[["The problem", "Events at PSU are announced through WhatsApp groups, email and social media, with no single place to see what's on. Students miss events they would have gone to."], ["Who has it", "Students who miss events they care about, and organizers who can't tell whether their audience is being reached."], ["What people use now", "General event tools are made for public, ticketed events, with a seller and a buyer. On campus, the same student can attend one event and run the next. Everyone is already in the university's records, and the event history needs to last past one semester."], ["The idea", "Put every event in one place. Students and faculty register there and get a personal QR code, which they show at the door, so the organizer sees who came and who didn't, and events with limited seats can't be overbooked."]],
 tv_cem:[["Stack", "Node with Express 5, a Supabase PostgreSQL database, and plain HTML, CSS and JavaScript pages served as static files. No build step."], ["Data model", "Ten tables: User with student, faculty, event organizer and admin as subtypes, then Event, registration, saved events, attendance and feedback. Each role has its own table instead of a role column, so it only stores the fields it needs."], ["The API", "Five routers, one per feature, with ten queries each. Five are plain reads and writes. The other five answer real questions, such as the attendance rate per event, who registered but never came, and which events are running out of room."], ["Decisions", "Supabase's relationship cache wasn't set up, so the API does the joins itself: it fetches both tables and merges them by id. A check-in query flags a registration that's already checked in, so nobody is counted twice, and new events get their id from the API instead of the database."]],
 certsub:"Courses I've finished, grouped by field.",
 cert_hint:"Pick a field, then tap a certificate to see it.",
 cvdl:"Download my CV (PDF)",
 signoff:"Designed and built by Abdulelah."
});
/* How I work, round 3: about me as a person, drafted from the Claude Duet profile (16 Dec). Draft copy, not approved.
   how_a is the principles line, how_p the points as [lead, line]. Arabic falls back to English until it is written. */
Object.assign(T.en,{
  how_a:"Everything in this world comes and goes, except principles, المبادئ. I don't cut corners on mine. Some courses get less of my time, never a lower standard.",
  how_p:[
    ["I get it done.","Teammates call me strict and effective. Done means every item in the brief is met, and I'd accept the work myself."],
    ["I pick last.","When I end up leading, I split the work equally, let everyone choose, and take what's left."],
    ["I don't guess.","A small spark pulls me in. I break things to learn them, analyse before I try a fix, and test everything, AI output included."],
    ["Strict, not stubborn.","When someone criticises my work, I ask what's lacking and why. I go to people with more experience for advice."]
  ]
});
/* Arabic draft of the same, not approved yet */
Object.assign(T.ar,{
  how_h:"كيف أشتغل",
  how_a:"كل شي في هالدنيا يروح ويجي، إلا المبادئ. ما أتنازل عن معاييري. بعض المواد تاخذ مني وقت أقل، بس المستوى نفسه.",
  how_p:[
    ["أخلّص الشغل.","زملائي يقولون عني صارم وفعّال. الشغل يخلص لما يتحقق كل بند في المطلوب، وأكون أنا راضي عنه."],
    ["آخذ آخر شي.","لما ألقى نفسي القائد، أقسّم الشغل بالتساوي، وأخلي الكل يختار، وآخذ اللي يبقى."],
    ["ما أخمّن.","شرارة صغيرة تشدني. أتعلم الشي لما أفككه، أحلل قبل ما أجرب أي حل، وأختبر كل شي، حتى مخرجات الذكاء الاصطناعي."],
    ["صارم، مو عنيد.","إذا أحد انتقد شغلي، أسأله وش الناقص وليش. وأستشير اللي عندهم خبرة أكثر مني."]
  ]
});
Object.assign(T.ar,{
 cv_sumh:"نبذة عني",cv_sum:"طالب هندسة برمجيات في سنتي الأخيرة بجامعة الأمير سلطان، في مسار التحول الرقمي. أطمح لإدارة المنتجات وإدارة المشاريع، وأتميّز بحل المشكلات والتواصل الواضح والعمل مع الفريق.",cv_exph:"الخبرة",cv_role:"مدخل بيانات",cv_when:"يوليو – سبتمبر 2019",cv_org:"وزارة الحج، مكة المكرمة",cv_numpre:"حتى",cv_numl:"إدخال في اليوم",cv_text:"نظّمت بيانات الحجاج وأدخلتها خلال موسم الحج بدقة وفي وقتها، عشان يكون كل سجل مكتمل وتمشي الإجراءات بسلاسة.",cert_count:"{n} شهادة في {g} مجالات.",cert_hint:"اختر مجلد، وبعدين اضغط على الشهادة عشان تقراها.",
 about:"أتكلم اللغتين: لغة الأعمال ولغة الكود.",
 do_h:"الأدوار اللي أطمح لهـــا",do_add:"وش تضيف هندسة البرمجيات والتحول الرقمي",
 do_ba_t:"محلل أعمال",do_ba_w:"يحوّل احتياج الأعمال إلى متطلبات واضحة.",do_ba_x:"أعرف وش يقدر الكود يسوي ووش ما يقدر، فالمتطلبات اللي أكتبها يقدر المطورون يبنونها فعلاً.",
 do_pr_t:"مدير منتج",do_pr_w:"يقرر وش ينبني ووش ما ينبني.",do_pr_x:"التحول الرقمي يخليني أبدأ من مشكلة الأعمال، والهندسة تخليني أقدّر تكلفة كل ميزة مع المطورين، مو بعيد عنهم.",
 do_pm_t:"مدير مشاريع",do_pm_w:"يخطط الشغل ويخليه يمشي.",do_pm_x:"معرفتي بطريقة بناء البرمجيات تساعدني أحط جداول زمنية واقعية وألقط المخاطر التقنية بدري.",
 c_wa_link:"راسلني على واتساب",signoff:"صممته وبنيته بنفسي. شكراً إنك وصلت لآخر الصفحة.",
 bookhint:"اختر دفتر عشان تنتقل لمشروع ثاني",br_biz:"احتياج الأعمال",br_bizx:"الأهداف، العمليات، الناس",br_code:"الكود والتطبيقات",br_codex:"البيانات، الأنظمة، البرمجيات",cvhint:"من سيرتي الذاتية: الأشياء اللي ما ذكرتها في باقي الصفحة.",
 whyh:"ليش اخترت مسار التحول الرقمي",whyq:"الجزء اللي أستمتع فيه هو اللي *قبل* الكود.",whyx:"أقعد مع المشكلة إلى أن تتضح الفجوة، وبعدين أبني أصغر شي يسدها. والمسار يحط نمذجة العمليات وتحليل المتطلبات وتحليل الأنظمة جنب الهندسة، وهذا بالضبط الجمع اللي أبي أشتغل فيه.",
 toolsh:"خبرتي في",prog_lbl:"من الدرجة خلّصتها",edustart:"يناير 2024",eduend:"يوليو 2027",certpick:"مجالات الشهادات",
 nav_about:"نبذة",nav_do:"وش أسوي",nav_build:"أدواتي",nav_projects:"المشاريع",nav_edu:"الدراسة",nav_contact:"تواصل",
 ask:"منهو عبدالإله؟",sticker:"أدوّر تدريب تعاوني",swipe:"مرّر لتحت",
 fl_study:"أدرس",fl_track:"المسار",fl_club:"النادي",fl_where:"أسكن في",fl_lang:"اللغات",
 v_study:"هندسة البرمجيات، جامعة الأمير سلطان",v_track:"التحول الرقمي",v_club:"نادي هندسة البرمجيات، من سبتمبر 2024 إلى ديسمبر 2026",v_where:"الرياض، السعودية",v_lang:"العربية (لغتي الأم)، والإنجليزية (بطلاقة)",
 toolsub:"أدوات من مشاريعي ودوراتي.",
 workh:"المشـــاريع",worksub:"خمسة مشاريع. لكل مشروع منظور أعمال ومنظور تقني.",explore:"استكشف المشاريع",
 open:"افتح المشروع",back:"الرجوع للمشاريع",nextp:"المشروع التالي",pmarklabel:"اختر مشروع",
 eduh:"الدراسة",degh:"الدرجة",certh:"الشهادات",certsub:"دورات ومسارات أنهيتها. اضغط على أي وحدة عشان تقراها.",
 dxk:"Digital transformation",dxt:"التحول الرقمي",dxdef:"تغيير طريقة عمل المنشأة، والتقنية فيه وسيلة مو هدف.",
 dxs1_t:"افهم الأعمال",dxs1_x:"وين يضيع الشغل الوقت أو المعلومة فعلاً.",
 dxs2_t:"أعد تصميم العملية",dxs2_x:"قرر وش لازم يتغيّر قبل لا تبني أي شي.",
 dxs3_t:"ابنِ التقنية",dxs3_x:"البرمجة تجي أخيراً، وسيلة مو غاية.",
 dxfoot:"المسار اللي أدرسه في PSU",
 contacth:"تواصـــل معي",cvh:"السيرة الذاتية",cvdl:"حمّل ملف PDF"
});

/* ===== round 4 (18 Dec): the user's page notes. Later keys win, so this block sits last. ===== */
Object.assign(T.en,{
  headline:"Senior software engineering student in the Digital Transformation track.",
  do_h:"Roles I want to explore",do_mid:"Engineering",
  toolsh:"Tools I've explored and learned",
  ed_start:"Started",ed_grad:"Expected graduation",
  dx_bh:"Digital transformation is more than going digital",
  dx_l:[["Digitisation","Paper becomes data."],["Digitalisation","A process runs on software."],["Digital transformation","The business changes how it works and serves people. Technology is the means, not the point."]],
  cert_count:"{n} certificates acquired in {g} different fields.",
  cv_sum:"I'm a senior software engineering student at Prince Sultan University, in the Digital Transformation track. I start from the business problem and work out exactly what's missing. I've built software myself, so the requirements and plans I write are ones a team can deliver. Teammates call me strict and effective: I split the work fairly, test everything, and finish what I start.",
  cv_facts:["Riyadh, Saudi Arabia","Arabic and English","Graduating July 2027"],
  whyh:"Why I chose Digital Transformation",
  dt_k:"What digital transformation means",dt_h:"More than going digital",
  dt_sub:"One example at three levels: a small shop applying for a loan.",dt_changes:"What changes",
  dt_l:[["Digitisation","The format","The bank scans the shop's paper statements into PDFs. The process stays the same, now on a screen."],["Digitalisation","The process","The application moves online and the statements upload in one step. It's faster, but the bank still decides the old way."],["Digital transformation","The business","The lender reads the shop's own transactions and answers in minutes, even with no credit history. Shops it used to turn away can now borrow."]],
  dt_ill:["Bank statement","PDF","Loan application","Upload statements","Submit","Score","Approved in minutes"],
  dt_def:"Digital transformation is *a continuous process* of bringing new technology into how an organisation works, to *improve the experience* of the people it serves (customers, employees and partners) and *get more* from everything it does.",
  dt_steps:[["Understand","Find what customers, employees and partners struggle with, and what it costs."],["Choose","Pick the technology that closes that gap, not just the newest one."],["Implement","Change the process and train the people, so the technology actually gets used."],["Measure","Check the outcome: faster service, lower cost, happier people."]],
  dt_loop:"Then it starts again. Needs change and technology moves on, so the work never really ends.",
  cert_all:"All",
  ro_done:"Where I've practised it",ro_pr_q:"Why",ro_pm_q:"When",ro_ba_q:"What",ro_open:"Open the project",
  ro_pr_e:"Ma'al: one platform for small-business owners and lenders, built from five parts: credit, forecast, unusual transactions, Sharia screening and Zakat.",
  ro_pm_e:"Smart Campus Event Management: I led the requirements and design, then took it with my team through architecture, the build and testing.",
  ro_ba_e:"A lifecycle analysis of Zamil's ASY chillers: I mapped their systems, found three gaps, and scored five concepts in a weighted decision matrix."
});
Object.assign(T.ar,{
  headline:"طالب هندسة برمجيات في سنتي الأخيرة، في مسار التحول الرقمي.",
  do_h:"أدوار أتطلع أخوضها",do_mid:"الهندسة",
  toolsh:"أدوات جربتها وتعلمتها",
  ed_start:"البداية",ed_grad:"التخرج المتوقع",
  dx_bh:"التحول الرقمي أكبر من الرقمنة",
  dx_l:[["الرقمنة","الورق يصير بيانات."],["الأتمتة الرقمية","العملية تمشي على برنامج."],["التحول الرقمي","المنشأة تغيّر طريقة شغلها وخدمتها للناس، والتقنية وسيلة مو هدف."]],
  cert_count:"{n} شهادة حصلت عليها في {g} مجالات مختلفة.",
  cv_sum:"طالب هندسة برمجيات في سنتي الأخيرة بجامعة الأمير سلطان، في مسار التحول الرقمي. أبدأ من مشكلة العمل وأحدد وش الناقص بالضبط. وبما إني بنيت برامج بنفسي، المتطلبات والخطط اللي أكتبها يقدر الفريق ينفذها. زملائي يقولون عني صارم وفعّال: أقسّم الشغل بعدل، وأختبر كل شي، وأخلّص اللي أبدأه.",
  cv_facts:["الرياض، السعودية","العربية والإنجليزية","التخرج يوليو 2027"],
  whyh:"ليش اخترت مسار التحول الرقمي",
  dt_k:"وش يعني التحول الرقمي",dt_h:"أكبر من مجرد الرقمنة",
  dt_sub:"مثال واحد بثلاث مستويات: محل صغير يطلب قرض.",dt_changes:"وش يتغير",
  dt_l:[["الرقمنة","الشكل","البنك يمسح كشوفات المحل الورقية ويحفظها PDF. نفس الإجراء، بس على الشاشة."],["الأتمتة الرقمية","الإجراء","الطلب يصير أونلاين والكشوفات تنرفع بخطوة وحدة. أسرع، بس البنك يقرر بنفس الطريقة القديمة."],["التحول الرقمي","طريقة العمل","المقرض يقرأ عمليات المحل نفسها ويرد خلال دقايق، حتى لو ما عنده تاريخ ائتماني. محلات كان يرفضها صارت تقدر تقترض."]],
  dt_ill:["كشف حساب","PDF","طلب قرض","ارفع الكشوفات","إرسال","التقييم","موافقة خلال دقايق"],
  dt_def:"التحول الرقمي *عملية مستمرة* لإدخال تقنيات جديدة في طريقة عمل المنشأة، عشان *تتحسن تجربة* كل من تخدمهم (العملاء والموظفين والشركاء) و*تزيد المكاسب* من كل شي تسويه.",
  dt_steps:[["افهم","وش يعاني منه العملاء والموظفين والشركاء، وكم يكلّف."],["اختر","التقنية اللي تسد الفجوة، مو بس الأحدث."],["طبّق","غيّر الإجراء ودرّب الناس، عشان التقنية تنستخدم فعلاً."],["قِس","تابع النتيجة: خدمة أسرع، تكلفة أقل، ورضا أعلى."]],
  dt_loop:"وبعدها تبدأ من جديد. الاحتياجات تتغير والتقنية تتطور، فالشغل ما يخلص.",
  cert_all:"الكل",
  ro_done:"وين جربته",ro_pr_q:"ليش",ro_pm_q:"متى",ro_ba_q:"وش",ro_open:"افتح المشروع",
  ro_pr_e:"مآل: منصة وحدة لأصحاب المنشآت الصغيرة والمقرضين، من خمسة أجزاء: الائتمان، والتوقعات، والعمليات غير المعتادة، والفحص الشرعي، والزكاة.",
  ro_pm_e:"منصة فعاليات الجامعة: قدت المتطلبات والتصميم، وبعدها كملت مع فريقي المعمارية والبناء والاختبار.",
  ro_ba_e:"تحليل دورة حياة مبردات ASY من زامل: رسمت أنظمتهم، وحددت ثلاث فجوات، وقيّمت خمسة مفاهيم في مصفوفة قرار موزونة."
});

/* ===== Copy round 8 (18 Dec): main-page rewrite with the copywriting, humanizer and ux-araby skills.
   Voice: ui-kitchen/writing/voice-abdulelah.md. Facts and numbers unchanged. Lines the user set himself are kept.
   Arabic: plain MSA on recruiter-facing parts (roles, education, projects, summary); light Najdi stays on the personal blocks. ===== */
Object.assign(T.en,{
  how_a:"Everything in this world comes and goes except principles, المبادئ. I don't cut corners on mine. Some courses get less of my time. None get a lower standard.",
  how_p:[
    ["I get it done.","Teammates call me strict and effective. I call it done when the work meets every item in the brief and I'd accept it myself."],
    ["I pick last.","When I end up leading, I split the work equally, let everyone choose their part, and take what's left."],
    ["I don't guess.","A small spark is enough to pull me into something new. I learn by breaking things, I analyse a problem before I try a fix, and I test everything, including what AI gives me."],
    ["Strict, not stubborn.","When someone criticises my work, I ask what's missing and why. When I'm unsure, I ask people with more experience."]
  ],
  do_ba_w:"Turns what the business needs into requirements a team can build.",
  do_ba_x:"I've built software myself, so I write requirements in terms developers can build from.",
  do_pr_w:"Decides what gets built and what doesn't.",
  do_pr_x:"My track trained me to start from the business problem, and as an engineer I can work out with developers what each feature costs.",
  do_pm_x:"I've taken a project from requirements to a working app, so I know where software timelines slip.",
  ro_ba_e:"Lifecycle analysis of Zamil's ASY chillers: I mapped their systems, found three gaps and scored five concepts in a weighted decision matrix.",
  dt_def:"Digital transformation is *a continuous process*. An organisation keeps bringing new technology into how it works, to *improve the experience* of the people it serves (customers, employees and partners) and to *get more out of* what it does.",
  dt_steps:[["Understand","Find what customers, employees and partners struggle with, and what it costs them."],["Choose","Pick the technology that fixes that problem, even if it isn't the newest."],["Roll out","Change the process and train the people, so they use the technology."],["Measure","Check whether service got faster, costs fell and people are happier."]],
  dt_loop:"Then the cycle starts again, because needs change and new technology keeps arriving.",
  plm_t:"Lifecycle analysis of Zamil's ASY chillers",
  afc_t:"Live scores for the AFC Asian Cup 2027 in Saudi Arabia",
  wc_t:"Live World Cup 2026 scores, my first step toward 2034",
  cv_sum:"I'm a senior software engineering student at Prince Sultan University, in the Digital Transformation track. I start from the business problem and find exactly what's missing. I've built software myself, so a team can deliver the requirements and plans I write. Teammates call me strict and effective. I split the work fairly, test everything and finish what I start."
});
Object.assign(T.ar,{
  sticker:"متاح للتدريب التعاوني",
  do_h:"أدوار أتطلع إلى خوضها",
  do_add:"ما تضيفه خلفيتي الهندسية",
  do_ba_w:"يحوّل احتياجات العمل إلى متطلبات يستطيع الفريق بناءها.",
  do_ba_x:"بنيت برمجيات بنفسي، لذلك أكتب المتطلبات بطريقة يستطيع المطورون البناء عليها.",
  do_pr_w:"يقرر ما يُبنى وما لا يُبنى.",
  do_pr_x:"تعلّمت في مساري أن أبدأ من مشكلة العمل، وبخلفيتي الهندسية أحسب مع المطورين تكلفة كل ميزة.",
  do_pm_w:"يخطط العمل ويحافظ على سيره.",
  do_pm_x:"نقلت مشروعًا من المتطلبات إلى تطبيق يعمل، لذلك أعرف أين تتأخر جداول البرمجيات.",
  ro_done:"أين طبّقته",
  ro_ba_q:"ماذا",ro_pr_q:"لماذا",ro_pm_q:"متى",
  ro_ba_e:"تحليل دورة حياة مبردات ASY من الزامل: رسمت خريطة أنظمتهم، وحددت ثلاث فجوات، وقيّمت خمسة مفاهيم في مصفوفة قرار موزونة.",
  ro_pr_e:"مآل: منصة واحدة لأصحاب المنشآت الصغيرة والمقرضين، من خمسة أجزاء: الائتمان، والتوقعات، والعمليات غير المعتادة، والفحص الشرعي، والزكاة.",
  ro_pm_e:"منصة فعاليات الجامعة: قدت المتطلبات والتصميم، ثم أكملت مع فريقي المعمارية والبناء والاختبار.",
  eduh:"التعليم",ed_start:"بدأت",
  whyh:"لماذا اخترت مسار التحول الرقمي",
  whyq:"أستمتع بالعمل الذي يأتي *قبل* كتابة الكود.",
  whyx:"أحب أن أبقى مع المشكلة حتى أرى بالضبط ما ينقصها، ثم أبني أصغر حل يسدها. يجمع مساري بين نمذجة العمليات وتحليل المتطلبات وتحليل الأنظمة وهندسة البرمجيات، وأبحث عن عمل يستخدم الجانبين.",
  dt_k:"ما معنى التحول الرقمي",
  dt_def:"التحول الرقمي *عملية مستمرة* تُدخل فيها المنشأة تقنيات جديدة إلى طريقة عملها، *لتحسين تجربة* من تخدمهم من عملاء وموظفين وشركاء، و*لتحقيق أكبر عائد* من عملها.",
  dt_steps:[["افهم","ما يعانيه العملاء والموظفون والشركاء، وكم يكلّفهم ذلك."],["اختر","التقنية التي تسد الفجوة، حتى لو لم تكن الأحدث."],["طبّق","غيّر الإجراء ودرّب الفريق، حتى يستخدم الناس التقنية."],["قِس","هل أصبحت الخدمة أسرع، والتكلفة أقل، والناس أكثر رضا؟"]],
  dt_loop:"ثم تبدأ الدورة من جديد، لأن الاحتياجات تتغير والتقنيات الجديدة لا تتوقف.",
  cert_count:"حصلت على {n} شهادة في {g} مجالات مختلفة.",
  techv:"المنظور التقني",
  maal_t:"فحص الصحة المالية للمنشآت الصغيرة",
  plm_t:"تحليل دورة حياة مبردات ASY من الزامل",
  afc_t:"نتائج كأس آسيا 2027 في السعودية مباشرة",
  wc_t:"نتائج كأس العالم 2026 مباشرة، أول خطوة نحو 2034",
  cv_sum:"طالب هندسة برمجيات في سنتي الأخيرة بجامعة الأمير سلطان، في مسار التحول الرقمي. أبدأ من مشكلة العمل وأحدد ما ينقص بالضبط. بنيت برمجيات بنفسي، لذلك يستطيع الفريق تنفيذ المتطلبات والخطط التي أكتبها. يصفني زملائي بالصرامة والفاعلية: أوزّع العمل بعدل، وأختبر كل شيء، وأُنهي ما أبدأه.",
  cv_facts:["الرياض، السعودية","العربية والإنجليزية","أتخرج في يوليو 2027"],
  cvdl:"حمّل سيرتي الذاتية (PDF)",
  swipe:"مرّر للأسفل"
});

/* Copy round 8, board notes (business view). Both languages now carry the same facts; the Campus Events QR claim is
   dropped because the QR code is not in the code; Arabic moves to plain MSA because recruiters read these cards. */
Object.assign(T.en,{
  bv_maal:[["The name","In Arabic, ma'al is the place you turn to when you need to feel safe. For a small business owner, not knowing where the money is going is the opposite of safe."],
    ["The problem","A small business that wants a loan often has bank transactions but no credit history, so a lender has nothing to score it on."],
    ["Who has it","The owner, who can't tell how the business is doing or where it's heading, and the lender, who has no score to rely on."],
    ["What people use now","A bank app shows the numbers but doesn't explain them. Cash flow, unusual charges and Zakat are each in a different tool, so nobody sees the whole picture."],
    ["The idea","Ma'al reads a business's own transactions once and builds one profile of 71 measures. Credit, forecast, unusual transactions, Sharia screening and Zakat all read that same profile. When there isn't enough data, Ma'al says so instead of guessing."]],
  bv_plm:[["The problem","Zamil's ASY chillers had three gaps. Each model's records were spread across systems, Zamil lost track of a chiller after installation, and nobody could follow one unit from start to finish."],
    ["Who has it","Zamil, which builds 35 chiller sizes, from 50 to 590 tons, and can't follow one unit across its life."],
    ["What people use now","Zamil already runs good systems for design, manufacturing and customer service, but they don't share information with each other."],
    ["The idea","Give every chiller one lifecycle record, linked by its serial number and fed by the systems Zamil already uses. Start with a read-only trial on 10 chillers at 2 sites before changing anything."],
    ["The decision","We scored five concepts against these gaps in a weighted decision matrix. The fifth scored highest, 3.80 out of 5."]],
  bv_afc:[["The problem","The Asian Cup comes to Saudi Arabia in January 2027, with 24 teams and 51 matches. Most score apps are English-first, show the wrong kick-off times and look the same for every tournament."],
    ["Who has it","Saudi fans following the tournament in Arabic."],
    ["What people use now","Big score apps built for every league at once, on data feeds that are often messy."],
    ["The idea","A site built Arabic-first and right to left, on Makkah time, with a different Saudi regional style each visit and goal alerts. It only says a team has qualified once that's confirmed, and it never makes up a score. The engine isn't tied to one tournament, so the next one is a new folder."]],
  bv_wc:[["The problem","The free match data ran late, mixed up player names and left out what fans ask about, like which keepers kept a clean sheet. My first version was one 5,000-line file I wrote during the tournament, and its data source would disappear once the tournament ended."],
    ["Who has it","Anyone following the 2026 World Cup. I tested it with a football expert, someone who doesn't follow football and someone who isn't technical."],
    ["What people use now","Sites that pass the free feed straight through, so fans see every late score and wrong name."],
    ["The idea","Keep the site's own match clock, check names against the lineups and work out the missing stats. Archive the finished tournament so the site keeps working after the feed is gone, and reuse the engine. AFC2027 runs on it."]],
  bv_cem:[["The problem","Events at PSU are announced through WhatsApp groups, email and social media, and nothing shows everything that's on in one place. Students miss events they would have gone to."],
    ["Who has it","Organizers, who track attendance by hand and don't keep a record after the semester, and students, who register in one place and sign in at another."],
    ["What people use now","General event tools are made for public, ticketed events with a seller and a buyer. On campus, the same student attends one event and runs the next, everyone is already in the university's records, and the event history has to last past one semester."],
    ["The idea","Treat each event as one record instead of three separate lists. Registration, attendance and feedback all hang on the same event and the same person, so an organizer can see who registered and who came, along with their feedback. The record stays after the semester ends."]]
});
Object.assign(T.ar,{
  bv_maal:[["الاسم","«مآل» هو المكان الذي تلجأ إليه حين تحتاج إلى الأمان. وصاحب المنشأة الذي لا يعرف إلى أين تتجه أمواله بعيد عن الأمان."],
    ["الفجوة","المنشأة الصغيرة التي تطلب تمويلًا تملك غالبًا حركة معاملات في حسابها البنكي، لكنها لا تملك تاريخًا ائتمانيًا، فلا يجد المموّل ما يقيّمها عليه."],
    ["من المتأثر","صاحب المنشأة، الذي يحتاج إلى فهم كل قرار يخص منشأته، والمموّل، الذي يقرر دون تقييم يعتمد عليه."],
    ["لماذا لا تكفي الحلول الحالية","التدفق النقدي والعمليات غير المعتادة والزكاة مشكلة بيانات واحدة، لكن لكل منها أداة منفصلة ترى جزءًا من الصورة. وأي قرار يجب أن يوافق الشريعة وأن يُشرح لصاحب المنشأة."],
    ["الفكرة","نعامل معاملات المنشأة نفسها كأنها تاريخها الائتماني: نبني منها ملفًا واحدًا من 71 مقياسًا، وتقرؤه خمسة أجزاء: الائتمان، والتوقعات، والعمليات غير المعتادة، والفحص الشرعي، والزكاة. وإذا لم تكفِ البيانات، يقول مآل ذلك بدل أن يخمّن."]],
  bv_plm:[["الفجوة","لا تملك مبردات ASY من الزامل مرجعًا مضبوطًا للتهيئة وقائمة المواد (BOM) لكل نسخة، وتتوقف بيانات الميدان عند نظام إدارة المبنى ولا تعود إلى الزامل، ولا شيء يربط مراجعة التصميم وسجل التصنيع وتاريخ الصيانة بالرقم التسلسلي للوحدة."],
    ["من المتأثر","الزامل، التي تصنّع 35 حجمًا من 50 إلى 590 طنًا، ولا تستطيع تتبع الوحدة الواحدة طوال عمرها."],
    ["لماذا لا تكفي الحلول الحالية","تملك الزامل أنظمة كثيرة: PTC Creo وWindchill+ وOracle Fusion ERP وMES وIncorta وGenesys Cloud CX، إضافة إلى تجربة مفهوم على ThingWorx. الأنظمة موجودة، وما ينقص هو ما يربط بينها."],
    ["الفكرة","نعطي كل مبرّد سجلًا واحدًا لدورة حياته مربوطًا برقمه التسلسلي، يتغذى من التهيئة المعتمدة وبيانات المصنع والتشغيل والبيانات الميدانية الموثّقة. ولا تتحول أي قراءة إلى نتيجة هندسية إلا بعد أن يشخّصها نموذج ويراجعها فني. ونبدأ بتجربة للقراءة فقط على 10 وحدات في موقعين."],
    ["القرار","قارنّا خمسة مفاهيم في مصفوفة قرار موزونة، وحصل المفهوم الخامس على أعلى درجة: 3.80 من 5."]],
  bv_afc:[["الفجوة","تستضيف السعودية كأس آسيا في يناير 2027، بمشاركة 24 منتخبًا في 51 مباراة. وأغلب تطبيقات النتائج تبدأ بالإنجليزية، وتعرض توقيتًا خاطئًا، وتبدو متشابهة في كل بطولة، ومصادر بياناتها غير مرتبة."],
    ["من المتأثر","مشجعو كرة القدم في السعودية الذين يتابعون البطولة بالعربية."],
    ["لماذا لا تكفي الحلول الحالية","تتعامل هذه التطبيقات مع العربية كترجمة، ومع كل بطولة كقالب واحد."],
    ["الفكرة","موقع مبني بالعربية أولًا ومن اليمين إلى اليسار، بتوقيت مكة، وبطابع سعودي من منطقة مختلفة في كل زيارة، مع تنبيهات الأهداف وبيانات صادقة: لا يكتب «تأهل» إلا بعد التأكد، ولا يعرض نتائج مخترعة. والمحرك غير مرتبط ببطولة معينة، فالبطولة الجديدة مجلد جديد."]],
  bv_wc:[["الفجوة","موقع النتائج المباشرة يفيد ما دام مصدره يعمل. نسختي الأولى كانت ملفًا واحدًا من 5,000 سطر كتبته أثناء البطولة، يربط البيانات باسم الفريق، وكان مصدره سيختفي بعد نهايتها."],
    ["من المتأثر","مشجعو كأس العالم 2026. جرّبته مع خبير كرة، ومع شخص لا يتابع الكرة، ومع شخص غير تقني."],
    ["لماذا لا تكفي الحلول الحالية","مصادر البيانات لا تعطي المشجع كل ما يريده؛ فلا يوفّر أي مصدر مثلًا إحصائية «الشباك النظيفة»."],
    ["الفكرة","أعدت بناءه كموقع موثّق له ساعة مباراة خاصة، وأرشفت البطولة المنتهية حتى يبقى الموقع يعمل، وجعلت المحرك قابلًا لإعادة الاستخدام. وعلى هذا المحرك يعمل AFC2027."]],
  bv_cem:[["الفجوة","تقيم الجامعة فعاليات في الأندية والكليات والأقسام، وتنظّم كل جهة فعالياتها وحدها: نموذج تسجيل هنا، ومجموعة هناك، وكشف حضور ورقي يوم الفعالية. لا شيء يربط بينها، فلا أحد يعرف من سجّل، ومن حضر، وما رأيهم."],
    ["من المتأثر","المنظّم، الذي يتابع الحضور يدويًا ولا يبقى لديه سجل بعد انتهاء الفصل، والطالب، الذي يسجّل في مكان ويثبت حضوره في مكان آخر."],
    ["لماذا لا تكفي الحلول الحالية","أدوات الفعاليات الجاهزة مبنية للفعاليات المدفوعة التي فيها بائع ومشترٍ. أما في الجامعة، فالشخص نفسه طالب في فعالية ومنظّم في أخرى، والجميع مسجلون أصلًا في أنظمة الجامعة، والسجل يجب أن يبقى بعد الفصل الدراسي."],
    ["الفكرة","نعامل الفعالية كسجل واحد بدل ثلاث قوائم متفرقة: التسجيل والحضور والتقييم كلها مرتبطة بالفعالية نفسها وبالشخص نفسه. فيعرف المنظّم من سجّل ومن حضر وما رأيهم، ويبقى السجل بعد الفصل."]]
});

/* Copy round 8, part 3: the menu and the project pages. English facts were checked against the code (Dec 2026) and win
   where the Arabic disagreed (ten tables, 35 evaluation scripts, check-in flags a repeat). The WC rebuild figures were checked
   against the repo (index.html 270 lines, 7 CSS files, 21 JS modules). The Campus Events QR claim is gone (not in the code).
   Arabic is plain MSA throughout the project pages and the menu. */
Object.assign(T.en,{
  maal_w:"A small business can make hundreds of transactions a week, and nobody sorts them. The bank app lists the numbers. It doesn't show whether the business is making a profit or where it's heading. Ma'al reads those transactions and turns them into a credit score, a cash forecast and a list of charges that don't fit.",
  plm_w:"We picked one product, Zamil's air-cooled screw chillers (ASY), and followed it from design to the end of its life. At each stage we asked what the company knows and what it's missing. Where information got lost, we proposed one digital record to fix it.",
  plm_who:"Zamil Air Conditioners and the teams that design, build and service its ASY chillers: 35 sizes, from 50 to 590 tons.",
  plm_more:"Product Lifecycle Management course (IS454) at PSU, team of three: Faisal Almansour, Hussain Al Quraish and me. Instructor: Dr. Saeed Abo Oleet. We delivered a 23-page report and a 12-slide deck.",
  afc_w:"The 2027 Asian Cup is in Saudi Arabia, so I built a site for it that looks Saudi. Each visit uses the style of a different region: Najd, the Hejaz, Asir or Al-Ahsa. It's in Arabic first, on Makkah time, and it runs on the engine from my World Cup site, so a new tournament only needs a new folder of data.",
  afc_more:"You can follow your team from the group table to the final and get a phone alert when they score. The site marks a team as qualified only once it's certain, and it never shows a score it hasn't confirmed.",
  wc_more:"My first version was one index.html file of 5,000 lines that I wrote during the tournament. It linked data by team name, and its data source would disappear once the tournament ended. I rebuilt it as 270 lines of HTML, 7 CSS files and about 20 JavaScript modules, then added a live countdown, live scores and the whole tournament, one piece at a time. Next I want to build on it for 2030, and by 2034 cover everything a fan needs, from the scores to the stadiums and how to get there.",
  cem_w:"At Prince Sultan University, events were shared through WhatsApp, email and social media, so students missed the ones they cared about and organizers never knew who they reached. We built one place where students and faculty find events and register, and where organizers record who attended and what they thought.",
  tv_cem:[["Stack","Node with Express 5, a Supabase PostgreSQL database, and plain HTML, CSS and JavaScript pages served as static files. No build step."],
    ["Data model","Ten tables: User, with student, faculty, event organizer and admin as subtypes, then Event, registration, saved events, attendance and feedback. Each role has its own table instead of a role column, so it only stores the fields it needs."],
    ["The API","Five routers, one per feature, each with ten queries: five plain reads and writes, and five that answer real questions, such as the attendance rate per event, who registered but never came, and which events are running out of room."],
    ["Decisions","Supabase's relationship cache wasn't set up, so the API does the joins itself: it fetches both tables and merges them by id. A check-in query flags a registration that's already checked in, so nobody is counted twice. New events get their id from the API instead of the database."]]
});
Object.assign(T.ar,{
  nav_about:"نبذة",nav_do:"الأدوار",nav_build:"الأدوات",nav_edu:"التعليم",nav_projects:"المشاريع",nav_contact:"تواصل",
  what:"ما هو",who:"لمن",more:"تفاصيل",tab_mine:"دوري في المشروع",tab_views:"الأعمال والتقنية",techl:"المنظور التقني",
  tab_lens:"جرّب بنفسك",lens_a:"العمليات غير المعتادة",lens_f:"توقع النقد",
  lens_ca:"شهران لا يتبعان النمط المعتاد.",lens_cf:"الأشهر الستة القادمة. كلما ابتعدنا، اتسع النطاق.",
  builtwith:"بُني باستخدام",back:"العودة إلى المشاريع",sample:"أرقام افتراضية للتوضيح فقط.",
  maal_h:"مآل: حيث تجد المنشأة الصغيرة الأمان",
  maal_w:"قد تجري المنشأة الصغيرة مئات المعاملات في الأسبوع دون أن يرتبها أحد. يعرض تطبيق البنك الأرقام، لكنه لا يخبر صاحب المنشأة إن كان يربح أو إلى أين تتجه منشأته. يقرأ مآل هذه المعاملات ويحوّلها إلى تقييم ائتماني، وتوقع للنقد، وقائمة بالمصروفات غير المعتادة.",
  maal_who:"أصحاب المنشآت الصغيرة والمتوسطة في السعودية، والمموّلون وبرامج الدعم التي تقرر دعمهم.",
  maal_more:"مشروع التخرج في جامعة الأمير سلطان، بفريق من خمسة: عبدالرحمن الحربي، وأحمد التونسي، وفارس الشريفي، ومحمد الشيباني، وأنا، بإشراف د. سليمان محمد فاتي. درّبناه على بيانات اصطناعية، ثم اختبرناه على سجلات بنكية حقيقية من مجموعة بيانات Berka التشيكية. عرضناه في معرض CCIS بالجامعة.",
  maal_mine:["التوقع الذي يبيّن إلى أين يتجه النقد","فحص العمليات غير المعتادة الذي يبرز المعاملات الشاذة","تطبيق الويب ونسخته للجوال"],
  tv_maal:[["النماذج","Python 3.13 مع pandas وscikit-learn. الائتمان: انحدار لوجستي بتنظيم L2، تفوّق على XGBoost. العمليات غير المعتادة: Isolation Forest. التوقع: نموذج أساسي بسيط (naive90)، تفوّق على Prophet وARIMA."],
    ["البيانات والواجهة البرمجية","قاعدة بيانات DuckDB، وواجهة FastAPI فيها 10 مسارات، مع مفتاح API للدخول وحدّ لعدد الطلبات."],
    ["الثقة","تحمل كل استجابة إيصال SHA-256، ويعيد مدقق تشغيل أي قرار محفوظ ويطابقه بايتًا ببايت. تفحص 35 أداة تقييم النتائج، ويفشل سكربت فحص إذا لم يعد رقم مذكور يطابق مصدره."],
    ["الواجهة الأمامية","Next.js 16 وReact 19 وTypeScript وTailwind 4، بمسارات عربية وإنجليزية. اختُبرت بـ Vitest وPlaywright وفحوص الوصول axe."]],
  plm_w:"اخترنا منتجًا واحدًا، مبردات ASY اللولبية المبردة بالهواء من الزامل، وتتبعناه من التصميم حتى نهاية عمره. سألنا في كل مرحلة عما تعرفه الشركة وما ينقصها، وحددنا أين تضيع المعلومات، واقترحنا سجلًا رقميًا واحدًا لحل ذلك.",
  plm_who:"الزامل للمكيفات، والفرق التي تصمم مبردات ASY وتصنعها وتصونها: 35 حجمًا من 50 إلى 590 طنًا.",
  plm_more:"مشروع مقرر إدارة دورة حياة المنتج (IS454) في جامعة الأمير سلطان، بفريق من ثلاثة: فيصل المنصور، وحسين القريش، وأنا، مع المدرّس د. سعيد أبو عليت. سلّمنا تقريرًا من 23 صفحة وعرضًا من 12 شريحة.",
  plm_mine:["قيّمت الأنظمة التي تستخدمها الزامل اليوم وأين تقصر","بحثت عن تقنيات تسد هذه الفجوات وتحسّن المنتج"],
  tv_plm:[["الأنظمة التي رسمناها","PTC Creo وWindchill+، وOracle Fusion Cloud ERP وMES، وIncorta للتحليلات، وGenesys Cloud CX، ووحدة تحكم ASY (BACnet وModbus وGSM)، وتجربة مفهوم على ThingWorx."],
    ["الخطة","نحتفظ بأنظمة الزامل الحالية ونربطها عبر الرقم التسلسلي لكل مبرّد، من التصميم إلى الصيانة."],
    ["القرار","قيّمنا خمسة مفاهيم في مصفوفة قرار موزونة. وحصل الفائز، سجل رقمي لكل مبرّد (توأم لدورة الحياة)، على 3.80 من 5."]],
  afc_w:"تستضيف السعودية كأس آسيا 2027، فبنيت لها موقعًا بطابع سعودي. تأخذ كل زيارة طابع منطقة مختلفة: نجد، أو الحجاز، أو عسير، أو الأحساء. الموقع بالعربية أولًا وبتوقيت مكة، ويعمل على محرك موقعي لكأس العالم، فالبطولة الجديدة تحتاج مجلد بيانات جديدًا فقط.",
  afc_who:"مشجعو كرة القدم في السعودية الذين يتابعون كأس آسيا.",
  afc_more:"تابع منتخبك من جدول المجموعات حتى النهائي، واستقبل تنبيهًا على جوالك حين يسجل. لا يكتب الموقع «تأهل» إلا بعد التأكد، ولا يعرض نتيجة لم تتأكد.",
  afc_mine:["وضعت الفكرة والتصميم وطريقة عمل النظام","قدت البناء مع وكيل برمجة بالذكاء الاصطناعي كان يناقش أفكاري ويكتب الكود","نشرته على GitHub Pages"],
  tv_afc:[["الأدوات","JavaScript خالصة (وحدات ES) وCSS دون مكتبات ودون خطوة بناء، على GitHub Pages. يشغّل GitHub Actions الاختبارات بمشغّل اختبار Node، ثم ينشر."],
    ["التنبيهات","تأتي تنبيهات الأهداف من Cloudflare Worker يستخدم معيار Web Push مع مفاتيح VAPID، مكتوب دون مكتبات."],
    ["محرك واحد","بيانات كل بطولة في مجلد واحد من ملفات JSON، والمحرك نفسه يشغّل موقعي لكأس العالم 2026."]],
  wc_w:"بنيته أثناء كأس العالم 2026 لأتعلم كيف يعمل موقع مباشر. بدأ جدول مباريات، ثم أصبح تطبيقًا للبطولة كاملة. وهو خطوتي الأولى نحو 2034، حين تستضيف السعودية كأس العالم.",
  wc_who:"كل من يتابع كأس العالم 2026، سواء كان مشجعًا أم لا.",
  wc_more:"كانت نسختي الأولى ملف index.html واحدًا من 5,000 سطر كتبته أثناء البطولة. كان يربط البيانات باسم الفريق، وكان مصدره سيختفي بعد نهايتها. أعدت بناءه ليصبح 270 سطرًا من HTML و7 ملفات CSS ونحو 20 وحدة JavaScript، ثم أضفت عدًا تنازليًا مباشرًا، فالنتائج المباشرة، فالبطولة كاملة، خطوة بخطوة. أريد أن أبني عليه لعام 2030، وأن يغطي بحلول 2034 كل ما يحتاجه المشجع، من النتائج إلى الملاعب وطريقة الوصول إليها.",
  wc_mine:["وضعت الفكرة والتصميم وطريقة عمل النظام","قدت إعادة البناء مع وكيل برمجة بالذكاء الاصطناعي كان يناقش أفكاري ويكتب الكود","جرّبته مع مشجع كرة، ومع شخص لا يتابع الكرة، ومع شخص جديد على التقنية، ثم عدّلته بناءً على ملاحظاتهم"],
  tv_wc:[["الأدوات","مثل موقع كأس آسيا: JavaScript خالصة (وحدات ES) وCSS دون مكتبات ودون خطوة بناء، على GitHub Pages، ومختبرة بمشغّل اختبار Node."],
    ["البيانات","يحفظ اثنان من Cloudflare Workers مفتاح API لمزوّد البيانات بعيدًا عن الصفحة. يحسب الموقع شجرة الأدوار الإقصائية بنفسه، واختبرتها مقابل دور الـ32 الذي نشره FIFA. وله ساعة مباراة خاصة، ويحسب الشباك النظيفة التي لم يوفرها أي مصدر."]],
  cem_w:"كانت فعاليات جامعة الأمير سلطان تُنشر عبر واتساب والبريد ووسائل التواصل، ففات الطلاب ما يهمهم، ولم يعرف المنظمون من وصلوا إليه. بنينا مكانًا واحدًا يجد فيه الطلاب وأعضاء هيئة التدريس الفعاليات ويسجلون فيها، ويسجّل فيه المنظمون من حضر وما رأيهم.",
  cem_who:"الطلاب والموظفون الذين ينظمون فعاليات في الجامعة، والطلاب الذين يحضرونها.",
  cem_more:"رافقني هذا المشروع في ثلاثة مقررات بالجامعة، من أغسطس 2025 إلى يونيو 2026: من المتطلبات، إلى التصميم، إلى قاعدة البيانات، ثم تطبيق يعمل. يعمل من GitHub، ولا تستخدمه الجامعة.",
  cem_mine:["أعددت قاعدة بيانات المشروع على Supabase","بنيت جانب الطلاب وأعضاء هيئة التدريس، من الجداول إلى الصفحات","شاركت في كل مرحلة، من المتطلبات والتصميم إلى قاعدة البيانات والتطبيق العامل"],
  tv_cem:[["الأدوات","Node مع Express 5، وقاعدة بيانات Supabase PostgreSQL، وصفحات HTML وCSS وJavaScript عادية تُقدَّم كملفات ثابتة، دون خطوة بناء."],
    ["نموذج البيانات","عشرة جداول: User، وتحته student وfaculty وevent organizer وadmin، ثم Event وregistration والفعاليات المحفوظة وattendance وfeedback. لكل دور جدوله بدل عمود للدور، فلا يحفظ إلا الحقول التي يحتاجها."],
    ["الواجهة البرمجية","خمسة راوترات، واحد لكل ميزة، في كل منها عشرة استعلامات: خمسة للقراءة والكتابة العادية، وخمسة تجيب عن أسئلة حقيقية، مثل نسبة الحضور لكل فعالية، ومن سجّل ولم يحضر، وأي الفعاليات قاربت الامتلاء."],
    ["القرارات","لم تكن ذاكرة العلاقات في Supabase مهيأة، فتتولى الواجهة البرمجية الربط بنفسها: تجلب الجدولين وتدمجهما بالمعرّف. ويبرز استعلام الحضور أي تسجيل سبق تسجيل حضوره، فلا يُحتسب أحد مرتين. وتأخذ الفعاليات الجديدة معرّفها من الواجهة البرمجية بدل قاعدة البيانات."]]
});

/* Copy round 9 (18 Dec): the user prefers casual Najdi over formal Arabic, everywhere. Written fresh (not the old Najdi)
   so the facts match the code-checked English: ten tables, 35 evaluation scripts, check-in flags a repeat, no QR code.
   Voice reference: ui-kitchen/writing/voice-abdulelah.md (his own Najdi sample). Digits stay 0-9; Arabic comma. */
Object.assign(T.ar,{
  sticker:"أدوّر تدريب تعاوني",
  nav_about:"نبذة",nav_do:"وش أبي أسوي",nav_build:"أدواتي",nav_edu:"دراستي",nav_projects:"مشاريعي",nav_contact:"تواصل",
  do_h:"الأدوار اللي ودي أجربها",
  do_add:"وش تضيف لي الهندسة",
  do_ba_w:"يحوّل احتياج العمل لمتطلبات يقدر الفريق يبنيها.",
  do_ba_x:"بنيت برامج بنفسي، فأكتب المتطلبات بطريقة يقدر المطور يبني عليها على طول.",
  do_pr_w:"يقرر وش ينبني ووش ما ينبني.",
  do_pr_x:"مساري علّمني أبدأ من مشكلة العمل، وكوني مهندس أقدر أحسب مع المطورين كم تكلّف كل ميزة.",
  do_pm_w:"يخطط الشغل ويخليه ماشي.",
  do_pm_x:"طلّعت مشروع من المتطلبات لين صار تطبيق شغّال، فأعرف وين تتأخر جداول البرمجيات.",
  ro_done:"وين جربته",
  ro_ba_q:"وش",ro_pr_q:"ليش",ro_pm_q:"متى",
  ro_ba_e:"تحليل دورة حياة مبردات ASY من الزامل: رسمت أنظمتهم، ولقيت ثلاث فجوات، وقيّمت خمسة مفاهيم في مصفوفة قرار موزونة.",
  ro_pr_e:"مآل: منصة وحدة لأصحاب المنشآت الصغيرة والممولين، فيها خمسة أجزاء: الائتمان، والتوقعات، والعمليات الغريبة، والفحص الشرعي، والزكاة.",
  ro_pm_e:"منصة فعاليات الجامعة: مسكت المتطلبات والتصميم، وبعدها كملت مع فريقي المعمارية والبناء والاختبار.",
  toolsh:"أدوات جربتها وتعلمتها",
  eduh:"دراستي",ed_start:"بديت",ed_grad:"التخرج المتوقع",
  whyh:"ليش اخترت مسار التحول الرقمي",
  whyq:"أكثر شي أستمتع فيه هو الشغل اللي *قبل* الكود.",
  whyx:"أحب أقعد مع المشكلة لين أشوف وش الناقص بالضبط، وبعدها أبني أصغر شي يحلها. ومساري يجمع نمذجة العمليات وتحليل المتطلبات وتحليل الأنظمة مع هندسة البرمجيات، وأبي شغل يستخدم الجهتين.",
  dt_k:"وش يعني التحول الرقمي",
  dt_def:"التحول الرقمي *عملية ما توقف*: المنشأة تدخّل تقنيات جديدة في طريقة شغلها، عشان *تتحسن تجربة* كل اللي تخدمهم، من عملاء وموظفين وشركاء، و*تطلع بأكبر فايدة* من شغلها.",
  dt_steps:[["افهم","وش يتعب العملاء والموظفين والشركاء، وكم يكلّفهم."],["اختر","التقنية اللي تحل المشكلة، حتى لو ما كانت الأحدث."],["طبّق","غيّر الإجراء ودرّب الناس، عشان يستخدمون التقنية صدق."],["قِس","صارت الخدمة أسرع؟ نزلت التكلفة؟ الناس مرتاحين أكثر؟"]],
  dt_loop:"وبعدها تبدأ الدورة من جديد، لأن الاحتياجات تتغير والتقنيات الجديدة ما توقف.",
  cert_count:"خذيت {n} شهادة في {g} مجالات مختلفة.",
  techv:"المنظور التقني",
  maal_t:"فحص الصحة المالية للمنشآت الصغيرة",
  plm_t:"تحليل دورة حياة مبردات ASY من الزامل",
  afc_t:"نتائج كأس آسيا 2027 في السعودية لحظة بلحظة",
  wc_t:"نتائج كأس العالم 2026 لحظة بلحظة، وأول خطوة لـ 2034",
  cv_sum:"طالب هندسة برمجيات في سنتي الأخيرة بجامعة الأمير سلطان، في مسار التحول الرقمي. أبدأ من مشكلة العمل وأحدد وش الناقص بالضبط. بنيت برامج بنفسي، فالمتطلبات والخطط اللي أكتبها يقدر الفريق ينفذها. زملائي يقولون عني صارم وفعّال: أقسم الشغل بعدل، وأختبر كل شي، وأخلّص اللي أبدأه.",
  cv_facts:["الرياض، السعودية","عربي وإنجليزي","أتخرج يوليو 2027"],
  cvdl:"حمّل سيرتي الذاتية (PDF)",
  swipe:"انزل تحت",
  what:"وش هو",who:"لمين",more:"تفاصيل",tab_mine:"وش سويت فيه",tab_views:"الأعمال والتقنية",techl:"المنظور التقني",
  tab_lens:"جرّبه بنفسك",lens_a:"العمليات الغريبة",lens_f:"توقع الفلوس",
  lens_ca:"شهرين طالعين عن النمط المعتاد.",lens_cf:"الست شهور الجاية. وكل ما بعدنا، كبر النطاق.",
  builtwith:"بنيته بـ",back:"ارجع للمشاريع",sample:"أرقام وهمية للتوضيح بس.",
  bv_maal:[["الاسم","«مآل» هو المكان اللي تلجأ له إذا تبي تحس بالأمان. وصاحب المنشأة اللي ما يدري فلوسه وين رايحة، أبعد ما يكون عن الأمان."],
    ["الفجوة","المنشأة الصغيرة اللي تدوّر تمويل غالبًا عندها حركة معاملات في حسابها البنكي، بس ما عندها تاريخ ائتماني، فالممول ما يلقى شي يقيّمها عليه."],
    ["منهو المتأثر","صاحب المنشأة، اللي يبي يفهم كل قرار يخص منشأته، والممول، اللي يقرر وهو ما عنده تقييم يعتمد عليه."],
    ["ليش الموجود ما يكفي","التدفق النقدي والعمليات الغريبة والزكاة كلها مشكلة بيانات وحدة، بس كل وحدة منها في أداة لحالها تشوف جزء من الصورة. وأي قرار لازم يوافق الشريعة ونقدر نشرحه لصاحب المنشأة."],
    ["الفكرة","نعتبر معاملات المنشأة نفسها هي تاريخها الائتماني: نبني منها ملف واحد فيه 71 مقياس، وتقراه خمسة أجزاء: الائتمان، والتوقعات، والعمليات الغريبة، والفحص الشرعي، والزكاة. وإذا البيانات ما تكفي، مآل يقولها صريحة بدل ما يخمّن."]],
  bv_plm:[["الفجوة","مبردات ASY من الزامل ما لها مرجع مضبوط للتهيئة وقائمة المواد (BOM) لكل نسخة، وبيانات الميدان توقف عند نظام إدارة المبنى وما ترجع للزامل، وما فيه شي يربط مراجعة التصميم وسجل التصنيع وتاريخ الصيانة برقم الوحدة التسلسلي."],
    ["منهو المتأثر","الزامل، اللي تصنّع 35 حجم من 50 إلى 590 طن، وما تقدر تتبع الوحدة الوحدة طول عمرها."],
    ["ليش الموجود ما يكفي","عند الزامل أنظمة كثير: PTC Creo وWindchill+ وOracle Fusion ERP وMES وIncorta وGenesys Cloud CX، وفيه تجربة مفهوم على ThingWorx. الأنظمة موجودة، اللي ناقص هو الخيط اللي يربطها ببعض."],
    ["الفكرة","نعطي كل مبرّد سجل واحد لدورة حياته مربوط برقمه التسلسلي، يتغذى من التهيئة المعتمدة وبيانات المصنع والتشغيل والبيانات الميدانية الموثّقة. وما تتحول أي قراءة لنتيجة هندسية إلا بعد ما يشخّصها نموذج ويراجعها فني. ونبدأ بتجربة قراءة بس على 10 وحدات في موقعين."],
    ["القرار","قارنّا خمسة مفاهيم في مصفوفة قرار موزونة، والمفهوم الخامس خذ أعلى درجة: 3.80 من 5."]],
  bv_afc:[["الفجوة","كأس آسيا جاية السعودية في يناير 2027، فيها 24 منتخب و51 مباراة. وأغلب تطبيقات النتائج إنجليزي أول، وتوقيتها غلط، وشكلها واحد في كل بطولة، ومصادرها فوضى."],
    ["منهو المتأثر","مشجعين الكورة في السعودية اللي يتابعون البطولة بالعربي."],
    ["ليش الموجود ما يكفي","التطبيقات تتعامل مع العربي كأنه ترجمة، ومع كل بطولة كأنها نفس القالب."],
    ["الفكرة","موقع عربي أول ومن اليمين لليسار، بتوقيت مكة، وبطابع سعودي من منطقة مختلفة كل زيارة، مع تنبيهات الأهداف. ما يكتب «تأهل» إلا إذا تأكد، وما يخترع نتيجة. والمحرك مو مربوط ببطولة معينة، فالبطولة الجاية مجلد جديد بس."]],
  bv_wc:[["الفجوة","موقع النتائج المباشرة يفيد طول ما مصدره شغّال. نسختي الأولى كانت ملف واحد فيه 5,000 سطر كتبته وقت البطولة، يربط البيانات باسم الفريق، ومصدره كان بيختفي بعد ما تخلص."],
    ["منهو المتأثر","كل اللي يتابع كأس العالم 2026. جرّبته مع خبير كورة، وواحد ما يتابع الكورة، وواحد مو تقني."],
    ["ليش الموجود ما يكفي","مصادر البيانات ما تعطي المشجع كل اللي يبيه، مثلًا ما فيه مصدر يعطيك إحصائية «الشباك النظيفة»."],
    ["الفكرة","رجعت بنيته كموقع موثّق، له ساعة مباراة خاصة فيه، وأرشفت البطولة اللي خلصت عشان يظل الموقع شغّال، وخليت المحرك ينعاد استخدامه. وعلى نفس المحرك يشتغل AFC2027."]],
  bv_cem:[["الفجوة","الجامعة تسوي فعاليات في الأندية والكليات والأقسام، وكل جهة تنظّم لحالها: نموذج تسجيل هنا، وقروب هناك، وكشف حضور ورقي يوم الفعالية. ما فيه شي يربطهم، فما أحد يدري منهو سجّل، ومنهو حضر، ووش رأيهم."],
    ["منهو المتأثر","المنظّم، اللي يلاحق الحضور بيده وما يبقى عنده سجل بعد ما يخلص الفصل، والطالب، اللي يسجّل في مكان ويثبت حضوره في مكان ثاني."],
    ["ليش الموجود ما يكفي","أدوات الفعاليات الجاهزة مسوية للفعاليات المدفوعة اللي فيها بائع ومشتري. بس في الجامعة نفس الشخص طالب في فعالية ومنظّم في الثانية، والكل أصلًا مسجّل في أنظمة الجامعة، والسجل لازم يعيش بعد الفصل."],
    ["الفكرة","نعامل الفعالية كسجل واحد بدل ثلاث قوائم متفرقة: التسجيل والحضور والتقييم كلها مربوطة بنفس الفعالية ونفس الشخص. فالمنظّم يشوف منهو سجّل ومنهو حضر ووش رأيهم، والسجل يبقى بعد الفصل."]],
  maal_h:"مآل: المكان اللي تلقى فيه المنشأة الصغيرة الأمان",
  maal_w:"المنشأة الصغيرة ممكن تسوي مئات المعاملات في الأسبوع وما أحد يرتبها. تطبيق البنك يعرض الأرقام، بس ما يقول لصاحب المنشأة هل هو كسبان ولا وين رايحة منشأته. مآل يقرا هالمعاملات ويطلع منها تقييم ائتماني، وتوقع للفلوس، وقائمة بالمصاريف الغريبة.",
  maal_who:"أصحاب المنشآت الصغيرة والمتوسطة في السعودية، والممولين وبرامج الدعم اللي يقررون يدعمونهم.",
  maal_more:"مشروع تخرجي في جامعة الأمير سلطان، اشتغلنا عليه خمسة: عبدالرحمن الحربي، وأحمد التونسي، وفارس الشريفي، ومحمد الشيباني، وأنا، بإشراف د. سليمان محمد فاتي. درّبناه على بيانات اصطناعية، وبعدها اختبرناه على سجلات بنكية حقيقية من بيانات Berka التشيكية، وعرضناه في معرض CCIS بالجامعة.",
  maal_mine:["التوقع اللي يوريك الفلوس وين رايحة","فحص العمليات الغريبة اللي يطلّع المعاملات اللي ما تركب","تطبيق الويب ونسخته للجوال"],
  tv_maal:[["النماذج","Python 3.13 مع pandas وscikit-learn. الائتمان: انحدار لوجستي بتنظيم L2، وتفوّق على XGBoost. العمليات الغريبة: Isolation Forest. التوقع: نموذج أساسي بسيط (naive90)، وتفوّق على Prophet وARIMA."],
    ["البيانات والواجهة البرمجية","قاعدة بيانات DuckDB، وواجهة FastAPI فيها 10 مسارات، مع مفتاح API للدخول وحد لعدد الطلبات."],
    ["الثقة","كل استجابة معها إيصال SHA-256، وفيه مدقق يعيد تشغيل أي قرار محفوظ ويطابقه بايت ببايت. وفيه 35 أداة تقييم تفحص النتائج، وسكربت فحص يفشل إذا أي رقم مذكور ما عاد يطابق مصدره."],
    ["الواجهة الأمامية","Next.js 16 وReact 19 وTypeScript وTailwind 4، بمسارات عربية وإنجليزية. اختبرناها بـ Vitest وPlaywright وفحوص الوصول axe."]],
  plm_w:"اخترنا منتج واحد، مبردات ASY اللولبية المبردة بالهواء من الزامل، وتتبعناه من التصميم لين آخر عمره. في كل مرحلة سألنا: وش تعرف الشركة ووش ناقصها؟ ولقينا وين تضيع المعلومة، واقترحنا سجل رقمي واحد يحلها.",
  plm_who:"الزامل للمكيفات، والفرق اللي تصمم مبردات ASY وتصنعها وتصونها: 35 حجم من 50 إلى 590 طن.",
  plm_more:"مشروع مادة إدارة دورة حياة المنتج (IS454) في جامعة الأمير سلطان، اشتغلنا عليه ثلاثة: فيصل المنصور، وحسين القريش، وأنا، مع الدكتور سعيد أبو عليت. سلّمنا تقرير من 23 صفحة وعرض من 12 شريحة.",
  plm_mine:["قيّمت الأنظمة اللي تستخدمها الزامل اليوم ووين تقصّر","دوّرت تقنيات تسد هالفجوات وتحسّن المنتج"],
  tv_plm:[["الأنظمة اللي رسمناها","PTC Creo وWindchill+، وOracle Fusion Cloud ERP وMES، وIncorta للتحليلات، وGenesys Cloud CX، ووحدة تحكم ASY (BACnet وModbus وGSM)، وتجربة مفهوم على ThingWorx."],
    ["الخطة","نخلي أنظمة الزامل زي ما هي ونربطها برقم كل مبرّد التسلسلي، من التصميم للصيانة."],
    ["القرار","قيّمنا خمسة مفاهيم في مصفوفة قرار موزونة، والفايز، سجل رقمي لكل مبرّد (توأم لدورة الحياة)، خذ 3.80 من 5."]],
  afc_w:"كأس آسيا 2027 في السعودية، فبنيت لها موقع بطابع سعودي. كل زيارة تجيك بطابع منطقة مختلفة: نجد، أو الحجاز، أو عسير، أو الأحساء. الموقع عربي أول وبتوقيت مكة، ويشتغل على محرك موقعي حق كأس العالم، فالبطولة الجديدة تبي مجلد بيانات جديد بس.",
  afc_who:"مشجعين الكورة في السعودية اللي يتابعون كأس آسيا.",
  afc_more:"تابع منتخبك من جدول المجموعات لين النهائي، ويوصلك تنبيه على جوالك إذا سجّل. الموقع ما يكتب «تأهل» إلا إذا تأكد، وما يعرض نتيجة ما تأكدت.",
  afc_mine:["جبت الفكرة والتصميم وطريقة عمل النظام","قدت البناء مع وكيل برمجة بالذكاء الاصطناعي كان يناقش أفكاري ويكتب الكود","نشرته على GitHub Pages"],
  tv_afc:[["الأدوات","JavaScript صافية (وحدات ES) وCSS بدون مكتبات وبدون خطوة بناء، على GitHub Pages. وGitHub Actions يشغّل الاختبارات بمشغّل اختبار Node وبعدها ينشر."],
    ["التنبيهات","تنبيهات الأهداف تجي من Cloudflare Worker يستخدم معيار Web Push مع مفاتيح VAPID، ومكتوب بدون مكتبات."],
    ["محرك واحد","بيانات كل بطولة في مجلد واحد من ملفات JSON، ونفس المحرك يشغّل موقعي حق كأس العالم 2026."]],
  wc_w:"بنيته وقت كأس العالم 2026 عشان أتعلم كيف يشتغل موقع مباشر. بدأ جدول مباريات، وبعدها كبر لين صار تطبيق للبطولة كلها. وهو أول خطوة لي لـ 2034، يوم تستضيف السعودية كأس العالم.",
  wc_who:"كل اللي يتابع كأس العالم 2026، سواء يتابع الكورة أو لا.",
  wc_more:"نسختي الأولى كانت ملف index.html واحد فيه 5,000 سطر كتبته وقت البطولة. كان يربط البيانات باسم الفريق، ومصدره كان بيختفي بعد ما تخلص. رجعت بنيته لين صار 270 سطر HTML و7 ملفات CSS وحوالي 20 وحدة JavaScript، وبعدها ضفت عد تنازلي مباشر، ثم النتائج المباشرة، ثم البطولة كلها، قطعة قطعة. وأبي أبني عليه لـ 2030، ولين 2034 يغطي كل اللي يحتاجه المشجع، من النتايج إلى الملاعب وكيف توصل لها.",
  wc_mine:["جبت الفكرة والتصميم وطريقة عمل النظام","قدت إعادة البناء مع وكيل برمجة بالذكاء الاصطناعي كان يناقش أفكاري ويكتب الكود","جرّبته مع مشجع كورة، وواحد ما يتابع الكورة، وواحد جديد على التقنية، وعدّلته على ملاحظاتهم"],
  tv_wc:[["الأدوات","زي موقع كأس آسيا: JavaScript صافية (وحدات ES) وCSS بدون مكتبات وبدون خطوة بناء، على GitHub Pages، ومختبر بمشغّل اختبار Node."],
    ["البيانات","اثنين Cloudflare Workers يخبّون مفتاح API حق مزوّد البيانات عن الصفحة. الموقع يحسب شجرة الأدوار الإقصائية بنفسه، واختبرتها مقابل دور الـ32 اللي نشره FIFA. وله ساعة مباراة خاصة فيه، ويحسب الشباك النظيفة اللي ما يعطيها أي مصدر."]],
  cem_w:"فعاليات جامعة الأمير سلطان كانت تنتشر في الواتساب والإيميل والسوشال ميديا، فالطلاب يفوتهم اللي يهمهم، والمنظمين ما يدرون منهو وصلهم. بنينا مكان واحد يلقى فيه الطلاب وأعضاء هيئة التدريس الفعاليات ويسجلون فيها، والمنظمين يسجّلون فيه منهو حضر ووش رأيه.",
  cem_who:"الطلاب والموظفين اللي ينظمون فعاليات في الجامعة، والطلاب اللي يحضرونها.",
  cem_more:"المشروع مشى معي في ثلاث مواد بالجامعة، من أغسطس 2025 لين يونيو 2026: من المتطلبات، للتصميم، لقاعدة البيانات، لين صار تطبيق شغّال. يشتغل من GitHub، والجامعة ما تستخدمه.",
  cem_mine:["جهّزت قاعدة بيانات المشروع على Supabase","بنيت جهة الطلاب وأعضاء هيئة التدريس، من الجداول للصفحات","اشتغلت عليه في كل مرحلة، من المتطلبات والتصميم لقاعدة البيانات والتطبيق الشغّال"],
  tv_cem:[["الأدوات","Node مع Express 5، وقاعدة بيانات Supabase PostgreSQL، وصفحات HTML وCSS وJavaScript عادية تنعرض كملفات ثابتة، بدون خطوة بناء."],
    ["نموذج البيانات","عشرة جداول: User، وتحته student وfaculty وevent organizer وadmin، وبعدها Event وregistration والفعاليات المحفوظة وattendance وfeedback. كل دور له جدوله بدل عمود للدور، فما يحفظ إلا الحقول اللي يحتاجها."],
    ["الواجهة البرمجية","خمسة راوترات، واحد لكل ميزة، وفي كل واحد عشرة استعلامات: خمسة قراءة وكتابة عادية، وخمسة تجاوب على أسئلة حقيقية، مثل نسبة الحضور لكل فعالية، ومنهو سجّل وما حضر، ووش الفعاليات اللي قربت تمتلي."],
    ["القرارات","ذاكرة العلاقات في Supabase ما كانت مجهزة، فالواجهة البرمجية تسوي الربط بنفسها: تجيب الجدولين وتدمجهم بالمعرّف. واستعلام الحضور يطلّع أي تسجيل سبق وسجّل حضوره، عشان ما ينحسب أحد مرتين. والفعاليات الجديدة تاخذ رقمها من الواجهة البرمجية بدل قاعدة البيانات."]]
});

/* ===== Copy round 10 (18 Dec): full marketing rewrite with the skills (product-marketing context in
   ui-kitchen/writing/product-marketing.md, copywriting gate, copy-editing sweeps, humanizer/stop-slop checks, Vale, cro 5-second test).
   Sources for every claim: CV, the How I Work profile, the project code, and 6 Saudi co-op ads for the role language.
   Arabic is casual Najdi, written from the same facts (not translated). ===== */
Object.assign(T.en,{
  headline:"Senior software engineering student in the Digital Transformation track, looking for a co-op in product management, project management or business analysis.",
  about:"I find what's missing in how a business works, then I build the fix.",
  how_a:"Everything in this world comes and goes, except principles, المبادئ. Some courses get less of my effort. Every one gets the same standard.",
  how_p:[
    ["I get it done.","Teammates call me strict and effective. Work is done when it meets every item in the brief and I'd accept it myself."],
    ["I pick last.","When I end up leading, I split the work equally, let everyone choose their part, and take what's left."],
    ["I don't guess.","I analyse a problem before I try a fix, read how others solved it, and test everything, including what AI writes for me."],
    ["Strict, not stubborn.","When someone criticises my work, I ask what's missing and why. I go to people with more experience for advice."]
  ],
  do_ba_w:"Turns what the business needs into clear requirements a team can build.",
  do_ba_x:"I've written code against other people's requirements, so I write mine with the detail a developer needs to start.",
  do_pr_w:"Decides what gets built, for whom, and why.",
  do_pr_x:"I start from the business problem, and I can work out with developers what each feature will cost to build.",
  do_pm_w:"Plans the work, keeps everyone in sync and raises blockers early.",
  do_pm_x:"I've taken a project from requirements to a working app, so I know where software timelines slip.",
  maal_t:"Credit decisions for small businesses with no credit history",
  maal_w:"Lenders can't score a small business that has no credit history, even when its bank account is full of transactions. Ma'al reads those transactions and returns a credit decision, a cash-flow forecast, flags on unusual transactions and the Zakat due. Our team of five tested it on real bank records from the Berka dataset.",
  plm_w:"Zamil builds 35 sizes of ASY chillers but loses track of each unit once it's installed. Our team of three mapped Zamil's systems and scored five fixes in a weighted decision matrix. We recommended one digital record per chiller, linked by its serial number.",
  afc_w:"The 2027 Asian Cup is in Saudi Arabia, and most score apps treat it like any other league: English first and on the wrong clock. I built a site that's Arabic first and on Makkah time, with goal alerts and a different Saudi regional style on every visit.",
  wc_w:"I built it during the 2026 World Cup to learn how a live site works, then rebuilt my 5,000-line first version into a tested site of about 20 modules. It's my first step toward 2034, when Saudi Arabia hosts the World Cup.",
  cem_w:"PSU events were spread across WhatsApp, email and social media, so students missed them and organizers never knew who came. We built one place to find events, register, record attendance and collect feedback.",
  cv_sum:"Senior software engineering student at Prince Sultan University, in the Digital Transformation track, graduating in July 2027. I find what's missing in how a business works and write it as requirements a team can build. I've also built software myself: a credit platform for small businesses with a team of five, two live football sites and a campus events app. Teammates call me strict and effective."
});
Object.assign(T.ar,{
  headline:"طالب هندسة برمجيات في سنتي الأخيرة، في مسار التحول الرقمي. أدوّر تدريب تعاوني في إدارة المنتجات أو إدارة المشاريع أو تحليل الأعمال.",
  about:"ألقى وش الناقص في شغل المنشأة، وبعدها أبني الحل بنفسي.",
  how_a:"كل شي في هالدنيا يروح ويجي، إلا المبادئ. بعض المواد تاخذ مني جهد أقل، بس كلها تاخذ نفس المستوى.",
  how_p:[
    ["أخلّص الشغل.","زملائي يقولون عني صارم وفعّال. الشغل عندي ما يخلص إلا إذا تحقق كل بند في المطلوب، وأكون أنا راضي عنه."],
    ["آخذ آخر شي.","إذا صرت القائد، أقسم الشغل بالتساوي، وأخلي الكل يختار، وآخذ اللي يبقى."],
    ["ما أخمّن.","أحلل المشكلة قبل ما أجرب أي حل، وأشوف كيف حلها غيري، وأختبر كل شي، حتى اللي يكتبه لي الذكاء الاصطناعي."],
    ["صارم، مو عنيد.","إذا أحد انتقد شغلي، أسأله وش الناقص وليش. وأروح لأصحاب الخبرة وأستشيرهم."]
  ],
  do_ba_w:"يحوّل احتياج العمل لمتطلبات واضحة يقدر الفريق يبنيها.",
  do_ba_x:"كتبت كود على متطلبات غيري، فأكتب متطلباتي بالتفاصيل اللي يحتاجها المطور عشان يبدأ.",
  do_pr_w:"يقرر وش ينبني، ولمين، وليش.",
  do_pr_x:"أبدأ من مشكلة العمل، وأقدر أقعد مع المطورين ونحسب كم تكلّف كل ميزة.",
  do_pm_w:"يخطط الشغل، ويخلي الكل على نفس الخط، ويرفع العوائق بدري.",
  do_pm_x:"طلّعت مشروع من المتطلبات لين صار تطبيق شغّال، فأعرف وين تتأخر جداول البرمجيات.",
  maal_t:"قرارات ائتمان للمنشآت الصغيرة اللي ما عندها تاريخ ائتماني",
  maal_w:"الممول ما يقدر يقيّم منشأة صغيرة ما عندها تاريخ ائتماني، حتى لو حسابها البنكي مليان معاملات. مآل يقرا هالمعاملات ويطلع منها قرار ائتماني، وتوقع للتدفق النقدي، وتنبيهات على العمليات الغريبة، والزكاة المستحقة. واختبرناه كفريق من خمسة على سجلات بنكية حقيقية من بيانات Berka.",
  plm_w:"الزامل تصنّع 35 حجم من مبردات ASY، بس يضيع أثر الوحدة بعد ما تنركب. رسمنا أنظمة الزامل كفريق من ثلاثة، وقيّمنا خمسة حلول في مصفوفة قرار موزونة، واقترحنا سجل رقمي واحد لكل مبرّد مربوط برقمه التسلسلي.",
  afc_w:"كأس آسيا 2027 في السعودية، وأغلب تطبيقات النتائج تعاملها كأي دوري: إنجليزي أول وتوقيت غلط. بنيت موقع عربي أول، بتوقيت مكة، فيه تنبيهات الأهداف، وكل زيارة تجيك بطابع منطقة سعودية مختلفة.",
  wc_w:"بنيته وقت كأس العالم 2026 عشان أتعلم كيف يشتغل موقع مباشر، وبعدها رجعت بنيت نسختي الأولى اللي كانت 5,000 سطر لين صارت موقع مختبر فيه حوالي 20 وحدة. وهو أول خطوة لي لـ 2034، يوم تستضيف السعودية كأس العالم.",
  cem_w:"فعاليات الجامعة كانت متفرقة بين الواتساب والإيميل والسوشال ميديا، فالطلاب تفوتهم، والمنظمين ما يدرون منهو حضر. بنينا مكان واحد تلقى فيه الفعاليات، وتسجّل، وينسجل حضورك، وتعطي رأيك.",
  cv_sum:"طالب هندسة برمجيات في سنتي الأخيرة بجامعة الأمير سلطان، في مسار التحول الرقمي، وأتخرج يوليو 2027. ألقى وش الناقص في شغل المنشأة، وأكتبه متطلبات يقدر الفريق يبنيها. وبنيت برامج ونشرتها بنفسي: منصة ائتمان للمنشآت الصغيرة مع فريق من خمسة، وموقعين للكورة شغّالين، وتطبيق لفعاليات الجامعة. زملائي يقولون عني صارم وفعّال."
});

/* ===== Copy round 12 (19 Dec): the user's own text, grammar fixed and tightened, meaning kept. Najdi Arabic written from it. ===== */
Object.assign(T.en,{
  headline:"Senior software engineering student in the Digital Transformation track at Prince Sultan University.",
  about:"I look for what the business needs, then explore and evaluate the possible solutions.",
  how_a:"I believe learning doesn't stop with a degree or a job title. I like exploring and discovering new things, and I keep up with what's trending in the market.",
  how_p:[
    ["I get it done.","I make sure my tasks get done, because I believe in efficiency and productivity."],
    ["I'm flexible.","I don't hold on to one role in a task. I don't mind exploring new ground, and I'm always open to moving into new fields."],
    ["I find the root cause.","Analysing problems is where I'm strongest, a habit from my engineering degree. I look for the root cause, then work out why, where and how to solve it at the lowest cost and the highest gain."],
    ["I listen.","I'm open to other points of view and I accept criticism, because I can learn from others, especially people with experience in the field."],
    ["I own my mistakes.","I'm not embarrassed to ask when I feel lost, and I take full responsibility when I make a mistake. Admitting my own fault is how I learn something new."]
  ],
  do_h:"Roles I'm looking forward to exploring",
  do_ba_w:"Understands the business scope and what it needs, then analyses the options to improve the outcome.",
  do_pr_w:"Knows the product through its whole life, and looks for gaps, new market trends and possible improvements that give stakeholders a better outcome.",
  do_pr_flow:["Ideation","Documentation","Realisation","Deployment","Retirement"],
  do_pm_w:"Understands the project's scope and expected outcome, and plans the approach around its constraints: time and cost.",
  toolsh:"Tools I've explored and worked with",
  edudeg:"Bachelor's, Software Engineering\n(Digital Transformation)",
  eduend:"May 2027",
  whyh:"Why I chose the Digital Transformation track",
  whyq:"Almost every day, a new technology *appears*.",
  whyx:"Being able to understand a new technology, analyse whether we can actually benefit from it, and turn it into value is a skill I believe today's market needs.",
  dt_k:"What does digital transformation mean?",
  dt_def:"Digital transformation is *a continuous process* of implementing new technology to *improve the stakeholder experience*.",
  dt_steps:[["Understand","Find what stakeholders struggle with, look for options to solve it, and check that it fits the budget."],["Choose","Analyse the technology, choose what suits the situation, and start implementing it."],["Roll out","Start the change process, involve the stakeholders, and train people so they can use the new technology."],["Measure","Check whether the plan improved the organisation: faster work, lower cost and happier feedback."]],
  cv_sum:"I'm a senior software engineering student at PSU, specialising in digital transformation, and I expect to graduate in May 2027. I'm looking for a co-op opportunity. I believe I can bring a lot to the table: my technical background, my understanding of market trends, and the skills I've learned at university. I want to use my co-op to learn how a real workplace runs, and to learn from experienced colleagues.",
  cv_facts:["Riyadh, Saudi Arabia","Arabic and English","Graduating May 2027"]
});
Object.assign(T.ar,{
  headline:"طالب هندسة برمجيات في سنتي الأخيرة، في مسار التحول الرقمي بجامعة الأمير سلطان.",
  about:"أدوّر وش يحتاج العمل، وبعدها أستكشف الحلول الممكنة وأقيّمها.",
  how_a:"أؤمن إن التعلم ما يوقف عند شهادة أو منصب. أحب أستكشف وأكتشف أشياء جديدة، وأتابع وش الجديد في السوق.",
  how_p:[
    ["أخلّص مهامي.","أحرص إن مهامي تخلص، لأني أؤمن بالكفاءة والإنتاجية."],
    ["مرن.","ما أتقيد بدور واحد في المهمة، وما عندي مانع أجرب أرض جديدة، ودايم مستعد أدخل مجالات جديدة."],
    ["أدوّر السبب الأساسي.","تحليل المشاكل أقوى شي عندي، وهذا شي خذيته من دراستي الهندسية. أدوّر السبب الأساسي، وبعدها أحلل ليش ووين وكيف نحلها بأقل تكلفة وأكبر فايدة."],
    ["أسمع غيري.","منفتح على وجهات النظر الثانية وأتقبّل النقد، لأني أقدر أتعلم من غيري، خصوصًا أصحاب الخبرة في المجال."],
    ["أتحمّل غلطي.","ما أستحي أسأل إذا ضعت، وأتحمّل المسؤولية كاملة إذا غلطت. الاعتراف بالغلط باب أتعلم منه شي جديد."]
  ],
  do_h:"أدوار أتطلع أجربها",
  do_ba_w:"يفهم نطاق العمل ووش يحتاج، وبعدها يحلل الخيارات عشان يحسّن النتيجة.",
  do_pr_w:"يعرف المنتج طول عمره، ويدوّر الفجوات وترندات السوق الجديدة والتحسينات الممكنة، عشان يعطي أصحاب المصلحة نتيجة أفضل.",
  do_pr_flow:["الفكرة","التوثيق","التنفيذ","الإطلاق","التقاعد"],
  do_pm_w:"يفهم نطاق المشروع والنتيجة المتوقعة، ويخطط الطريقة حسب القيود: الوقت والتكلفة.",
  toolsh:"أدوات جربتها واشتغلت عليها",
  edudeg:"بكالوريوس هندسة البرمجيات\n(مسار التحول الرقمي)",
  eduend:"مايو 2027",
  whyh:"ليش اخترت مسار التحول الرقمي",
  whyq:"كل يوم تقريبًا *تطلع* تقنية جديدة.",
  whyx:"إنك تفهم التقنية الجديدة، وتحلل هل نقدر فعلًا نستفيد منها ونطلع منها قيمة، مهارة أشوف إن السوق اليوم محتاجها كثير.",
  dt_k:"وش يعني التحول الرقمي؟",
  dt_def:"التحول الرقمي *عملية مستمرة* لتطبيق تقنيات جديدة عشان *تتحسن تجربة أصحاب المصلحة*.",
  dt_steps:[["افهم","وش يتعب أصحاب المصلحة، ودوّر خيارات تحلها، وتأكد إنها داخل الميزانية."],["اختر","حلل التقنية، واختر اللي يناسب الوضع، وابدأ تطبقها."],["طبّق","ابدأ عملية التغيير، وخلّ أصحاب المصلحة جزء منها، ودرّب الناس عشان يقدرون يستخدمون التقنية الجديدة."],["قِس","حلل هل الخطة حسّنت المنشأة: أسرع، وأقل تكلفة، وردود فعل أحسن."]],
  cv_sum:"طالب هندسة برمجيات في سنتي الأخيرة بجامعة الأمير سلطان، متخصص في التحول الرقمي، ومتوقع أتخرج مايو 2027. أدوّر فرصة تدريب تعاوني. أشوف إني أقدر أضيف كثير: خلفيتي التقنية، وفهمي لترندات السوق، والمهارات اللي تعلمتها في الجامعة. وأبي أستفيد من التدريب عشان أتعلم كيف يمشي الشغل الحقيقي، وأتعلم من زملاء عندهم خبرة.",
  cv_facts:["الرياض، السعودية","عربي وإنجليزي","أتخرج مايو 2027"]
});

/* ===== Copy round 13 (21 Dec): no project pages. Roles jump to the project; a link to the app itself where it is online ===== */
Object.assign(T.en,{app_open:"Open the app",ro_open:"See the project"});
Object.assign(T.ar,{app_open:"افتح التطبيق",ro_open:"شوف المشروع"});

/* ===== Copy round 14 (21 Dec): Arabic in the user's own words. What/Why/When stay English in both languages.
   The Ma'al business view loses its "The name" note in both languages. ===== */
Object.assign(T.ar,{
  about:"أبحث عن وش ينقص المشروع، وأستكشف الحلول الممكنة وأقيّمها.",
  how_a:"أؤمن إن التعلم ما يوقف عند شهادة أو منصب. أحب أتعلم وأكتشف أشياء جديدة، وأتابع وش الجديد في السوق.",
  how_p:[
    ["حريص على إنهاء أشغالي.","أحرص إن أشغالي تخلص، لأني أؤمن بالكفاءة والإنتاجية."],
    ["مرن.","أقدر أشتغل وأتعلم، وما عندي مانع أجرب أشياء خارج مجالي، ودايم مستعد أدخل مجالات جديدة."],
    ["أبحث عن جذور المشاكل.","تحليل المشاكل هو أكثر شي أتميز فيه، وهذا الشي تعلمته من خلال دراستي للهندسة. أوصل لجذر المشكلة، وبعدها أحلل ليش ووين وكيف نحلها بأقل تكلفة وأكبر فايدة."],
    ["أسمع غيري.","منفتح على وجهات النظر الثانية وأتقبّل النقد، لأني أقدر أتعلم من غيري، خصوصًا أصحاب الخبرة في المجال."],
    ["أتحمّل أخطائي.","ما أستحي أسأل إذا ضعت، وأتحمّل المسؤولية كاملة إذا غلطت. الاعتراف بالغلط باب أتعلم منه شي جديد."]
  ],
  do_h:"أدوار مهتم أشتغل فيها",
  ro_ba_q:"What",ro_pr_q:"Why",ro_pm_q:"When",
  do_add:"اللي تضيفه لي الهندسة",
  do_ba_x:"الهندسة علمتني أحل المشاكل خطوة بخطوة: أفهم المشكلة، أفككها لأجزاء، وأوصل لحل واضح يقدر المطور يبدأ فيه على طول.",
  do_pr_flowh:"دورة حياة المنتج",
  do_pr_flow:["الفكرة","التدوين","التنفيذ","الإطلاق","التقاعد"],
  do_pr_x:"أبدأ من المتطلبات، وأقدر أقعد مع المطورين ونحسب كم تكلّف كل ميزة.",
  do_pm_x:"بدأت مشروع من المتطلبات لين صار تطبيق شغّال، فأعرف وين تتأخر جداول البرمجيات.",
  ro_pm_e:"منصة فعاليات الجامعة: مسكت المتطلبات وتصميم البرنامج، وبعدها كملت مع فريقي البناء والاختبار.",
  whyq:"كل يوم *تطلع* لنا تقنية جديدة بالسوق."
});
Object.assign(T.en,{do_pr_flowh:"Product lifecycle"});
T.en.bv_maal=T.en.bv_maal.filter(n=>n[0]!=="The name");
T.ar.bv_maal=T.ar.bv_maal.filter(n=>n[0]!=="الاسم");

/* ===== Copy round 15: the role labels read The What, The Why, The When in both languages ===== */
Object.assign(T.en,{ro_ba_q:"The What",ro_pr_q:"The Why",ro_pm_q:"The When"});
Object.assign(T.ar,{ro_ba_q:"The What",ro_pr_q:"The Why",ro_pm_q:"The When"});

/* ===== Copy round 16 (21 Dec): Business and Tech views rebuilt from the project files themselves
   (Ma'al: final report v54/v65, owner guides 2 to 5, status and change reports, proposal, schema, "What MA'AL can do";
   lifecycle analysis: research brief, work split, all three deck versions; Campus Events: SE311 SRS v2.0 and the CS340 group chat).
   Every number is quoted from those files. ===== */
Object.assign(T.en,{
  bv_maal:[
    ["The problem","Young Saudi small businesses rarely get financing, because banks ask for collateral and audited accounts they don't have. Under SAMA's Open Banking framework a business can now share its own bank transactions, and those say a lot about how it runs."],
    ["Who has it","The owner, who can't see when cash will run short or how much Zakat is due, and the lender, who has no clear, Sharia-compatible way to read those transactions."],
    ["What exists now","Products such as Lean with Synapse, Orbii and Tarabut with Qarar already use transaction data for lenders. Their public descriptions don't mention a Sharia screen, a Zakat calculation or decisions anyone can re-run."],
    ["The idea","Read the transactions once into one profile of 71 measures. Three lenses read it (credit, cash forecast, unusual transactions) and two rule-based modules sit beside them (Sharia screening and Zakat). The markup is fixed at signing, and any late-payment penalty goes to charity."],
    ["One decision","A business with a 5.57% chance of not repaying lands in group B, at a fixed 6.5% markup. The instalment may use at most 40% of what it can afford, so it gets SAR 47,000 over 12 months. A firm with only 35 days of history is refused instead of guessed."],
    ["My part","I owned the cash forecast and the unusual-transaction check: the lens that warns before cash runs out, and the one that flags payments that don't fit a business's own pattern."],
    ["The result","The team got an A+. The examiner's evaluation: \"The work on this project is very impressive.\""]
  ],
  tv_maal:[
    ["Data","No Saudi SME transaction data was available, so we generated about 12.5 million transactions for 11,000 businesses, calibrated to SAMA point-of-sale bulletins, the Monsha'at register and GASTAT. The engine was also checked on Berka, a real bank dataset."],
    ["Credit","Regularised logistic regression on 58 features. Cross-validated AUC 0.591, which is 88.8% of the best any model can reach on this data (0.666), and 0.721 on the real bank data. It beat XGBoost (0.594 against 0.584), so we kept the simpler model that explains itself exactly."],
    ["Forecast (mine)","A 90-day moving average, chosen on a validation window and tested once on untouched days: median error 0.323 against 0.376 for the 30-day baseline. On a fresh population of 944 businesses it also beat ARIMA (0.348) and Prophet (0.467)."],
    ["Unusual transactions (mine)","An Isolation Forest fitted to each business on its own, plus fixed rules. Every flag carries a reason, never a fraud label. It catches 0.93 of a held-out round-trip transfer type and misses re-sent duplicates, which we reported."],
    ["Trust","Every decision carries a SHA-256 receipt, and a verifier re-runs it byte for byte. 141 tests pass, and a script checks every quoted number against its source. A failed fairness audit and a real-versus-synthetic gap of 0.152 (limit 0.10) were reported, not tuned away."],
    ["API and app","FastAPI over DuckDB: five core routes (profile, credit, forecast, anomaly, Zakat) plus health, business list and scenarios, behind an API key with rate limiting. The credit route answers in 124 ms (median). Web app in Next.js 16, React 19, TypeScript and Tailwind 4, in Arabic and English."]
  ],
  bv_plm:[
    ["The problem","Zamil's ASY air-cooled screw chillers have three gaps: no single controlled record of every variant's configuration, no path for field data back to Zamil, and no record that follows one unit from design to retirement."],
    ["Who has it","Zamil Air Conditioners, part of SENAAT. The ASY range has 35 sizes, from 50 to 590 tons, so a wrong configuration or a fault found late costs real money."],
    ["What exists now","Design runs on Creo and Windchill+, the factory on Oracle Cloud. But controller readings stay with the building operator, fault details are re-typed from the customer's description, and service findings aren't shown going back to engineering."],
    ["The idea","One lifecycle record per chiller, linked by serial number and fed by the systems Zamil already has. Start with a read-only pilot on 10 chillers at 2 sites, and expand only when each phase earns the next: 0 to 6, 6 to 18, then 18 to 36 months."],
    ["The decision","We scored five concepts on gap coverage (70%), feasibility (20%) and affordability (10%). The Lifecycle Twin won with 3.80 out of 5, ahead of the Passport at 3.50, while scoring lowest on feasibility and cost. We said so on the slide."],
    ["How we'd measure it","At least 95% configuration traceability by month 12, at least 80% of alerts actionable by month 18, and diagnosis 20% faster by month 18. No savings figure is promised before a baseline exists."],
    ["Using AI honestly","ChatGPT generated the five concepts and the matrix in three prompts. We recalculated every total, found no arithmetic error, and flagged the scores that had no evidence behind them."]
  ],
  tv_plm:[
    ["Systems mapped","PTC Creo and Windchill+ for design, Oracle Cloud ERP and MES for the factory, Incorta for analytics, the ASY controller (BACnet, Modbus and GSM alarms) and a ThingWorx proof of concept."],
    ["Target state","Approved configuration, factory and commissioning records, and verified field data feed one serial-linked record. A diagnostic model compares expected and observed behaviour, a technician confirms, and confirmed findings go back to engineering as controlled changes."],
    ["The pilot","Read-only, so the chiller's own controls stay independent. It measures only what is accessible and approved: entering and leaving water temperature, outdoor temperature, compressor status and alarms."],
    ["Evidence","Every Zamil fact came from a cited source, and anything unsourced was labelled an assumption. Two case studies: Kaeser (data before a new business model) and Johnson Controls (remote chiller diagnosis, vendor-reported, so its savings were not carried over)."]
  ],
  bv_cem:[
    ["The problem","Events at PSU are announced through WhatsApp groups, email and social media, and nothing shows everything that's on in one place. Students miss events they would have gone to."],
    ["Who has it","Organisers, who track attendance by hand and keep no record after the semester, and students, who register in one place and sign in at another."],
    ["The idea","Treat each event as one record. Registration, attendance and feedback all hang on the same event and the same person, so an organiser sees who registered, who came and what they thought, and the record outlasts the semester."],
    ["How it was built","It started in SE311 as a requirements spec I led (version 2.0, 15 November 2025): eight feature areas, every requirement prioritised. In CS340 it became a database: I split the work, wrote the SQL and reviewed the rest. Then it became a working web app."],
    ["One decision","The first ER diagram gave each user a single role, so a student who also runs a club couldn't exist in it. I flagged it before anything was built, and each role became its own table."]
  ],
  tv_cem:[
    ["Requirements","Measurable targets: QR check-in confirmed in 1.5 seconds or less, 95% of pages in 4 seconds at 50 users, capacity enforced, organisers alerted at 80% and 100%, reminders 24 hours and 1 hour before. Sign-up accepts only @psu.edu.sa emails."],
    ["Stack","Node with Express 5, a Supabase PostgreSQL database, and plain HTML, CSS and JavaScript pages. No build step."],
    ["Data model","Ten tables: User, with student, faculty, event organiser and admin as their own tables, then Event, registration, saved events, attendance and feedback. Because roles live in their own tables, one person can be added to more than one."],
    ["The API","Five routers, one per feature, each with ten queries: five plain reads and writes, and five that answer real questions, such as the attendance rate per event, who registered but never came, and which events are running out of room."],
    ["Decisions","Supabase's relationship cache wasn't set up, so the API does the joins itself. A check-in query flags a registration that's already checked in, so nobody is counted twice. QR check-in is in the spec; the app so far records attendance without it."]
  ]
});
Object.assign(T.ar,{
  bv_maal:[
    ["المشكلة","المنشآت السعودية الصغيرة والجديدة نادرًا تحصل تمويل، لأن البنوك تطلب ضمانات وقوائم مالية مدققة ما عندها. والحين مع إطار المصرفية المفتوحة من ساما، تقدر المنشأة تشارك عملياتها البنكية، وهذي العمليات تقول كثير عن وضعها."],
    ["مين المتأثر","صاحب المنشأة، اللي ما يدري متى بتشح السيولة ولا كم عليه زكاة، والممول، اللي ما عنده طريقة واضحة ومتوافقة مع الشريعة يقرا فيها هالعمليات."],
    ["وش الموجود","فيه منتجات مثل Lean مع Synapse و Orbii و Tarabut مع Qarar تستخدم بيانات العمليات للممولين. بس وصفها المنشور ما يذكر فحص شرعي ولا حساب زكاة ولا قرارات تقدر تعيد تشغيلها."],
    ["الفكرة","نقرا العمليات مرة وحدة ونطلع ملف واحد فيه 71 مؤشر. ثلاث عدسات تقراه (الائتمان، توقع السيولة، العمليات الغريبة) وجنبها وحدتين بالقواعد (الفحص الشرعي والزكاة). الهامش ثابت من التوقيع، وأي غرامة تأخير تروح للخير."],
    ["قرار من البداية للنهاية","منشأة احتمال تعثرها 5.57% تطيح في الفئة B بهامش ثابت 6.5%. القسط ما يتعدى 40% من قدرتها، فتاخذ 47,000 ريال على 12 شهر. ومنشأة عندها 35 يوم بيانات بس تنرفض بدل ما نخمّن."],
    ["دوري","مسكت توقع السيولة وكشف العمليات الغريبة: العدسة اللي تنبّه قبل ما تخلص السيولة، والعدسة اللي تأشر على أي دفعة ما تشبه نمط المنشأة نفسها."],
    ["النتيجة","الفريق خذ A+. وتقييم المحكّم: \"The work on this project is very impressive\"."]
  ],
  tv_maal:[
    ["البيانات","ما فيه بيانات عمليات لمنشآت سعودية متاحة، فولّدنا قرابة 12.5 مليون عملية لـ 11,000 منشأة، معايرة على نشرات نقاط البيع من ساما وسجل منشآت والهيئة العامة للإحصاء. وجربنا المحرك على Berka، بيانات بنك حقيقية."],
    ["الائتمان","انحدار لوجستي منتظم على 58 مؤشر. AUC بالتحقق المتقاطع 0.591، يعني 88.8% من أعلى شي يوصله أي نموذج على هالبيانات (0.666)، و 0.721 على البيانات الحقيقية. وغلب XGBoost (0.594 مقابل 0.584)، فثبتنا النموذج الأبسط اللي يشرح نفسه بالضبط."],
    ["التوقع (شغلي)","متوسط متحرك 90 يوم، اخترناه على نافذة تحقق وجربناه مرة وحدة على أيام ما انلمست: الخطأ الوسيط 0.323 مقابل 0.376 لخط الأساس 30 يوم. وعلى 944 منشأة جديدة غلب ARIMA (0.348) و Prophet (0.467)."],
    ["العمليات الغريبة (شغلي)","Isolation Forest لكل منشأة لحالها، ومعه قواعد ثابتة. كل تأشيرة معها سبب، وما فيه أبد وصف احتيال. يمسك 0.93 من نوع تحويل دائري مخفي عنه، ويفوّت الدفعات المكررة اللي تنرسل مرة ثانية، وذكرنا هالشي."],
    ["الموثوقية","كل قرار معه إيصال SHA-256، وأداة تعيد تشغيله وتطابقه بايت ببايت. 141 اختبار ناجح، وسكربت يطابق كل رقم منشور مع مصدره. وفشل اختبار العدالة وفجوة 0.152 بين الحقيقي والمولّد (الحد 0.10) ذكرناهم بدل ما نعدّل عليهم."],
    ["الـ API والتطبيق","FastAPI فوق DuckDB: خمس مسارات أساسية (الملف، الائتمان، التوقع، العمليات الغريبة، الزكاة) ومعها مسارات للحالة وقائمة المنشآت والسيناريوهات، كلها بمفتاح API وحد للطلبات. مسار الائتمان يرد في 124 ملي ثانية (الوسيط). والتطبيق بـ Next.js 16 و React 19 و TypeScript و Tailwind 4، بالعربي والإنجليزي."]
  ],
  bv_plm:[
    ["المشكلة","مبردات ASY الحلزونية من الزامل فيها ثلاث فجوات: ما فيه سجل واحد مضبوط لإعدادات كل نسخة، ولا طريق ترجع فيه بيانات الموقع للزامل، ولا سجل يتبع الوحدة من التصميم لين تنسحب."],
    ["مين المتأثر","الزامل للمكيفات، التابعة لصناعات (SENAAT). سلسلة ASY فيها 35 مقاس من 50 لين 590 طن، فإعداد غلط أو عطل ينكشف متأخر يكلف فلوس."],
    ["وش الموجود","التصميم على Creo و Windchill+، والمصنع على Oracle Cloud. بس قراءات المتحكم تبقى عند مشغّل المبنى، وتفاصيل العطل تنكتب من كلام العميل، وملاحظات الصيانة ما يبين إنها ترجع للهندسة."],
    ["الفكرة","سجل حياة واحد لكل مبرد، مربوط برقمه التسلسلي ويتغذى من الأنظمة اللي عند الزامل أصلًا. نبدأ بتجربة للقراءة بس على 10 مبردات في موقعين، ونتوسع بس إذا كل مرحلة استاهلت اللي بعدها: من 0 لـ 6، ومن 6 لـ 18، ومن 18 لـ 36 شهر."],
    ["القرار","قيّمنا خمس أفكار على تغطية الفجوات (70%) وإمكانية التنفيذ (20%) والتكلفة (10%). فاز التوأم الرقمي لدورة الحياة بـ 3.80 من 5، قدام فكرة الجواز بـ 3.50، مع إنه أقلها في إمكانية التنفيذ والتكلفة، وقلناها على الشريحة."],
    ["كيف نقيس","تتبع الإعدادات 95% أو أكثر بالشهر 12، و80% أو أكثر من التنبيهات تستاهل تصرف بالشهر 18، والتشخيص أسرع بـ 20% بالشهر 18. وما نوعد بأي توفير قبل ما يكون عندنا خط أساس."],
    ["استخدمنا الذكاء الاصطناعي بأمانة","ChatGPT طلّع الأفكار الخمس والمصفوفة في ثلاث طلبات. حسبنا كل المجاميع من جديد وما لقينا غلط حسابي، وأشرنا على الدرجات اللي ما وراها دليل."]
  ],
  tv_plm:[
    ["الأنظمة اللي رسمناها","PTC Creo و Windchill+ للتصميم، و Oracle Cloud ERP و MES للمصنع، و Incorta للتحليلات، ومتحكم ASY (BACnet و Modbus وتنبيهات GSM)، وتجربة ThingWorx."],
    ["الوضع المستهدف","الإعدادات المعتمدة وسجلات المصنع والتشغيل وبيانات الموقع الموثقة كلها تصب في سجل واحد مربوط بالرقم التسلسلي. نموذج تشخيص يقارن المتوقع بالفعلي، والفني يأكد، والملاحظة المؤكدة ترجع للهندسة كتعديل مضبوط."],
    ["التجربة","للقراءة بس، فأنظمة المبرد نفسه تبقى مستقلة. تقيس بس اللي متاح وموافق عليه: حرارة الماء الداخل والطالع، حرارة الجو، حالة الضاغط والتنبيهات."],
    ["الأدلة","كل معلومة عن الزامل جاية من مصدر موثق، واللي بدون مصدر كتبناه كافتراض. ودراستين حالة: Kaeser (البيانات قبل نموذج عمل جديد) و Johnson Controls (تشخيص المبردات عن بعد، أرقامه من الشركة نفسها، فما نقلنا توفيره)."]
  ],
  bv_cem:[
    ["المشكلة","فعاليات الجامعة تنعلن في قروبات الواتساب والإيميل والسوشال ميديا، وما فيه مكان واحد يوريك كل اللي قاعد يصير. والطلاب تفوتهم فعاليات كانوا بيحضرونها."],
    ["مين المتأثر","المنظمين، اللي يسجلون الحضور بيدهم وما يبقى عندهم سجل بعد الترم، والطلاب، اللي يسجلون في مكان ويحضرون في مكان ثاني."],
    ["الفكرة","كل فعالية سجل واحد. التسجيل والحضور والتقييم كلها على نفس الفعالية ونفس الشخص، فالمنظم يشوف مين سجل ومين حضر ووش رأيهم، والسجل يبقى بعد الترم."],
    ["كيف انبنى","بدأ في مادة SE311 كمواصفات متطلبات قدتها أنا (النسخة 2.0، 15 نوفمبر 2025): ثمان مجالات، وكل متطلب له أولوية. وفي CS340 صار قاعدة بيانات: قسمت الشغل، وكتبت الـ SQL، وراجعت الباقي. وبعدها صار تطبيق ويب شغّال."],
    ["قرار واحد","أول مخطط ER عطى كل مستخدم دور واحد بس، فالطالب اللي يمسك نادي ما ينفع يكون موجود فيه. نبهت عليه قبل ما ينبني أي شي، وصار كل دور له جدول لحاله."]
  ],
  tv_cem:[
    ["المتطلبات","أهداف تنقاس: تأكيد الحضور بالـ QR في ثانية ونص أو أقل، و95% من الصفحات في 4 ثواني مع 50 مستخدم، والسعة محكومة، وتنبيه المنظم عند 80% و100%، وتذكير قبل بيوم وقبل بساعة. والتسجيل يقبل بس إيميلات @psu.edu.sa."],
    ["التقنيات","Node مع Express 5، وقاعدة بيانات Supabase PostgreSQL، وصفحات HTML و CSS و JavaScript عادية. بدون خطوة بناء."],
    ["نموذج البيانات","عشر جداول: User، والطالب وعضو هيئة التدريس والمنظم والمشرف كل واحد له جدول، وبعدها الفعالية والتسجيل والفعاليات المحفوظة والحضور والتقييم. ولأن كل دور له جدول، الشخص الواحد ينضاف لأكثر من دور."],
    ["الـ API","خمس راوترات، واحد لكل ميزة، وكل واحد فيه عشر استعلامات: خمس قراءة وكتابة عادية، وخمس تجاوب أسئلة حقيقية، مثل نسبة الحضور لكل فعالية، ومين سجل وما جا، وأي فعاليات قربت تمتلي."],
    ["القرارات","ذاكرة العلاقات في Supabase ما كانت مضبوطة، فالـ API يسوي الربط بنفسه. واستعلام الحضور يأشر على التسجيل اللي سبق وحضر، فما أحد ينحسب مرتين. والحضور بالـ QR موجود في المواصفات، والتطبيق للحين يسجل الحضور بدونه."]
  ]
});

/* ===== Copy round 16b: the code-summary lines match the files (core routes, no unsourced CRM, ten tables) ===== */
T.en.tvs_maal=["credit   = logistic_regression(l2)","forecast = naive90        # mine","anomaly  = isolation_forest # mine","duckdb + fastapi (5 core routes)","sha256 receipt, 141 tests pass"];
T.en.tvs_plm=["PTC Creo + Windchill+","Oracle Cloud ERP / MES","Incorta analytics","ASY: BACnet, Modbus, GSM","join key = serial number"];
T.en.tvs_cem=["express 5 + supabase (postgres)","10 tables, user -> student/faculty/organizer/admin","5 routers x 10 queries","joins merged in the api layer","no duplicate check-in"];

/* ===== Copy round 17: "Where I have practised it" from the project files. "we" where the files do not say whose part it was ===== */
Object.assign(T.en,{
  ro_ba_e:"Zamil ASY chillers: we mapped their systems, named three gaps and scored five concepts in a weighted matrix. In SE311 I led the Campus Events requirements spec: eight feature areas, every requirement prioritised and measurable.",
  ro_pr_e:"Ma'al, our senior project, graded A+: one platform for small-business owners and lenders. I owned two of its parts: the cash forecast and the unusual-transaction check.",
  ro_pm_e:"Campus Events: I led the requirements in SE311. In CS340 I split our phase into three tasks, took the SQL myself, reviewed my teammates' parts and caught an ER design flaw before it was built."
});
Object.assign(T.ar,{
  ro_ba_e:"مبردات ASY من الزامل: رسمنا أنظمتهم، وحددنا ثلاث فجوات، وقيّمنا خمسة مفاهيم في مصفوفة قرار موزونة. وفي SE311 قدت مواصفات متطلبات فعاليات الجامعة: ثمان مجالات، وكل متطلب له أولوية وينقاس.",
  ro_pr_e:"مآل، مشروع التخرج اللي خذينا فيه A+: منصة وحدة لأصحاب المنشآت الصغيرة والممولين. مسكت جزئين منها: توقع السيولة وكشف العمليات الغريبة.",
  ro_pm_e:"منصة فعاليات الجامعة: مسكت المتطلبات وتصميم البرنامج، وبعدها كملت مع فريقي البناء والاختبار. وفي CS340 قسمت مرحلتنا لثلاث مهام، ومسكت الـ SQL بنفسي، وراجعت شغل الفريق، ونبهت على غلط في مخطط ER قبل ما ينبني."
});

/* ===== Copy round 18 (22 Dec): every Business view answers the same three things: why it was started, what it covers, which gap it fills.
   Extra notes only where Abdulelah asked: how AI helped (IS454, deck slide 7), the three courses (Campus Events), the 2034 plan (WC26).
   The worked credit decision and the lifecycle KPIs moved to the Tech views. ===== */
Object.assign(T.en,{
  plm_t:"Product life cycle analysis",
  afc_w:"The 2027 Asian Cup is being played in my home country, and I noticed there was no app made for it. So I built one that covers the whole tournament: its history, its matches and its live scores.",
  wc_w:"I couldn't find one app dedicated to the World Cup, so I built one during the 2026 tournament. It's also a demo for a bigger project I want to build for World Cup 2034 in Saudi Arabia.",
  bv_maal:[
    ["Why we started it","Young Saudi small businesses rarely get financing, because banks ask for collateral and audited accounts they don't have. Under SAMA's Open Banking framework they can now share their own bank transactions, and those say a lot about how a business runs."],
    ["What it covers","One platform for the owner and the lender. It reads the transactions once and gives a credit decision, a 90-day cash forecast, flags on unusual transactions, a Sharia screen and the Zakat due."],
    ["The gap it fills","Products such as Lean with Synapse, Orbii and Tarabut with Qarar already read transactions for lenders. Their public descriptions don't mention a Sharia screen, a Zakat calculation or decisions anyone can re-run. Ma'al has all three."],
    ["My part","I owned the cash forecast and the unusual-transaction check. The team got an A+, and the examiner wrote: \"The work on this project is very impressive.\""]
  ],
  bv_plm:[
    ["Why we started it","Zamil builds ASY chillers in 35 sizes, from 50 to 590 tons, but loses sight of each unit once it's installed. A wrong configuration or a fault found late costs real money."],
    ["What it covers","The whole life of one product, from design to retirement: which systems hold its data today, and a 36-month plan to connect them, starting with a read-only pilot on 10 chillers at 2 sites."],
    ["The gaps it fills","Three of them: no single controlled record of each variant, no path for field data back to Zamil, and no record that follows one unit through its life. Our answer is one digital record per chiller, linked by its serial number."],
    ["How we took advantage of AI","We used ChatGPT in three steps: generate five concepts aimed at our three gaps, score them in a weighted matrix, then critique its own scores. That gave us more options and a clear way to compare them. We rechecked every total, and the Lifecycle Twin won with 3.80 out of 5."]
  ],
  bv_afc:[
    ["Why I started it","The tournament is being played in my home country, Saudi Arabia. I noticed there was no app designed for it, and that people would end up following it on the usual live-score apps."],
    ["What it covers","The whole tournament in one app: 24 teams and 51 matches, live scores, group tables, the knockout bracket, lineups, stats and goal alerts. It covers the history too, with past tournaments and head-to-head records."],
    ["The gap it fills","A general score app gives the Asian Cup one tab among hundreds of leagues. Here the tournament is the whole app, so a fan can follow it from the first match to the final, and look back at how the teams got here."]
  ],
  bv_wc:[
    ["Why I started it","It's the same problem as the Asian Cup. I couldn't find an app dedicated to the World Cup, so people followed the biggest tournament in football on general live-score apps."],
    ["What it covers","The whole 2026 World Cup in one app: 48 teams and 104 matches, live scores, 12 group tables, the knockout bracket, penalty shootouts, top scorers, squads and the tournament's history."],
    ["The gap it fills","One place made for one tournament. A fan opens it and everything is about the World Cup, from today's matches to the road to the final."],
    ["A demo for 2034","This is a demo for a bigger project I want to build for World Cup 2034 in Saudi Arabia: everything a fan needs, from the scores to the stadiums and how to get there."]
  ],
  bv_cem:[
    ["Why we started it","Events at PSU are announced through WhatsApp groups, email and social media, and nothing shows everything that's on in one place. Students miss events they would have gone to."],
    ["What it covers","The full life of a campus event: announcing it, registering, recording attendance and collecting feedback, for students and for the people who organise."],
    ["The gaps it fills","Students get one place to find events and register. Organisers stop tracking attendance by hand, and they keep a record of who registered, who came and what they thought after the semester ends."],
    ["Three courses, one project","The project moved with me through three courses: Requirements, then Design, then Database."]
  ]
});
T.en.tv_maal.push(["One decision, start to end","A business with a 5.57% chance of not repaying lands in group B, at a fixed 6.5% markup. The instalment may use at most 40% of what it can afford, so it gets SAR 47,000 over 12 months. A firm with only 35 days of history is refused instead of guessed."]);
T.en.tv_plm.push(["Targets","At least 95% configuration traceability by month 12, at least 80% of alerts actionable by month 18, and diagnosis 20% faster by month 18."]);
Object.assign(T.ar,{
  plm_t:"تحليل دورة حياة المنتج",
  afc_w:"كأس آسيا 2027 بتنلعب في ديرتي، ولاحظت إن ما فيه تطبيق مسوّى لها. فبنيت واحد يغطي البطولة كلها: تاريخها، ومبارياتها، ونتائجها لحظة بلحظة.",
  wc_w:"ما لقيت تطبيق مخصص لكأس العالم، فبنيت واحد وقت بطولة 2026. وهو بعد نسخة تجريبية لمشروع أكبر ودي أسويه لكأس العالم 2034 في السعودية.",
  bv_maal:[
    ["ليش بدأناه","المنشآت السعودية الصغيرة والجديدة نادرًا تحصل تمويل، لأن البنوك تطلب ضمانات وقوائم مالية مدققة ما عندها. والحين مع إطار المصرفية المفتوحة من ساما، تقدر المنشأة تشارك عملياتها البنكية، وهذي العمليات تقول كثير عن وضعها."],
    ["وش يغطي","منصة وحدة لصاحب المنشأة والممول. تقرا العمليات مرة وحدة وتطلع قرار ائتماني، وتوقع للسيولة لـ 90 يوم، وتنبيهات على العمليات الغريبة، وفحص شرعي، والزكاة المستحقة."],
    ["الفجوة اللي يسدها","فيه منتجات مثل Lean مع Synapse و Orbii و Tarabut مع Qarar تقرا العمليات للممولين. بس وصفها المنشور ما يذكر فحص شرعي ولا حساب زكاة ولا قرارات تقدر تعيد تشغيلها. ومآل فيه الثلاث."],
    ["دوري","مسكت توقع السيولة وكشف العمليات الغريبة. والفريق خذ A+، والمحكّم كتب: \"The work on this project is very impressive\"."]
  ],
  bv_plm:[
    ["ليش بدأناه","الزامل تصنّع مبردات ASY بـ 35 مقاس، من 50 لين 590 طن، بس يضيع أثر الوحدة بعد ما تنركب. وإعداد غلط أو عطل ينكشف متأخر يكلف فلوس، فدرسنا المنتج من التصميم لين ينسحب من الخدمة."],
    ["وش يغطي","حياة المنتج كاملة: كيف ينصمم وينصنع وينباع وينصان وينسحب، ووين بياناته اليوم، وخطة تربطها ببعض. الخطة تبدأ بتجربة للقراءة بس على 10 مبردات في موقعين، وتكبر على 36 شهر."],
    ["الفجوات اللي يسدها","ثلاث فجوات: ما فيه سجل واحد مضبوط لكل نسخة، ولا طريق ترجع فيه بيانات الموقع للزامل، ولا سجل يتبع الوحدة طول حياتها. وحلّنا سجل رقمي واحد لكل مبرد، مربوط برقمه التسلسلي."],
    ["كيف استفدنا من الذكاء الاصطناعي","استخدمنا ChatGPT على ثلاث خطوات: يطلّع خمس أفكار على قد فجواتنا الثلاث، ثم يقيّمها في مصفوفة موزونة، ثم ينتقد تقييمه بنفسه. عطانا خيارات أكثر وطريقة مرتبة نقارن فيها. وراجعنا كل المجاميع، وطلع التوأم الرقمي لدورة الحياة الأول بـ 3.80 من 5."]
  ],
  bv_afc:[
    ["ليش بدأته","البطولة بتنلعب في ديرتي السعودية. ولاحظت إن ما فيه تطبيق مصمم لها، وإن الناس بيتابعونها من تطبيقات النتائج العادية."],
    ["وش يغطي","البطولة كلها في تطبيق واحد: 24 منتخب و51 مباراة، والنتائج المباشرة، وجداول المجموعات، وشجرة الأدوار الإقصائية، والتشكيلات، والإحصائيات، وتنبيهات الأهداف. ويغطي التاريخ بعد: البطولات السابقة ومواجهات المنتخبات."],
    ["الفجوة اللي يسدها","تطبيق النتائج العام يعطي كأس آسيا خانة وحدة بين مئات الدوريات. هنا البطولة هي التطبيق كله، فالمشجع يتابعها من أول مباراة لين النهائي، ويرجع يشوف كيف وصلت المنتخبات لهنا."]
  ],
  bv_wc:[
    ["ليش بدأته","نفس مشكلة كأس آسيا. ما لقيت تطبيق مخصص لكأس العالم، فالناس كانوا يتابعون أكبر بطولة في الكورة من تطبيقات النتائج العامة."],
    ["وش يغطي","كأس العالم 2026 كله في تطبيق واحد: 48 منتخب و104 مباريات، والنتائج المباشرة، و12 مجموعة، وشجرة الأدوار الإقصائية، وركلات الترجيح، والهدافين، والقوائم، وتاريخ البطولة."],
    ["الفجوة اللي يسدها","مكان واحد مسوّى لبطولة وحدة. المشجع يفتحه وكل شي فيه عن كأس العالم، من مباريات اليوم لين الطريق للنهائي."],
    ["نسخة تجريبية لـ 2034","هذا نسخة تجريبية لمشروع أكبر ودي أسويه لكأس العالم 2034 في السعودية: كل اللي يحتاجه المشجع، من النتائج إلى الملاعب وكيف يوصل لها."]
  ],
  bv_cem:[
    ["ليش بدأناه","فعاليات الجامعة تنعلن في قروبات الواتساب والإيميل والسوشال ميديا، وما فيه مكان واحد يوريك كل اللي قاعد يصير. والطلاب تفوتهم فعاليات كانوا بيحضرونها."],
    ["وش يغطي","الفعالية من أولها لآخرها: الإعلان، والتسجيل، وتسجيل الحضور، وجمع الآراء، للطلاب وللي ينظمون."],
    ["الفجوات اللي يسدها","الطالب يلقى الفعاليات ويسجل من مكان واحد. والمنظم يفتك من تسجيل الحضور بيده، ويبقى عنده سجل بعد الترم: مين سجل، ومين حضر، ووش رأيهم."],
    ["ثلاث مواد ومشروع واحد","المشروع مشى معي في ثلاث مواد: المتطلبات، ثم التصميم، ثم قواعد البيانات."]
  ]
});
T.ar.tv_maal.push(["قرار من البداية للنهاية","منشأة احتمال تعثرها 5.57% تطيح في الفئة B بهامش ثابت 6.5%. القسط ما يتعدى 40% من قدرتها، فتاخذ 47,000 ريال على 12 شهر. ومنشأة عندها 35 يوم بيانات بس تنرفض بدل ما نخمّن."]);
T.ar.tv_plm.push(["الأهداف","تتبع الإعدادات 95% أو أكثر بالشهر 12، و80% أو أكثر من التنبيهات تستاهل تصرف بالشهر 18، والتشخيص أسرع بـ 20% بالشهر 18."]);

/* ===== Copy round 19 (22 Dec): the user's own Arabic edits. The roles name the role played on each project, in general terms:
   no course codes, figures or grades. "My part" is gone from both Ma'al views, and its gap reads for someone outside finance. ===== */
Object.assign(T.en,{
  ro_ba_e:"On the Product life cycle analysis project, I played the role of a business analyst: I looked at how the business works today, found the gaps, and compared the possible solutions.",
  ro_pr_e:"On Ma'al, I played the role of a product manager: who the product is for, what they need, and why each part is worth building.",
  ro_pm_e:"On Campus Events, I played the role of a project manager: I turned the requirements into clear tasks, divided them across the team, and followed the work to the end."
});
Object.assign(T.ar,{
  ro_ba_e:"في مشروع تحليل دورة حياة المنتج، كان دوري محلل أعمال: أفهم كيف يمشي الشغل اليوم، وأحدد وين الفجوات، وأقارن بين الحلول الممكنة قبل ما نوصي بواحد منها.",
  ro_pr_e:"في مشروع مآل، كان دوري مدير منتج: أفهم المنتج لمين، ووش يحتاجون منه، وليش كل جزء فيه يستاهل ينبني.",
  ro_pm_e:"في مشروع فعاليات الجامعة، كان دوري مدير مشروع: أحوّل المتطلبات لمهام واضحة، وأقسمها على الفريق، وأتابع الشغل لين يخلص.",
  afc_w:"كأس آسيا 2027 بتنلعب بالسعودية، ولاحظت إن ما فيه تطبيق مصمم لتغطيتها. فبنيت واحد يغطي البطولة كلها: تاريخها، ومبارياتها، ونتائجها لحظة بلحظة.",
  cv_sum:"طالب هندسة برمجيات رهيب، في سنتي الأخيرة بجامعة الأمير سلطان، متخصص في التحول الرقمي، ومتوقع أتخرج مايو 2027. أدوّر فرصة تدريب تعاوني. أشوف إني أقدر أضيف كثير: خلفيتي التقنية، وفهمي لترندات السوق، والمهارات اللي تعلمتها في الجامعة. وأبي أستفيد من التدريب عشان أتعلم كيف يمشي الشغل الحقيقي، وأتعلم من زملاء عندهم خبرة."
});
/* one note of a view, by its place in the list */
const setNote=(l,k,i,x,h)=>{T[l][k][i]=[h||T[l][k][i][0],x]};
setNote("en","bv_maal",2,"Most tools that read bank transactions are made for the lender, so the owner is left guessing: will the cash run out, and how much Zakat is due? Ma'al gives both the same clear picture, with the reason behind every decision.");
setNote("en","bv_maal",3,"The owner knows early when cash will be short, and has more than paperwork to show a lender. The lender gets a decision that's easy to check.","Who benefits");
setNote("en","tv_maal",2,T.en.tv_maal[2][1],"Forecast");
setNote("en","tv_maal",3,T.en.tv_maal[3][1],"Unusual transactions");
setNote("en","bv_plm",0,"Zamil builds ASY chillers in 35 sizes, from 50 to 590 tons, but loses sight of each unit once it's installed. Wrong configurations and faults are found late, which costs money, so we studied the product from design to disposal.");
setNote("en","bv_plm",1,"The whole life of the product: how it is designed, built, sold and disposed of, where its data sits today, and a 36-month plan to connect it all, starting with a read-only pilot (10 chillers, 2 sites).");
setNote("en","bv_afc",0,"The tournament is being played in Saudi Arabia. I noticed there was no app designed to cover it, and that people would end up following it on the usual live-score apps.");
setNote("en","bv_cem",0,"Events at PSU are announced at random: sometimes in WhatsApp groups, sometimes by email, sometimes on social media. No platform shows the PSU community what's on, so students and faculty miss events they wanted to attend.");
setNote("ar","bv_maal",0,"المنشآت السعودية الصغيرة والجديدة نادرًا تحصل تمويل، لأن البنوك تطلب ضمانات وقوائم مالية دقيقة، والمنشأة ما عندها. والحين مع إطار المصرفية المفتوحة من ساما، تقدر المنشأة تشارك عملياتها البنكية، وهذي العمليات توضح الكثير عن وضعها.");
setNote("ar","bv_maal",2,"أغلب الأدوات اللي تقرا العمليات البنكية مسوّاة للممول، وصاحب المنشأة يبقى يخمّن: هل فلوسي بتكفي؟ وكم عليّ زكاة؟ مآل يعطي الاثنين نفس الصورة الواضحة في مكان واحد، ويوضح السبب ورا كل قرار.");
setNote("ar","bv_maal",3,"صاحب المنشأة يعرف بدري إذا السيولة بتقل، ويصير عنده شي يوريه الممول غير الأوراق. والممول يوصله قرار سهل يفهمه وسهل يتأكد منه.","مين يستفيد");
setNote("ar","tv_maal",2,T.ar.tv_maal[2][1],"التوقع");
setNote("ar","tv_maal",3,T.ar.tv_maal[3][1],"العمليات الغريبة");
setNote("ar","bv_plm",0,"الزامل تصنّع مبردات ASY بـ 35 مقاس، من 50 لين 590 طن، بس للأسف يضيع أثر الوحدة بعد ما تتركب. والإعدادات الغلط والأعطال تنكشف متأخر، وهذا الشيء يكلف فلوس، فدرسنا المنتج من التصميم لين طريقة التخلص منه.");
setNote("ar","bv_plm",1,"حياة المنتج كاملة: كيف يتم تصميمه وكيف ينصنع ويباع وكيف تتم عملية التخلص منه، ووين بياناته اليوم، وخطة تربط جميع ما سبق ببعض. الخطة تبدأ بتجربة للقراءة بس على 10 مبردات في موقعين، وتكبر على مدار 36 شهر.");
setNote("ar","bv_afc",0,"البطولة بتنلعب بالسعودية. ولاحظت إن ما فيه تطبيق مصمم لتغطيتها، وإن الناس بيتابعونها من تطبيقات النتائج العادية.");
setNote("ar","bv_cem",0,"فعاليات الجامعة يتم الإعلان عنها بشكل عشوائي، مرة في قروبات الواتساب ومرة بالإيميل ومرات بالسوشال ميديا، وما فيه منصة توضح لمنسوبي الجامعة الفعاليات اللي قاعدة تصير. الطلاب وأعضاء هيئة التدريس تفوتهم فعاليات هم كانوا مهتمين بحضورها.");
setNote("en","bv_plm",3,"We used ChatGPT in three steps: generate five concepts for our three gaps, score them in a weighted matrix, then critique its own scores. That gave us more options to compare. We rechecked every total, and the Lifecycle Twin won with 3.80 out of 5.");
T.en.tvs_maal=["credit   = logistic_regression(l2)","forecast = naive90","anomaly  = isolation_forest","duckdb + fastapi (5 core routes)","sha256 receipt, 141 tests pass"];
T.en.afc_w="The 2027 Asian Cup is being played in Saudi Arabia, and I noticed there was no app made to cover it. So I built one that covers the whole tournament: its history, its matches and its live scores.";

/* ===================================================================== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const PH=()=>matchMedia("(max-width:900px),(hover:none) and (pointer:coarse)").matches;
let lang="en";const t=k=>T[lang][k];
const esc=x=>String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const ptag=p=>(lang==="ar"&&p.tagAr)||p.tag;
/* the picked project as a large pill beside its title, with its logo when it has one */
const bigPill=p=>p.logo?`<img class="plogo" src="${p.logo}" alt="${esc(ptag(p))}" width="84" height="84" decoding="async">`:"";
const tagHTML=p=>`<span class="tag ${p.white?"w":""}" style="--c:var(--${p.color})">${esc(ptag(p))}</span>`;
const hl=x=>`<span class="hl">${x}</span>`;
const ARROW='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';
const SEAL='<svg width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="20" r="12"/><path d="M17 30l-3 13 10-5 10 5-3-13"/><path d="M19 20l4 4 7-8"/></svg>';

/* ---------- the opening: my name in ASCII ----------
   After the shaded-glyph look of instagram.com/ansenjeo (none of its code or images are used). The name is set on a hidden
   canvas and read back cell by cell: how much of the cell is ink, and which way the letter's edge runs through it. Inside a
   letter a cell gets a glyph from a light-to-dense ramp; on an edge it gets a stroke that follows the edge ( - / | \ ).
   A band of light sweeps across and brightens and re-picks the glyphs it passes; the glyphs sway a little all the time;
   touching the name sends ripples out in rings of ( ) / \ - . Drawn on one canvas, coloured cell by cell. */
const RAMP=" .:-=+*#%@",EDGE_CH=["-","/","|","\\"],CYCLE="}{-@#%&*+=<>/\\|$";
let ART=null,artOn=false;
const hexRGB=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const rampCols=(a,b,n)=>{const A=hexRGB(a),B=hexRGB(b);return Array.from({length:n},(_,i)=>{const k=i/(n-1);return `rgb(${A.map((v,j)=>Math.round(v+(B[j]-v)*k)).join(",")})`})};
/* preview of the binary style: ?style=binary draws the name in 0s and 1s only */
const BINNAME=new URLSearchParams(location.search).get("style")==="binary";
function artPalette(){
  return root.dataset.theme==="dark"
    ?{l:[rampCols("#4b5563","#f8fafc",10),rampCols("#1e3a8a","#93c5fd",10)],g:rampCols("#bfdbfe","#ffffff",10),amb:"rgba(170,180,195,.30)",rip:"#93c5fd"}
    :{l:[rampCols("#64748b","#0f172a",10),rampCols("#3b82f6","#1e3a8a",10)],g:rampCols("#0284c7","#075985",10),amb:"rgba(80,90,105,.26)",rip:"#2563eb"};  /* light: darker ramps so the name reads on white */
}
function buildArt(){
  const box=$("#nameart");if(!box)return;
  let cv=box.querySelector("canvas");if(!cv){cv=document.createElement("canvas");box.append(cv)}
  const ar=lang==="ar";const lines=ar?[T.ar.fname,T.ar.lname]:[T.en.fname,T.en.lname];
  const W=Math.max(240,box.clientWidth),cw=(PH()?Math.max(4.2,W/84):Math.max(5.2,Math.min(7.4,W/128)))*(ar?.86:1),ch=cw/0.6;
  const fam=ar?'"IBM Plex Sans Arabic",sans-serif':"Ubuntu,sans-serif";
  const off=document.createElement("canvas"),g=off.getContext("2d",{willReadFrequently:true});
  g.font=`700 100px ${fam}`;const wid=Math.max(...lines.map(l=>g.measureText(l).width));
  const k=ar?1.14:1,maxH=(PH()?Math.min(innerHeight*.26,240):Math.min(innerHeight*.44,400))*(ar?1.45:1);  /* Arabic names are short and wide: let them grow taller */
  const F=Math.min(W*.97/wid*100,maxH/(lines.length*k+.15)),lh=F*k,H=lh*lines.length+F*.15;
  const cols=Math.floor(W/cw),rows=Math.ceil(H/ch);
  off.width=Math.ceil(cols*cw);off.height=Math.ceil(rows*ch);
  g.font=`700 ${F}px ${fam}`;g.fillStyle="#000";g.textAlign=ar?"right":"left";g.textBaseline="alphabetic";
  lines.forEach((l,i)=>g.fillText(l,ar?off.width-2:2,(i+1)*lh-(ar?F*.3:F*.17)));
  /* where each letter of the first name ends, for the typing intro */
  const lx=[...lines[0]].map((_,k)=>g.measureText(lines[0].slice(0,k+1)).width);
  const tint=document.createElement("canvas"),tg=tint.getContext("2d"),tp=artPalette();tint.width=off.width;tint.height=off.height;
  tg.font=`700 ${F}px ${fam}`;tg.textAlign=ar?"right":"left";tg.textBaseline="alphabetic";
  lines.forEach((l,i)=>{tg.fillStyle=tp.l[i][9];tg.fillText(l,ar?tint.width-2:2,(i+1)*lh-(ar?F*.3:F*.17))});
  const d=g.getImageData(0,0,off.width,off.height).data,ow=off.width,V=new Float32Array(cols*rows);
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const x0=Math.floor(c*cw),x1=Math.min(ow,Math.floor((c+1)*cw)),y0=Math.floor(r*ch),y1=Math.min(off.height,Math.floor((r+1)*ch));
    let s=0,n=0;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){s+=d[(y*ow+x)*4+3];n++}
    V[r*cols+c]=n?s/(n*255):0;
  }
  const at=(c,r)=>c<0||r<0||c>=cols||r>=rows?0:V[r*cols+c],cells=[];
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const i=r*cols+c,v=V[i];
    if(v<.07)continue;
    const gx=(at(c+1,r)-at(c-1,r))/cw,gy=(at(c,r+1)-at(c,r-1))/ch,mag=Math.hypot(gx*cw,gy*ch);
    let e=-1;
    if(v<.82&&mag>.28){const a=(Math.atan2(-gx,-gy)*180/Math.PI+360)%180;e=a<22.5||a>=157.5?0:a<67.5?1:a<112.5?2:3}
    const light=.62+.38*(1-(c/cols)*.55-(r/rows)*.25);
    cells.push({c,r,i,e,ln:(r+.5)*ch>lh?1:0,s:Math.min(1,.34+v*light*.8+(rnd(i*3.7)-.5)*.08),ph:rnd(i*1.9)*9});
  }
  const dpr=Math.min(2,devicePixelRatio||1);
  cv.width=Math.round(cols*cw*dpr);cv.height=Math.round(rows*ch*dpr);cv.style.width=cols*cw+"px";cv.style.height=rows*ch+"px";
  const ctx=cv.getContext("2d");ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.font=`700 ${ch*.98}px "JetBrains Mono",monospace`;ctx.textBaseline="top";
  ART={cv,ctx,cols,rows,cw,ch,cells,tint,pal:artPalette(),last:0,still:reduce,lx,lh,ar,W:off.width,rv:ART&&ART.rv||null};
  drawArt(performance.now());
}
function drawArt(t){
  const A=ART;if(!A)return;const {ctx,cols,cw,ch,cells,pal}=A;
  ctx.clearRect(0,0,cols*cw,A.rows*ch);
  const R=A.rv;
  if(!R){ctx.globalAlpha=root.dataset.theme==="dark"?.16:PH()?.3:.2;ctx.drawImage(A.tint,0,0,A.tint.width,A.tint.height);ctx.globalAlpha=1}
  const gp=A.still?-1e4:((t/1000*24)%(cols+140))-70,tick=Math.floor(t/170),B=new Map();
  const put=(key,col,x,y,chr)=>{let b=B.get(key);if(!b){b=[col,[]];B.set(key,b)}b[1].push(x,y,chr)};
  for(const cell of cells){
    const x=cell.c*cw,y=cell.r*ch;
    /* intro: the first line shows only up to the letter being typed, the second line wipes in afterwards */
    if(R){const lim=cell.ln?R.x1:R.x0;if(A.ar?x<A.W-lim:x>=lim)continue}
    const dx=cell.c-gp-cell.r*.5,gust=A.still?0:Math.exp(-(dx*dx)/110);
    const jit=A.still?0:(rnd(cell.i*1.3+Math.floor(tick+cell.ph))>.9?(rnd(cell.i+tick)>.5?1:-1):0);
    const b=Math.min(1,cell.s+gust*.55),lvl=Math.max(1,Math.min(9,Math.round(b*9)+jit));
    const chr=BINNAME?((A.still?(cell.i*7+cell.r)%3:Math.floor(t/140+cell.ph*3+cell.c*.5+cell.r*.3))%2?"1":"0"):A.still?(cell.e>=0?EDGE_CH[cell.e]:RAMP[lvl]):CYCLE[(Math.floor(t/110+cell.ph*2+cell.c*.45+cell.r*.2)%CYCLE.length+CYCLE.length)%CYCLE.length];
    if(gust>.38)put("g"+lvl,pal.g[lvl],x,y,chr);else put(cell.ln+"_"+lvl,pal.l[cell.ln][lvl],x,y,chr);
  }
  B.forEach(([col,list])=>{
    ctx.fillStyle=col;
    for(let i=0;i<list.length;i+=3)ctx.fillText(list[i+2],list[i],list[i+1]);
  });
  if(R&&R.caret&&Math.floor(t/420)%2===0){ctx.fillStyle=pal.l[1][7];const cx=A.ar?A.W-R.x0-cw*1.4:R.x0+cw*.4;ctx.fillRect(cx,ch*.6,cw*.9,A.lh-ch*1.6)}
  ctx.globalAlpha=1;
}
function artLoop(now){
  if(!artOn)return;requestAnimationFrame(artLoop);if(!ART)return;   /* keep the loop alive until the name has been built */
  if(now-ART.last<33)return;ART.last=now;
  drawArt(now);
}
/* ---------- the intro: "Abdulelah" types itself in the middle of the screen, then flies into its place on the page ----------
   It is the real hero canvas: during the intro everything else is hidden (html.intro), the canvas is scaled and moved to the
   centre, the first line is revealed letter by letter (110ms each) with a blinking caret, then the canvas glides home
   (900ms, strong ease-in-out) while the rest of the page fades in, and the second line wipes in. Once per visit; a tap or a
   key skips it; reduced motion and deep links never see it (the class is only set by the inline script in <head>). */
let introDone=false;
function endIntro(){
  if(introDone)return;introDone=true;
  const cv=ART&&ART.cv;if(cv){cv.getAnimations().forEach(x=>x.cancel());cv.style.transform="";cv.style.transformOrigin=""}
  if(ART)ART.rv=null;
  root.classList.remove("intro");root.classList.add("intro-out");setTimeout(()=>root.classList.remove("intro-out"),1400);
  try{sessionStorage.setItem("intro","1")}catch(e){}
  removeEventListener("pointerdown",endIntro);removeEventListener("keydown",endIntro);
}
function runIntro(){
  if(!root.classList.contains("intro"))return;
  if(!ART||reduce){root.classList.remove("intro");return}
  scrollTo(0,0);
  const A=ART,cv=A.cv,r=cv.getBoundingClientRect(),vw=innerWidth,vh=innerHeight;
  const firstW=A.lx[A.lx.length-1]+4,fx=A.ar?A.W-firstW:0;   /* the first name inside the canvas: left-aligned in English, right-aligned in Arabic */
  const s=Math.min(vw*.84/firstW,vh*.42/A.lh,PH()?2.4:1.9);
  const tx=vw/2-r.left-s*(fx+firstW/2),ty=vh/2-r.top-s*A.lh/2;
  cv.style.transformOrigin="0 0";cv.style.transform=`translate(${tx}px,${ty}px) scale(${s})`;
  A.rv={x0:0,x1:0,caret:true};startArt();
  addEventListener("pointerdown",endIntro);addEventListener("keydown",endIntro);
  const n=A.lx.length;let k=0;
  const type=()=>{if(introDone)return;A.rv.x0=A.lx[k]+2+A.cw;k++;if(k<n)setTimeout(type,110);else setTimeout(fly,420)};
  setTimeout(type,350);
  function fly(){
    if(introDone)return;A.rv.caret=false;
    root.classList.add("intro-out");root.classList.remove("intro");
    const from=cv.style.transform;cv.style.transform="";
    const an=cv.animate([{transform:from},{transform:"translate(0,0) scale(1)"}],{duration:900,easing:"cubic-bezier(.77,0,.175,1)"});
    an.onfinish=()=>{
      if(introDone)return;const t0=performance.now(),W=A.W;
      const wipe=now=>{if(introDone||!A.rv)return;const p=Math.min(1,(now-t0)/520),e=1-Math.pow(1-p,3);A.rv.x1=W*e;if(p<1)requestAnimationFrame(wipe);else endIntro()};
      requestAnimationFrame(wipe);
    };
  }
}
function startArt(){if(reduce||artOn)return;artOn=true;requestAnimationFrame(artLoop)}
function stopArt(){artOn=false}
{
  new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?startArt():stopArt()),{threshold:.02}).observe($("#about"));
  let rt=0,lw=innerWidth;addEventListener("resize",()=>{if(innerWidth===lw)return;lw=innerWidth;clearTimeout(rt);rt=setTimeout(buildArt,150)});
}
/* ---------- the night sky: glyph stars that twinkle, and falling stars that streak across in characters ----------
   One canvas, fixed behind every page, so the whole site shares the opening's background. A falling star is a bright head with a
   trail of slanted strokes that fades out; they come every second or two, and a click or a tap throws one from there. */
function makeSky(secSel,cvSel,opt={}){
  const S={on:false,last:0,stars:[],met:[],next:0,ctx:null};
  function build(){
    const sec=$(secSel),cv=$(cvSel);if(!sec||!cv)return;
    const w=opt.fixed?root.clientWidth:sec.clientWidth,h=opt.fixed?Math.max(innerHeight,root.clientHeight)+120:sec.clientHeight,cw=PH()?11:14,ch=cw*1.7,dpr=Math.min(2,devicePixelRatio||1);
    cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);cv.style.width=w+"px";cv.style.height=h+"px";
    const ctx=cv.getContext("2d");ctx.setTransform(dpr,0,0,dpr,0,0);ctx.font=`600 ${ch*.8}px "JetBrains Mono",monospace`;ctx.textBaseline="middle";ctx.textAlign="center";
    const cols=Math.ceil(w/cw),rows=Math.ceil(h/ch),stars=[],dens=opt.density||.952;
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const i=r*cols+c;if(rnd(i*3.17+(opt.seed||11))>dens)stars.push({x:c*cw+cw/2,y:r*ch+ch/2,ph:rnd(i*1.7)*6.28,sp:.6+rnd(i*2.3)*1.6,big:rnd(i*9.1)>.86})}
    Object.assign(S,{cv,ctx,stars,w,h,cw,ch});draw(performance.now());
  }
  function spawn(t,x,y){
    const dir=Math.random()<.5?-1:1,ang=(22+Math.random()*20)*Math.PI/180,sp=(PH()?300:420)+Math.random()*220;
    S.met.push({x:x!=null?x:Math.random()*S.w,y:y!=null?y:-20+Math.random()*S.h*.35,vx:Math.cos(ang)*sp*dir,vy:Math.sin(ang)*sp,t0:t,len:10+Math.floor(Math.random()*8)});
  }
  function draw(t){
    if(!S.ctx)return;const {ctx,cw,ch}=S,dark=root.dataset.theme==="dark"||opt.dark;
    ctx.clearRect(0,0,S.w,S.h);
    const starC=opt.starColor||(dark?"#c9c9d4":"#5a5a63"),bigC=dark?"#a592ff":"#6c4dff";
    for(const s of S.stars){const tw=reduce?.6:.5+.5*Math.sin(t/1000*s.sp+s.ph);
      ctx.globalAlpha=(dark?.2:.16)+tw*(dark?.5:.38);ctx.fillStyle=s.big?bigC:starC;ctx.fillText(s.big?(tw>.7?"+":"*"):(tw>.6?"'":"."),s.x,s.y)}
    if(!reduce){
      if(t>S.next){spawn(t);S.next=t+(opt.every||1300)*(.55+Math.random()*.9)}
      S.met=S.met.filter(m=>{const k=(t-m.t0)/1000,x=m.x+m.vx*k,y=m.y+m.vy*k;return x>-200&&x<S.w+200&&y<S.h+120});
      for(const m of S.met){
        const k=(t-m.t0)/1000,hx=m.x+m.vx*k,hy=m.y+m.vy*k,sp=Math.hypot(m.vx,m.vy),ux=-m.vx/sp,uy=-m.vy/sp;
        const slash=m.vx<0?"/":"\\";
        for(let j=m.len;j>=0;j--){
          /* snap every glyph to the character grid, so the streak reads as text */
          const px=Math.round((hx+ux*j*cw*1.05)/cw)*cw+cw/2,py=Math.round((hy+uy*j*cw*1.05)/ch)*ch+ch/2,a=1-j/(m.len+1);
          ctx.globalAlpha=a*(j?.85:1);
          ctx.fillStyle=j===0?(dark?"#ffffff":"#2a1a8a"):j<3?(dark?"#d9d0ff":bigC):(dark?"#8f7cff":"#9b88ff");
          ctx.fillText(j===0?"*":j<3?"+":j%3===0?"·":slash,px,py);
        }
      }
    }
    ctx.globalAlpha=1;
  }
  function loop(now){if(!S.on)return;requestAnimationFrame(loop);if(now-S.last<33)return;S.last=now;draw(now)}
  const sec=$(secSel);
  (opt.tap?$(opt.tap):sec).addEventListener("pointerdown",e=>{if(reduce||!S.ctx||e.target.closest("a,button"))return;const r=S.cv.getBoundingClientRect();spawn(performance.now(),e.clientX-r.left,e.clientY-r.top)});
  new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!reduce){if(!S.on){S.on=true;requestAnimationFrame(loop)}}else S.on=false}),{threshold:.02}).observe(sec);
  let rt=0,lw=innerWidth;addEventListener("resize",()=>{if(innerWidth===lw)return;lw=innerWidth;clearTimeout(rt);rt=setTimeout(build,180)});
  return {build,draw};
}
const SKY=makeSky("body","#sky",{every:1300,fixed:true,tap:"#about"});
const buildSky=()=>SKY.build();

/* the photograph: media/me.jpg. Until it is there, the pill shows a monogram instead of a broken image. */
{
  const img=$("#photo"),mono=$("#mono");
  img.addEventListener("load",()=>{if(img.naturalWidth){mono.hidden=true;img.hidden=false}});
  img.addEventListener("error",()=>{img.hidden=true;mono.hidden=false});
  if(img.complete&&!img.naturalWidth){img.hidden=true;mono.hidden=false}
}
function renderHero(){
  $("#h1name").textContent=t("fname")+" "+t("lname");
  $(".sticker").style.clipPath=scallopPoly();
  $("#photo").setAttribute("alt",$("#photo").hidden?"":t("name"));$("#mono").textContent=lang==="ar"?"ع":"A";
  const draw=()=>{buildArt();buildSky()};
  const drawGo=()=>{draw();runIntro()};
  if(document.fonts&&document.fonts.load){Promise.all([document.fonts.load("700 80px Ubuntu"),document.fonts.load('700 80px "IBM Plex Sans Arabic"')]).then(drawGo,drawGo)}else drawGo();
}
function renderStatement(){
  $("#statement-h").innerHTML=t("about").split(" ").map((w,i)=>`<span class="wd${/software|البرامج|code|الكود/.test(w)?" acc":/business|الأعمال/.test(w)?" acc2":""}" style="--w:${i}">${w}</span>`).join(" ");
  /* How I work: about me as a person (round 3 draft). Arabic falls back to English until it is written. */
  const H=k=>T[lang][k]||T.en[k];
  $("#how-h").textContent=H("how_h");
  $("#how-a").innerHTML=esc(H("how_a")).replace("المبادئ",'<b lang="ar">المبادئ</b>');
  $("#howlist").innerHTML=H("how_p").map(([b,x])=>`<li><b>${esc(b)}</b> <span>${esc(x)}</span></li>`).join("");
}

/* ---------- first-visit moments for the statement and the roles ----------
   Statement: the line holds big in the middle for a beat, then glides to its place (1.5s, strong ease-in-out); the four
   points then pop in 110ms apart with a small overshoot. Roles: the three panels rise in 110ms apart; the question words
   decode out of the same glyphs as the name (650ms); then the first panel opens. Each plays once; reduced motion skips them. */
const SCR="}{-@#%&*+=<>/\\|$";
function scramble(el,txt,ms){const n=[...txt],t0=performance.now();
  const step=now=>{const p=Math.min(1,(now-t0)/ms),k=Math.floor(p*n.length);el.textContent=n.map((ch,i)=>i<k||ch===" "?ch:SCR[Math.floor(Math.random()*SCR.length)]).join("");if(p<1)requestAnimationFrame(step);else el.textContent=txt};
  requestAnimationFrame(step)}
function playStatement(){
  const sec=$("#statement"),big=$("#statement-h");if(!sec||!big||sec.dataset.played)return;sec.dataset.played=1;
  big.classList.add("in");
  const r=big.getBoundingClientRect(),s=sec.getBoundingClientRect();
  const dx=s.left+s.width/2-(r.left+r.width/2),dy=s.top+s.height/2-(r.top+r.height/2);
  /* phones: no zoom and no sideways move, the line is already as wide as the screen; it only rises from the middle */
  const far=PH()?`translateY(${dy}px)`:`translate(${dx}px,${dy}px) scale(1.16)`;
  const an=big.animate([{transform:far,opacity:0},{offset:.12,transform:far,opacity:1},{offset:.4,transform:far},{transform:"none"}],{duration:1600,easing:"cubic-bezier(.77,0,.175,1)"});
  an.onfinish=()=>sec.classList.remove("st-hold");
}
function playTools(){
  const sec=$("#build"),b=$("#build .badge");if(!sec||!b||sec.dataset.played)return;sec.dataset.played=1;
  const an=b.animate([{transform:"scale(2.6)",opacity:0},{offset:.25,transform:"scale(2.6)",opacity:1},{transform:"scale(1)",opacity:1}],{duration:1300,easing:"cubic-bezier(.34,1.3,.64,1)"});
  an.onfinish=()=>sec.classList.remove("tl-hold");
}
function playRoles(){
  const sec=$("#do"),ps=$$("#rpanels .rp");if(!sec||!ps.length||sec.dataset.played)return;sec.dataset.played=1;
  const open=ps.find(p=>p.classList.contains("on"));if(open)open.classList.remove("on");
  sec.classList.remove("ro-hold");
  ps.forEach((p,i)=>p.animate([{transform:`translateY(90px) rotate(${i%2?2:-2}deg)`,opacity:0},{transform:"none",opacity:1}],{duration:700,delay:i*110,easing:"cubic-bezier(.23,1,.32,1)",fill:"backwards"}));
  setTimeout(()=>{$$("#rpanels .rp-q,#rpanels .rp-qb").forEach(el=>scramble(el,el.textContent,650))},380);
  setTimeout(()=>{if(open)open.classList.add("on")},1050);
}
if(!reduce){
  $("#statement").classList.add("st-hold");$("#do").classList.add("ro-hold");$("#build").classList.add("tl-hold");
  /* if the section comes into view while the intro is still running, wait for it to finish, then play if still on screen */
  const play=el=>{if(root.classList.contains("intro"))return setTimeout(()=>play(el),200);const r=el.getBoundingClientRect();if(r.top<innerHeight*.5&&r.bottom>innerHeight*.5){if(el.id==="statement")playStatement();else if(el.id==="build")playTools();else playRoles()}};
  /* two ways: once a page has left the screen completely it is reset, so it plays again whether you come back scrolling down or up */
  const HOLD={statement:"st-hold",do:"ro-hold",build:"tl-hold"};
  const reset=el=>{if(!el.dataset.played)return;delete el.dataset.played;el.getAnimations({subtree:true}).forEach(x=>{if(!(x instanceof CSSAnimation||x instanceof CSSTransition))x.cancel()});el.classList.add(HOLD[el.id])};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.intersectionRatio>=.6)play(e.target);else if(!e.isIntersecting)reset(e.target)}),{threshold:[0,.6]});
  io.observe($("#statement"));io.observe($("#do"));io.observe($("#build"));
}
/* ---------- what I do ---------- */
/* ordered by the question each role answers: what (business analyst), why (product), when (project) */
const DO=[{k:"ba",color:"violet"},{k:"pr",color:"mango"},{k:"pm",color:"mint"}];
/* the three roles as full-colour panels: one is open at a time and shows the role, what engineering adds, and the project
   where I have practised it (its button opens that project). Closed panels are strips with the name running up the side. */
const ROLE_PROJ={pr:"maal",pm:"cem",ba:"plm"};
let roleSel=0;
function renderDo(){
  $("#rpanels").innerHTML=DO.map((d,i)=>{const on=i===roleSel,id="rp-"+d.k;
    return `<article class="rp${on?" on":""}" data-q="${t("ro_"+d.k+"_q")}" style="--c:var(--${d.color});--on:${d.color==="violet"?"#fff":"#17171c"}" data-i="${i}">
      <button type="button" class="rp-tab" id="${id}-t" aria-expanded="${on}" aria-controls="${id}-b"><b class="rp-q">${t("ro_"+d.k+"_q")}</b><span>${t("do_"+d.k+"_t")}</span></button>
      <div class="rp-body" id="${id}-b" role="region" aria-labelledby="${id}-t">
        <div class="rp-in">
          <p class="rp-qb" aria-hidden="true">${t("ro_"+d.k+"_q")}</p><h3>${t("do_"+d.k+"_t")}</h3>
          <p class="rp-what">${t("do_"+d.k+"_w")}</p>${T[lang]["do_"+d.k+"_flow"]?`<ol class="rp-flow" aria-label="${t("do_"+d.k+"_flowh")}"><li class="lbl">${t("do_"+d.k+"_flowh")}</li>${T[lang]["do_"+d.k+"_flow"].map(s=>`<li>${s}</li>`).join("")}</ol>`:""}
          <div class="rp-cols">
            <div class="rp-c"><h4>${t("do_add")}</h4><p>${t("do_"+d.k+"_x")}</p></div>
            <div class="rp-c"><h4>${t("ro_done")}</h4><p>${t("ro_"+d.k+"_e")}</p>
              <button type="button" class="rp-open" data-open="${ROLE_PROJ[d.k]}">${t("ro_open")}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></button></div>
          </div>
        </div>
      </div>
    </article>`}).join("");
}
function showRole(i){
  if(i===roleSel)return;roleSel=i;
  $$("#rpanels .rp").forEach((p,k)=>{const on=k===i;p.classList.toggle("on",on);p.querySelector(".rp-tab").setAttribute("aria-expanded",String(on))});
}
$("#rpanels").addEventListener("click",e=>{
  const o=e.target.closest("[data-open]");if(o){openPage(o.dataset.open);return}
  const p=e.target.closest(".rp-tab");if(p)showRole(+p.closest(".rp").dataset.i);
});

/* ---------- tools I have worked with: every tool, the AI ones included, drifts behind the badge in rows ----------
   Moving while on screen. The rows lean with the pointer, a logo grows under the pointer (or a tap) and says its name.
   Marks fetched from devicon and Simple Icons, kept in media/stack. Black marks turn white in dark mode. */
const AI=[["claude","Claude"],["claudecode","Claude Code"],["chatgpt","ChatGPT"],["gemini","Gemini"],["copilot","GitHub Copilot"]];
const STACK=[["python","Python"],["pandas","pandas"],["scikitlearn","scikit-learn"],["nextjs","Next.js"],["react","React"],["typescript","TypeScript"],["tailwindcss","Tailwind CSS"],["javascript","JavaScript"],["html5","HTML"],["css3","CSS"],["nodejs","Node.js"],["express","Express"],["supabase","Supabase"],["postgresql","PostgreSQL"],["git","Git"],["github","GitHub"],["githubactions","GitHub Actions"],["jira","Jira"],["cloudflare","Cloudflare"],["cloudflareworkers","Cloudflare Workers"],["java","Java"],["aws","AWS"],["vitest","Vitest"],["playwright","Playwright"],["linux","Linux"],["eclipse","Eclipse"]];
const MONO=new Set(["nextjs","express","github","linux","chatgpt","copilot"]);
const LOGO={"Python":"python","pandas":"pandas","scikit-learn":"scikitlearn","DuckDB":"duckdb","FastAPI":"fastapi","Next.js":"nextdotjs","React":"react","TypeScript":"typescript","Tailwind CSS":"tailwindcss","JavaScript (ES modules)":"javascript","JavaScript":"javascript","CSS":"css3","HTML":"html5","GitHub Pages":"github","GitHub Actions":"githubactions","Node test runner":"nodejs","Node.js":"nodejs","Cloudflare Workers":"cloudflareworkers","Express 5":"express","Supabase (PostgreSQL)":"supabase","SQL":"postgresql","Java":"java"};
LOGO["Next.js"]="nextjs";
const TOOLS=[];
const markHTML=k=>`<img class="lg${MONO.has(k)?" mono":""}" src="media/stack/${k}.svg" alt="" loading="lazy" decoding="async">`;
function scallop(n=22,r1=100,r2=91){let p="";for(let i=0;i<=n*2;i++){const a=i/(n*2)*Math.PI*2,r=i%2?r2:r1;p+=(i?"L":"M")+(110+Math.cos(a)*r).toFixed(1)+" "+(110+Math.sin(a)*r).toFixed(1)}return p+"Z"}
function renderTools(){
  const ALL=[...AI,...STACK].map((x,i)=>[x,rnd(i*13.7)]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
  const rows=5,need=Math.ceil(innerWidth*1.1/(PH()?70:112));
  $("#wall").innerHTML=Array.from({length:rows},(_,ri)=>{
    const part=ALL.filter((_,i)=>i%rows===ri),seq=[];while(seq.length<need)seq.push(...part);
    const one=seq.map(([k,n],i)=>`<li style="--s:${(.8+rnd(i*7+ri)*.45).toFixed(2)}" data-n="${n}">${markHTML(k)}</li>`).join("");
    return `<div class="wrow${ri%2?" rev":""}" style="--dur:${58+ri*8}s;--lean:${ri%2?-1:1}"><ul class="wtrack">${one}${one}</ul></div>`}).join("");
  $("#toollist").innerHTML=[...AI,...STACK].map(x=>`<li>${x[1]}</li>`).join("");
  $("#badgebg").innerHTML=`<path d="${scallop()}"/>`;
}
{
  const sec=$("#build");
  /* the wall is background only: it no longer follows the pointer or names logos on tap */
  /* the rows only move while the page is on screen */
  new IntersectionObserver(es=>es.forEach(e=>sec.classList.toggle("still",!e.isIntersecting)),{threshold:.02}).observe(sec);
  let rw=innerWidth,rt=0;addEventListener("resize",()=>{if(innerWidth===rw)return;rw=innerWidth;clearTimeout(rt);rt=setTimeout(renderTools,200)});
}

/* ---------- projects: a meeting room at night ----------
   The business view is on the screen on the far wall; the tech view is open in VS Code on my laptop on the desk, next to the
   coffee. The projects are notebooks stacked on the desk: pick one up and the wall screen changes channel to its business
   view while the laptop opens its file in a new tab. The VS Code tabs, the arrow keys and (on a phone) a sideways swipe on
   the room do the same. */
let fi=0,openId=null;
const NOTEC=["mango","mint","sky","coral"];
const fileOf=p=>(p.id==="cem"?"campus-events":p.id==="maal"?"maal":p.tag.toLowerCase())+".md";
function boardHTML(p){
  const L=T[lang],bv=L["bv_"+p.id]||[];
  return `<div class="bhead"><b class="bmark" style="--c:var(--${p.color})">${t("bizl")}</b><span class="btitle">${esc(L[p.id+"_t"])}</span></div>
    <div class="notes">${bv.map((r,i)=>`<div class="note" style="--nc:var(--${NOTEC[i%4]});--nr:${((rnd(i*3.1+PROJECTS.indexOf(p))-.5)*3).toFixed(1)}deg"><h4>${r[0]}</h4><p>${r[1]}</p></div>`).join("")}</div>`;
}
function codeLine(s){return esc(s).replace(/(=|\+|-&gt;|\bx\b)/g,'<span class="op">$1</span>').replace(/^([a-z0-9 ]+?)(\s*<span class="op">=)/,'<span class="vr">$1</span>$2').replace(/(\d[\d.,]*)/g,'<span class="nm">$1</span>')}
const VI={files:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="M20.5 20.5l-4.6-4.6"/>',git:'<circle cx="6" cy="5.5" r="2.3"/><circle cx="6" cy="18.5" r="2.3"/><circle cx="18" cy="8.5" r="2.3"/><path d="M6 7.8v8.4M18 10.8c0 3.4-3.6 3.9-10 5.6"/>',run:'<path d="M7 4.5l11 7.5-11 7.5z"/>',ext:'<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/><rect x="14" y="2.8" width="7" height="7" rx="1" transform="rotate(12 17.5 6.3)"/>'};
const vicon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${VI[k]}</svg>`;
function vscHTML(p){
  const L=T[lang],tv=L["tv_"+p.id]||[],tc=T.en["tvs_"+p.id]||[];
  const lines=[`<span class="h1"># ${t("techl")}: ${esc(L[p.id+"_t"])}</span>`,""];
  if(tc.length){lines.push('<span class="fence">```</span>');tc.forEach(s=>lines.push(codeLine(s)));lines.push('<span class="fence">```</span>',"")}
  tv.forEach(([h,x])=>{lines.push(`<span class="h2">## ${h}</span>`,`<span class="tx" dir="auto">${x}</span>`,"")});
  const tabs=PROJECTS.map((q,i)=>`<button type="button" class="vtab${q===p?" on":""}" data-pick="${i}" style="--c:var(--${q.color})"><i></i>${fileOf(q)}${q===p?'<b aria-hidden="true">×</b>':""}</button>`).join("");
  const tree=PROJECTS.map((q,i)=>`<button type="button" class="vfile${q===p?" on":""}" data-pick="${i}" style="--c:var(--${q.color})"><i></i>${fileOf(q)}</button>`).join("");
  const mini=lines.map((l,i)=>`<i style="width:${l?20+Math.round(rnd(i*7.7+PROJECTS.indexOf(p))*70):0}%;--mc:${/h1|h2/.test(l)?"#4ec9b0":/fence/.test(l)?"#6e7681":"#9aa0a6"}"></i>`).join("");
  return `<div class="vbar"><span class="vdots"><i></i><i></i><i></i></span><span class="vmenu">File&nbsp; Edit&nbsp; Selection&nbsp; View&nbsp; Go&nbsp; Run&nbsp; Terminal</span><span class="vsearch">${vicon("search")}portfolio</span></div>
    <div class="vbody">
      <div class="vact" aria-hidden="true"><span class="on">${vicon("files")}</span><span>${vicon("search")}</span><span>${vicon("git")}<em>3</em></span><span>${vicon("run")}</span><span>${vicon("ext")}</span></div>
      <div class="vside"><p class="vsh">EXPLORER</p><p class="vfold">▾ PORTFOLIO</p><p class="vfold sub">▾ projects</p>${tree}<p class="vfile plain"><i></i>README.md</p><p class="vfile plain"><i></i>index.html</p></div>
      <div class="ved">
        <div class="vtabs" role="tablist">${tabs}</div>
        <div class="vcrumb">portfolio › projects › <b>${fileOf(p)}</b></div>
        <div class="vmainc"><div class="vcode" tabindex="0" dir="ltr">${lines.map((l,i)=>`<div class="ln${i===0?" cur":""}" style="--k:${i}"><i>${i+1}</i><span>${l||"&nbsp;"}</span></div>`).join("")}</div><div class="vmini" aria-hidden="true">${mini}</div></div>
      </div>
    </div>
    <div class="vstatus"><span class="vbranch">${vicon("git")}main*</span><span>⊗ 0 &nbsp;⚠ 0</span><span class="sp"></span><span>Ln 1, Col 1</span><span>Spaces: 2</span><span>UTF-8</span><span>Markdown</span></div>`;
}
function ptopHTML(p,i){
  const L=T[lang],w=p.white?"w":"";
  /* a project that is online opens its own web page (Arabic page in Arabic, where there is one); the others are explored here, through the two views */
  const app=p.app?`<a class="plink applink" href="${(lang==="ar"&&p.appAr)||p.app}" target="_blank" rel="noopener">${t("app_open")}${ARROW}</a>`:"";
  return `<div class="pt-l" style="--c:var(--${p.color})">${bigPill(p)}<h3>${esc(L[p.id+"_t"])}</h3></div>
    <div class="pt-r">${app}</div>`;
}
function renderDeck(){
  $("#bigword").textContent=t("workh");
  $("#books").innerHTML=PROJECTS.map((p,i)=>`<button type="button" class="book" data-pick="${i}" style="--c:var(--${p.color});--k:${i};--on:${p.white?"#fff":"#0b0b0d"}" aria-label="${esc(T[lang][p.id+"_t"])}"><span>${esc(ptag(p))}</span></button>`).join("");
  $("#bookhint").textContent=t("bookhint");
  $("#pv-biz").textContent=t("bizl");$("#pv-tech").textContent=T[lang].techv||t("techl");
  selectProject(fi,true);
}
function selectProject(i,init){
  const n=PROJECTS.length;i=(i+n)%n;const changed=i!==fi;fi=i;const p=PROJECTS[i];
  $$("#books .book").forEach((b,k)=>{b.setAttribute("aria-pressed",String(k===i));b.classList.toggle("on",k===i)});
  $("#room").style.setProperty("--pc",`var(--${p.color})`);
  const fromChip=(!init&&changed&&!reduce)?$(`#books .book[data-pick="${i}"]`):null,fr=fromChip&&fromChip.getBoundingClientRect();
  $("#ptop").innerHTML=ptopHTML(p,i);
  /* the logo drops out of the chip that was tapped: it starts small at the chip's centre, falls past its place a touch and settles */
  const logo=$("#ptop .plogo");
  if(fr&&fr.width&&logo){const to=logo.getBoundingClientRect(),dx=fr.left+fr.width/2-(to.left+to.width/2),dy=fr.top+fr.height/2-(to.top+to.height/2),s0=fr.height/to.height;
    logo.animate([{transform:`translate(${dx}px,${dy}px) scale(${s0}) rotate(-14deg)`,opacity:0},{offset:.65,transform:"translate(0,8px) scale(1.07) rotate(3deg)",opacity:1},{transform:"none",opacity:1}],{duration:620,easing:"cubic-bezier(.23,1,.32,1)"})}
  const scr=$("#bscreen"),v=$("#vsc");
  if(init||!changed||reduce){scr.innerHTML=boardHTML(p);v.innerHTML=vscHTML(p);v.classList.remove("typing");return}
  /* the board: the old notes come down and the new ones go up one after another (40ms apart, 300ms each) */
  scr.innerHTML=boardHTML(p);
  scr.querySelectorAll(".bhead,.note").forEach((el,k)=>el.animate([{opacity:0,transform:"translateY(10px) scale(.97)"},{opacity:1,transform:"none"}],{duration:300,delay:k*40,easing:"cubic-bezier(.23,1,.32,1)",fill:"backwards"}));
  /* the laptop opens the file in a new tab and it writes itself in */
  v.innerHTML=vscHTML(p);v.classList.add("typing");
  $("#ptop").animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:300,easing:"cubic-bezier(.23,1,.32,1)"});
}
$("#projects").addEventListener("click",e=>{
  const o=e.target.closest("[data-open]");if(o){openPage(o.dataset.open);return}
  const k=e.target.closest("[data-pick]");if(k)selectProject(+k.dataset.pick);
  /* phone: one view at a time, business or tech */
  const v=e.target.closest(".pviews [data-view]");if(v){const room=$("#room");if(room.dataset.view===v.dataset.view)return;room.dataset.view=v.dataset.view;
    $$(".pviews [data-view]").forEach(b=>b.setAttribute("aria-selected",String(b===v)));
    const show=v.dataset.view==="tech"?room.querySelector(".laptop"):room.querySelector(".tv");
    if(!reduce)show.animate([{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:260,easing:"cubic-bezier(.23,1,.32,1)"})}
});
{let sx=0,sy=0;const sc=$("#room");
 sc.addEventListener("touchstart",e=>{if(e.touches.length!==1)return;sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
 sc.addEventListener("touchend",e=>{if(e.target.closest(".notes,.pviews"))return;const t0=e.changedTouches[0],dx=t0.clientX-sx,dy=t0.clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)selectProject(fi+(dx<0?1:-1))},{passive:true});}
addEventListener("keydown",e=>{
  if(pp.open||dlg.open||e.target.closest("input,textarea,select"))return;
  const r=$("#projects").getBoundingClientRect();if(r.top>innerHeight*.5||r.bottom<innerHeight*.5)return;
  if(e.key==="ArrowRight")selectProject(fi+(root.dir==="rtl"?-1:1));
  else if(e.key==="ArrowLeft")selectProject(fi+(root.dir==="rtl"?1:-1));
});
function showViewer(){}

/* ---------- the project page: a full page over the feed ---------- */
const pp=$("#ppage");
const dlTerm=(r)=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`;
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
function pageHTML(i){
  const p=PROJECTS[i],L=T[lang],n=PROJECTS.length,nx=PROJECTS[(i+1)%n];
  const rows=[["what",L[p.id+"_w"]],["who",L[p.id+"_who"]],["more",L[p.id+"_more"]]].filter(r=>r[1]);
  const mine=L[p.id+"_mine"],bv=L["bv_"+p.id]||[],tv=L["tv_"+p.id]||[],tc=T.en["tvs_"+p.id]||[];
  const links=p.links.filter(l=>l.href).map(l=>`<a class="plink" href="${l.href}" target="_blank" rel="noopener">${(lang==="ar"&&l.ar)||l.label}${ARROW}</a>`).join("");
  const stack=(p.stack||[]).map(s=>{const m=LOGO[s];return `<li>${m?markHTML(m,(TOOLS.find(x=>x[1]===m)||[])[2]):""}<span>${esc(s)}</span></li>`}).join("");
  const dl=l=>`<dl class="brief">${l.map(dlTerm).join("")}</dl>`;
  const video=p.video?`<section class="pp-video"><video controls playsinline preload="metadata" src="${p.video}"></video></section>`:"";
  const lens=p.demo?`<section class="pp-lens"><h3>${t("tab_lens")}</h3><div class="seg" role="group"><button type="button" data-lens="anomaly" aria-pressed="true">${t("lens_a")}</button><button type="button" data-lens="forecast" aria-pressed="false">${t("lens_f")}</button></div>${lensSVG()}<p class="lenscap" aria-live="polite">${t("lens_ca")}</p><p class="note">${t("sample")}</p></section>`:"";
  return `<div class="pp" style="--c:var(--${p.color});--on:${p.white?"#fff":"#0b0b0d"}">
    <header class="pp-top"><button class="pp-back" type="button" data-close>${ARROW.replace('d="M7 17L17 7M8 7h9v9"','d="M17 12H5M11 6l-6 6 6 6"')}${t("back")}</button><span class="pp-count">${i+1} / ${n}</span></header>
    <section class="pp-cover"><b class="pp-n" aria-hidden="true">${String(i+1).padStart(2,"0")}</b><div><p class="pp-tag">${tagHTML(p)}</p><h2 id="pp-h">${esc(L[p.id+"_h"]||L[p.id+"_t"])}</h2>${links?`<p class="pp-links">${links}</p>`:""}</div></section>
    <div class="pp-grid"><section class="pp-brief">${dl(rows.map(r=>[t(r[0]),r[1]]))}</section>${mine?`<section class="pp-mine"><h3>${t("tab_mine")}</h3><ul>${mine.map(m=>`<li>${m}</li>`).join("")}</ul></section>`:""}</div>
    <section class="pp-views" aria-label="${t("tab_views")}">
      <div class="pv pv-b"><h3><span class="dkchip">${t("bizl")}</span></h3>${dl(bv)}</div>
      <div class="pv pv-t"><h3><span class="dkchip t">${t("techl")}</span></h3>${tc.length?`<pre class="code" dir="ltr" lang="en">${tc.map(esc).join("\n")}</pre>`:""}${dl(tv)}</div>
    </section>
    ${lens}${video}
    ${stack?`<section class="pp-stack"><h3>${t("builtwith")}</h3><ul>${stack}</ul></section>`:""}
    <footer class="pp-end"><button class="btn" type="button" data-close>${t("back")}</button>
      <button class="btn go" type="button" data-next="${(i+1)%n}" style="--c:var(--${nx.color});--on:${nx.white?"#fff":"#0b0b0d"}"><span class="pp-nextl"><small>${t("nextp")}</small>${esc(T[lang][nx.id+"_t"])}</span>${ARROW}</button></footer>
  </div>`;
}
let ppIndex=0,ppBusy=false;
function fillPage(i){
  ppIndex=i;pp.innerHTML=pageHTML(i);openId=PROJECTS[i].id;selectProject(i,false,true);
  pp.querySelectorAll("[data-close]").forEach(b=>b.onclick=closePage);
  pp.querySelectorAll("[data-next]").forEach(b=>b.onclick=()=>{
    const j=+b.dataset.next,go=()=>{fillPage(j);pp.scrollTo({top:0});if(!reduce)pp.querySelector(".pp").animate([{opacity:0,transform:"translateY(14px)"},{opacity:1,transform:"none"}],{duration:300,easing:"cubic-bezier(.23,1,.32,1)"})};
    go()});
  pp.querySelectorAll("[data-lens]").forEach(b=>b.onclick=()=>{
    pp.querySelectorAll("[data-lens]").forEach(x=>x.setAttribute("aria-pressed",x===b));
    pp.querySelector(".chart").dataset.lens=b.dataset.lens;
    pp.querySelector(".lenscap").textContent=t(b.dataset.lens==="anomaly"?"lens_ca":"lens_cf");
  });
}
function openPage(id){
  const i=PROJECTS.findIndex(p=>p.id===id);if(i<0)return;
  if(dlg.open)dlg.close();selectProject(i,true);goId("projects");return;
  if(dlg.open)dlg.close();
  selectProject(i,true);
  fillPage(i);
  if(!pp.open)pp.showModal();
  pp.scrollTo({top:0});
  history.replaceState(null,"","#"+id);
  if(!reduce){pp.classList.remove("out");pp.classList.remove("in");void pp.offsetWidth;pp.classList.add("in")}
}
function closePage(){
  if(!pp.open||ppBusy)return;
  const done=()=>{pp.close();pp.classList.remove("in","out");ppBusy=false;history.replaceState(null,"",location.pathname+location.search);$("#projects").scrollIntoView({block:"start"})};
  if(reduce){done();return}
  ppBusy=true;pp.classList.add("out");setTimeout(done,220);
}
pp.addEventListener("cancel",e=>{e.preventDefault();closePage()});
function openDeep(id){openPage(id)}
document.addEventListener("click",e=>{const d=e.target.closest("[data-deep]");if(d){e.preventDefault();openPage(d.dataset.deep)}});

/* ---------- education: the degree on one side, why I chose the DX track on the other, set as a statement ---------- */
const EDU_START=new Date(2024,0,1),EDU_END=new Date(2027,6,31);
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.9 6.4 5.6 11.1 12 12-6.4.9-11.1 5.6-12 12-.9-6.4-5.6-11.1-12-12C6.4 11.1 11.1 6.4 12 0z"/></svg>';
/* Education, round 6: the degree, its dates and why I chose the track; beside it, what digital transformation means.
   It is a definition (a continuous process of bringing in new technology to improve the experience of the people an
   organisation serves and get more from what it does), then the four steps drawn as a cycle that starts again.
   While the page is on screen a highlight walks round the cycle, so the "it never stops" idea is seen, not just read. */
let dtTimer=null,dtK=0,dtComet=null;
const DT_COL=["mango","mint","sky","violet"];
const DT_IC=['<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>','<path d="M6 4v6a4 4 0 0 0 4 4h4M18 4v6a4 4 0 0 1-4 4"/><path d="M12 14v6"/>','<path d="M12 20V8M7 12l5-5 5 5"/><path d="M5 4h14"/>','<path d="M5 20V12M10 20V7M15 20v-5M20 20V4"/>'];
function renderEdu(){
  $("#edubg").innerHTML="";
  const q=t("whyq").replace(/\*(.+?)\*/g,'<em>$1</em>');
  $("#degree").innerHTML=`<p class="eduk">${t("eduh")}</p><h2 id="edu-h">${esc(t("edudeg")).split("\n").map(s=>`<span class="dl">${s}</span>`).join("")}</h2>
    <p class="eduw">${t("eduwhere")}</p>
    <div class="etl"><div><span>${t("ed_start")}</span><b>${t("edustart")}</b></div><i aria-hidden="true"></i><div><span>${t("ed_grad")}</span><b>${t("eduend")}</b></div></div>
    <div class="ewhy"><p class="whyk" id="why-h">${t("whyh")}</p><p class="whyq">${q}</p><p class="whyx">${t("whyx")}</p></div>`;
  const S=t("dt_steps");
  $("#why").innerHTML=`<p class="whyk">${t("dt_k")}</p>
    <p class="dt-def">${t("dt_def").replace(/\*(.+?)\*/g,"<b>$1</b>")}</p>
    <ol class="dt-cycle" aria-label="${t("dt_k")}"><svg class="dt-loopsvg" viewBox="0 0 100 100" aria-hidden="true"><rect class="dt-track" x="1" y="1" width="98" height="98" rx="9" pathLength="100"/><rect class="dt-comet" x="1" y="1" width="98" height="98" rx="9" pathLength="100"/></svg>${S.map((s,i)=>`<li class="dt-step" style="--k:${i};--sc:var(--${DT_COL[i]})"><span class="dt-ic" aria-hidden="true"><svg viewBox="0 0 24 24">${DT_IC[i]}</svg></span><span class="dt-n">${i+1}</span><b>${s[0]}</b><span class="dt-x">${s[1]}</span></li>`).join("")}
      <li class="dt-mid" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v4h-4"/></svg></li></ol>
    <p class="dt-loop">${t("dt_loop")}</p>`;
  dtK=0;dtMark();requestAnimationFrame(dtSize);
}
/* the loop is drawn in the cycle box's own pixels, so pathLength=100 gives one comet and one even dotted track */
function dtSize(){const box=document.querySelector(".dt-cycle"),svg=box&&box.querySelector(".dt-loopsvg");if(!svg)return;const w=box.clientWidth,h=box.clientHeight;svg.setAttribute("viewBox",`0 0 ${w} ${h}`);svg.querySelectorAll("rect").forEach(r=>{r.setAttribute("width",w-2);r.setAttribute("height",h-2);r.setAttribute("rx",22)})}
addEventListener("resize",dtSize);
function dtMark(){$$(".dt-step").forEach((el,i)=>el.classList.toggle("on",i===dtK))}
/* the highlight walks the cycle only while the education page is on screen */
new IntersectionObserver(es=>es.forEach(x=>{
  clearInterval(dtTimer);dtTimer=null;
  if(dtComet){dtComet.cancel();dtComet=null}
  if(x.isIntersecting&&!reduce){
    dtK=0;dtMark();dtTimer=setInterval(()=>{dtK=(dtK+1)%4;dtMark()},1800);
    /* the comet runs clockwise round the four steps, one lap every 7.2s, in step with the highlight */
    const c=document.querySelector(".dt-comet");if(c)dtComet=c.animate([{strokeDashoffset:-87.5},{strokeDashoffset:-187.5}],{duration:7200,iterations:Infinity});
  }
}),{threshold:.35}).observe(document.getElementById("edu"));
function countUp(){
  const b=$("#degree [data-count]");if(!b||b.dataset.done)return;b.dataset.done=1;const n=+b.dataset.count;
  if(reduce){b.textContent=n;return}
  const t0=performance.now(),step=now=>{const k=Math.min(1,(now-t0)/1100),e=1-Math.pow(1-k,3);b.textContent=Math.round(n*e);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step);
}
/* ---------- certificates: each field is a folder with its certificates peeking out; open one and they are dealt onto the table ---------- */
let certNav=[],certGenre=null;
function certGroups(){
  const known=GENRES.map(g=>g.k),groups=GENRES.map(g=>({g,items:[]}));let other=null;
  CERTS.forEach((c,i)=>{const k=known.includes(c.genre)?c.genre:null;
    if(k)groups[known.indexOf(k)].items.push({c,i});
    else{if(!other)other={g:{k:"other",color:"lime",en:"Other",ar:"أخرى"},items:[]};other.items.push({c,i})}});
  const list=groups.filter(x=>x.items.length);if(other)list.push(other);return list;
}
/* Certificates, round 6. One row of small blocks shows the whole set at a glance (one block per certificate,
   grouped by field, after the dataviz skill's unit chart); the field chips under it filter; the certificates themselves
   sit in a sideways rail that snaps card by card, with the real certificate image as the card. Colour is used once:
   violet marks the field you picked. */
let certSel="all";
/* who comes first when "All" is picked; everyone else follows, field by field */
const CERT_FIRST=["Amazon Web Services","Databricks","IBM"];
const certRank=c=>{const k=CERT_FIRST.indexOf(c.en.by);return k<0?CERT_FIRST.length:k};
function certCard(o,showField,gname){
  const {c,i}=o,x=c[lang]||c.en,when=x.date||c.date||"";
  const img=c.img?`<span class="cc-img"><img src="${c.img}" alt="" loading="lazy" decoding="async"${c.fit?` style="object-fit:contain;object-position:center"`:""}></span>`:`<span class="cc-img cc-noimg"><b>${x.by}</b></span>`;
  const body=`${img}<span class="cc-body"><b class="cc-t">${x.t}</b><span class="cc-m">${x.by}${when?", "+when:""}</span>${showField?`<span class="cc-f">${gname}</span>`:""}</span>`;
  return c.img?`<button class="cc" type="button" data-i="${i}" aria-label="${t("certview")}: ${esc(x.t)}">${body}</button>`
    :c.href?`<a class="cc" href="${c.href}" target="_blank" rel="noopener" aria-label="${t("certverify")}: ${esc(x.t)}">${body}</a>`:`<div class="cc">${body}</div>`;
}
function renderCerts(){
  const groups=certGroups().sort((p,q)=>q.items.length-p.items.length);
  $("#certsub").innerHTML=t("cert_count").replace("{n}",`<b>${CERTS.length}</b>`).replace("{g}",groups.length);
  if(certSel!=="all"&&!groups.some(g=>g.g.k===certSel))certSel="all";
  $("#cunits").innerHTML=groups.map(g=>`<span class="cu-g" data-g="${g.g.k}">${g.items.map(o=>`<i data-i="${o.i}"></i>`).join("")}</span>`).join("");
  $("#cchips").innerHTML=[{k:"all",name:t("cert_all"),n:CERTS.length},...groups.map(g=>({k:g.g.k,name:g.g[lang]||g.g.en,n:g.items.length}))]
    .map(x=>`<button type="button" role="tab" data-g="${x.k}" aria-selected="${x.k===certSel}" aria-controls="crail">${x.name}<em>${x.n}</em></button>`).join("");
  $$("#cchips [data-g]").forEach(b=>b.onclick=()=>{if(b.dataset.g===certSel)return;certSel=b.dataset.g;
    $$("#cchips [data-g]").forEach(x=>x.setAttribute("aria-selected",String(x===b)));dealCerts(true)});
  dealCerts(false);
}
function dealCerts(anim){
  const groups=certGroups().sort((p,q)=>q.items.length-p.items.length),all=certSel==="all";
  const list=all?groups.flatMap(g=>g.items.map(o=>({o,g}))).sort((p,q)=>certRank(p.o.c)-certRank(q.o.c)):groups.filter(g=>g.g.k===certSel).flatMap(g=>g.items.map(o=>({o,g})));
  certNav=list.map(x=>x.o.i);
  $("#cunits").dataset.sel=certSel;
  const rail=$("#crail");rail.innerHTML=list.map(x=>certCard(x.o,all,x.g.g[lang]||x.g.g.en)).join("");rail.scrollLeft=0;
  rail.querySelectorAll(".cc").forEach(b=>{b.removeAttribute("href");b.tabIndex=-1});
  CYL.load(anim);
}
/* ---------- certificates on a cylinder ----------
   Idea from beUI's Cylinder Carousel (beui.dev, MIT), rebuilt here in plain JS: the cards line a curve, the one in the
   middle faces you and the rest turn away. Drag or flick it (a flick keeps rolling, then settles on a card), roll it with
   a trackpad, the arrow keys or the buttons. Tap a side card to bring it to the middle; tap the middle one to open it.
   The square for the certificate in the middle lights up in the row above. Reduced motion: no glide, it jumps. */
const CYL=(()=>{
  const st=$("#crail");let cards=[],pos=0,vel=0,raf=0,target=null,drag=null,W=300,R=600,STEP=24;
  const rtl=()=>document.dir==="rtl";
  const n=()=>cards.length,ring=()=>cards.length>=10;                       /* ten or more cards close into a full ring with no ends */
  const clamp=p=>ring()?p:Math.max(-.35,Math.min(n()-.65,p)),mod=(v,m)=>((v%m)+m)%m;
  function layout(){
    if(!cards.length)return;W=cards[0].offsetWidth||300;
    STEP=ring()?360/n():PH()?30:24;R=W/2/Math.tan(STEP/2*Math.PI/180)+ (PH()?6:14);
    const h=Math.max(...cards.map(c=>c.offsetHeight));st.style.height=(h+(PH()?12:26))+"px";
    draw()}
  function draw(){
    const s=rtl()?-1:1,cur=ring()?mod(Math.round(pos),n()):Math.round(Math.max(0,Math.min(n()-1,pos)));
    cards.forEach((c,i)=>{let th=(i-pos)*STEP;if(ring())th=mod(th+180,360)-180;const rad=th*Math.PI/180,abs=Math.abs(th);
      if(abs>80){c.style.visibility="hidden";return}c.style.visibility="";
      const x=Math.sin(rad)*R*s,z=(1-Math.cos(rad))*R*(PH()?.55:.3);     /* inside of the curve: the sides come towards you */
      c.style.transform=`translate3d(${x}px,0,${z}px) rotateY(${-th*s*.9}deg)`;
      c.style.opacity=String(Math.max(0,1-Math.max(0,abs-40)/40));
      c.style.zIndex=String(100-Math.round(abs));
      c.classList.toggle("front",i===cur&&abs<STEP/2)});
    const units=$$("#cunits i"),all=certSel==="all";units.forEach(u=>u.classList.toggle("on",all&&+u.dataset.i===certNav[cur]));
    $("#cfprev").disabled=!ring()&&pos<.5;$("#cfnext").disabled=!ring()&&pos>n()-1.5;$(".cf-nav").hidden=n()<2}
  /* a soft spring that takes the release speed, so a flick rolls on and eases back onto a card */
  function run(){cancelAnimationFrame(raf);let last=performance.now();
    const f=now=>{const dt=Math.min(.032,(now-last)/1000);last=now;
      if(target===null){vel*=Math.pow(.0016,dt);pos+=vel*dt;               /* coasting after a flick */
        if(Math.abs(vel)<2.2)target=Math.round(clamp(pos));}
      if(target!==null){const k=170,d=24,acc=k*(target-pos)-d*vel;vel+=acc*dt;pos+=vel*dt;
        if(Math.abs(target-pos)<.001&&Math.abs(vel)<.01){pos=target;vel=0;draw();raf=0;return}}
      if(!ring()&&(pos<-.35||pos>n()-.65)){target=Math.round(clamp(pos))}
      draw();raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
  function go(i,v=0){if(!ring())i=Math.max(0,Math.min(n()-1,i));if(reduce){pos=i;vel=0;draw();return}target=i;vel=v;run()}
  st.addEventListener("pointerdown",e=>{if(e.button)return;cancelAnimationFrame(raf);raf=0;
    drag={x:e.clientX,y:e.clientY,p:pos,pts:[[e.clientX,performance.now()]],moved:false,id:e.pointerId,on:false}});
  st.addEventListener("pointermove",e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.on){if(Math.abs(dx)<6)return;if(Math.abs(dy)>Math.abs(dx)){drag=null;return}drag.on=true;st.setPointerCapture(drag.id)}
    drag.moved=true;const s=rtl()?-1:1,raw=drag.p-dx*s/(W*.9);
    pos=ring()?raw:raw<-.35?-.35+(raw+.35)*.3:raw>n()-.65?n()-.65+(raw-n()+.65)*.3:raw;   /* rubber band at the ends */
    drag.pts.push([e.clientX,performance.now()]);if(drag.pts.length>5)drag.pts.shift();draw()});
  /* a tap or click (mouse, touch, keyboard or screen reader): side card comes to the middle, the middle one opens */
  st.addEventListener("click",e=>{const c=e.target.closest(".cc");if(!c)return;e.preventDefault();if(st._dragged){st._dragged=0;return}
    const i=cards.indexOf(c),here=ring()?mod(Math.round(pos),n()):Math.round(pos);
    if(i===here){if(c.dataset.i)openCert(+c.dataset.i,c);else{const x=CERTS[certNav[i]];if(x&&x.href)open(x.href,"_blank","noopener")}}
    else go(ring()?Math.round(pos)+(mod(i-here+n()/2,n())-n()/2):i)});
  const up=e=>{if(!drag)return;const D=drag;drag=null;if(!D.moved)return;st._dragged=1;setTimeout(()=>st._dragged=0,60);
    const a=D.pts[0],z=D.pts[D.pts.length-1],dt=(z[1]-a[1])/1000||1,s=rtl()?-1:1;
    const v=performance.now()-z[1]<90?-(z[0]-a[0])*s/(W*.9)/dt:0;                                   /* cards per second */
    if(reduce){go(Math.round(pos));return}
    const proj=pos+v*.32;target=null;vel=v;
    if(Math.abs(v)<1.5)go(Math.round(clamp(proj)),v);else{target=null;run()}};
  st.addEventListener("pointerup",up);st.addEventListener("pointercancel",()=>{drag=null;go(Math.round(clamp(pos)))});
  st.addEventListener("wheel",e=>{const dx=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:0;if(!dx)return;e.preventDefault();
    cancelAnimationFrame(raf);raf=0;pos=clamp(pos+dx*(rtl()?-1:1)/(W*1.1));draw();
    clearTimeout(st._w);st._w=setTimeout(()=>go(Math.round(clamp(pos))),120)},{passive:false});
  st.addEventListener("keydown",e=>{const k=e.key,s=rtl()?-1:1;
    if(k==="ArrowRight"||k==="ArrowLeft"){e.preventDefault();go(Math.round(pos)+(k==="ArrowRight"?s:-s))}
    else if(k==="Enter"||k===" "){e.preventDefault();const c=cards[ring()?mod(Math.round(pos),n()):Math.round(pos)];if(c&&c.dataset.i)openCert(+c.dataset.i,c)}
    else if(k==="Home")go(ring()?Math.round(pos)-mod(Math.round(pos),n()):0);else if(k==="End"&&!ring())go(n()-1)});
  $("#cfprev").onclick=()=>go(Math.round(pos)-1);$("#cfnext").onclick=()=>go(Math.round(pos)+1);
  addEventListener("resize",()=>layout());
  /* every time the page comes into view (scrolling down or back up) the cards roll in to the first one */
  new IntersectionObserver(es=>es.forEach(e=>{if(e.intersectionRatio>=.5)roll();else if(!e.isIntersecting)st._seen=0}),{threshold:[0,.5]}).observe(st);
  function roll(){if(st._seen||!n())return;st._seen=1;if(reduce){pos=0;draw();return}pos=Math.min(n()-1,4)+.4;vel=0;go(0)}
  return{load(anim){cards=[...st.querySelectorAll(".cc")];pos=0;vel=0;target=null;
    st.classList.add("cyl");st.setAttribute("aria-roledescription","carousel");
    requestAnimationFrame(()=>{layout();if(anim&&!reduce){pos=Math.min(n()-1,3)+.4;go(0)}})},go}
})();

/* ---------- the certificate viewer: the tile opens into the full certificate ---------- */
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
  if(reduce||!from)return;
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
  cvFrom=$(`#crail .cc[data-i="${j}"]`);fillCert(j);
  if(!reduce)cvfig.animate([{opacity:0,transform:`translateX(${d*24}px)`},{opacity:1,transform:"none"}],{duration:260,easing:"cubic-bezier(0.23,1,0.32,1)"});
}
$("#cvclose").onclick=closeCert;
$("#cvprev").onclick=()=>stepCert(root.dir==="rtl"?1:-1);$("#cvnext").onclick=()=>stepCert(root.dir==="rtl"?-1:1);
dlg.addEventListener("click",e=>{if(e.target===dlg)closeCert()});
{let sx=0,sy=0;dlg.addEventListener("touchstart",e=>{if(e.touches.length===1){sx=e.touches[0].clientX;sy=e.touches[0].clientY}},{passive:true});
 dlg.addEventListener("touchend",e=>{const t0=e.changedTouches[0],dx=t0.clientX-sx,dy=t0.clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)stepCert(dx<0?1:-1)},{passive:true})}
dlg.addEventListener("cancel",e=>{e.preventDefault();closeCert()});
dlg.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")stepCert(root.dir==="rtl"?1:-1);else if(e.key==="ArrowRight")stepCert(root.dir==="rtl"?-1:1)});

/* ---------- contact: ways to reach me, and the CV on a clipboard ---------- */
/* ---------- contact: logo badges, the WhatsApp line is a link, no phone number ---------- */
const MAIL_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="#6c4dff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 7 9 6 9-6"/></svg>';
function renderContacts(){
  const C=CONTACT,badge=x=>`<span class="cbadge"><svg class="cbg" viewBox="0 0 220 220" aria-hidden="true"><path d="${scallop(16,104,94)}"/></svg>${x}</span>`;
  const items=[
    {k:"cv",c:"mango",label:"cvdl",logo:'<svg viewBox="0 0 24 24" aria-hidden="true" style="color:var(--violet)" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9.5 14.5 12 17l2.5-2.5"/></svg>',val:t("cvdl"),href:C.cv,dl:1},
    {k:"email",c:"violet",label:"c_email",logo:MAIL_ICON,val:C.email,href:C.email&&("mailto:"+C.email)},
    {k:"whatsapp",c:"mint",label:"c_wa",logo:markHTML("whatsapp"),val:t("c_wa_link"),href:C.whatsapp&&("https://wa.me/"+C.whatsapp.replace(/\D/g,"")),ext:1},
    {k:"github",c:"sky",label:"c_gh",logo:markHTML("github"),val:C.github&&C.github.replace(/^https?:\/\//,""),href:C.github,ext:1},
    {k:"linkedin",c:"coral",label:"c_li",logo:markHTML("linkedin"),val:C.linkedin&&C.linkedin.replace(/^https?:\/\/(www\.)?/,""),href:C.linkedin,ext:1}
  ].filter(i=>i.href);
  $("#contacts").innerHTML=items.map((i,n)=>`<li class="rv" style="--i:${n+3}"><a class="crow" style="--c:var(--${i.c})" href="${i.href}" aria-label="${t(i.label)}: ${esc(i.val)}" ${i.ext?'target="_blank" rel="noopener"':""}${i.dl?" download":""}>${badge(i.logo)}<span class="cval">${i.k==="whatsapp"||i.k==="cv"?i.val:`<bdi dir="ltr">${i.val}</bdi>`}</span><span class="ca">${ARROW}</span></a></li>`).join("");
  $("#signoff").innerHTML=`${t("signoff")} <span class="yr">${new Date().getFullYear()}</span>`;
}
/* ---------- sparkles: four-point stars scattered over a few pages, twinkling ---------- */
const SPARKS={about:[[46,10,22,"violet"],[58,78,14,"ink"],[3,62,18,"sky"],[92,8,12,"mint"],[37,92,16,"violet"]],
  statement:[[52,18,26,"violet"],[94,82,16,"sky"],[6,86,14,"ink"]],
  do:[[88,14,22,"sky"],[12,20,14,"violet"],[64,88,18,"mint"]],
  contact:[[44,12,20,"violet"],[8,90,14,"sky"],[96,40,16,"mint"],[52,94,12,"ink"]]};
function sprinkle(){
  Object.entries(SPARKS).forEach(([id,list])=>{const s=document.getElementById(id);if(!s)return;
    s.querySelectorAll(":scope > .spk").forEach(x=>x.remove());
    list.forEach(([x,y,z,c],i)=>{const e=document.createElement("span");e.className="spk";e.setAttribute("aria-hidden","true");
      e.style.cssText=`left:${x}%;top:${y}%;width:${z}px;--sc:var(--${c});animation-delay:${(i*.7).toFixed(1)}s`;e.innerHTML=STAR;s.append(e)})});
}
/* the hero badge is a scalloped sticker, like a seal */
const scallopPoly=(n=18)=>"polygon("+Array.from({length:n*2},(_,i)=>{const a=i/(n*2)*Math.PI*2,r=i%2?44:50;return (50+Math.cos(a)*r).toFixed(1)+"% "+(50+Math.sin(a)*r).toFixed(1)+"%"}).join(",")+")";
/* the full CV (the PDF holds the rest); a project opens its page and a certificate opens in the viewer */
const CVDOC={name:"Abdulelah Alsalamah",title:"Senior Software Engineering Student",
 summary:"Senior Software engineering student at Prince Sultan University with a strong ambition and a keen interest in the project and product management field. Possesses diverse experiences and excels in problem-solving, communication, and teamwork.",
 edu:{degree:"Bachelor's, Software Engineering (Digital Transformation)",school:"Prince Sultan University",dates:"01/2024, expected to graduate 07/2027",place:"Riyadh, Saudi Arabia"},
 skills:["Critical Thinking","Project Planning","Analytical Skills","Problem solving","Communication","Microsoft Office","UML Modeling","Git and GitHub","SQL","Java","JavaScript","Python"],
 job:{role:"Data Entry Operator",org:"Ministry of Hajj",dates:"07/2019 – 09/2019",place:"Makkah",text:"Organizing, Managing, And entering data of pilgrims, up to 300 entries a day, with accuracy and efficiency during the hajj season, Ensuing a proper record and smooth processing and order."},
 langs:[["Arabic","Native language"],["English","Fluent"]],
 projects:[{t:"Ma'al – SME Financial Health Platform",open:"maal",dates:"09/2026 – Present",text:"Senior capstone. A Sharia-compliant platform that turns a Saudi SME's bank transactions into a credit decision, a cash-flow forecast, unusual-transaction flags, and a Zakat calculation."},
  {t:"Campus Event Management",open:"cem",dates:"08/2025 – 06/2026",text:"Designed, documented, and deployed a centralized platform and database for managing university events, covering event creation, registration, attendance tracking, and feedback collection."},
  {t:"Technology and Digital Transformation Assessment",dates:"08/2025 – 12/2025",text:"Assessed technology capabilities and the digital transformation readiness of market companies, identifying key gaps and improvement opportunities."}]};
/* the summary page: a short summary and the one job, set like the rest of the site (the key number large, in the accent) */
function renderCV(){
  const box=$("#cv");if(!box)return;
  box.innerHTML=`<div class="cvx">
    <h2 class="cvx-h">${t("cv_sumh")}</h2>
    <p class="cvx-sum">${t("cv_sum")}</p>
    <div class="bin" id="bin" aria-hidden="true"></div>
  </div>`;
  BIN.start();
}
/* ---------- under the summary: the roles I'm after, drawn large in 0s and 1s ----------
   The same idea as my name on the first page. Every letter is filled with its own binary code (B is 01000010), read left to right
   and top to bottom. The digits hold a role for a moment, then fly over and regroup into the next one. A band of light runs across
   while they hold, and the digits move away from the pointer. Runs only on screen; reduced motion draws one still role. */
const BIN=(()=>{
  let box=null,cv=null,ctx=null,S=null,raf=0,last=0,t0=0,wi=0,first=true,seen=false;const ptr={x:0,y:0,k:0,on:false};
  const HOLD=3.8,FLY=.9,SPREAD=.6,PAD=28,ease=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
  const roles=()=>[t("do_ba_t"),t("do_pr_t"),t("do_pm_t")];
  function shape(role,W,H,cw,ch){   /* one role as a list of digits: where each sits, its bit and which word it belongs to */
    const ar=lang==="ar",ws=role.split(" "),lines=ar?[role]:[ws[0],ws.slice(1).join(" ")],fam=ar?'"IBM Plex Sans Arabic",sans-serif':"Ubuntu,sans-serif";
    const off=document.createElement("canvas"),g=off.getContext("2d",{willReadFrequently:true});off.width=W;off.height=H;
    g.font=`700 100px ${fam}`;const wid=Math.max(...lines.map(l=>g.measureText(l).width));
    const F=Math.min(W*.98/wid*100,ar?H/1.5:H/(.98*lines.length+.12)),lh=ar?H:F*.98;
    g.font=`700 ${F}px ${fam}`;g.textBaseline="alphabetic";g.textAlign=ar?"right":"left";
    const tint=document.createElement("canvas"),tg=tint.getContext("2d");tint.width=W;tint.height=H;tg.font=g.font;tg.textAlign=g.textAlign;
    const pal=artPalette(),split=ar?W-1-g.measureText(ws[0]+" ").width:0,cells=[];
    lines.forEach((l,n)=>{const x=ar?W-1:1,y=ar?H*.66:(n+1)*lh-F*.2;g.fillText(l,x,y);
      if(ar){tg.fillStyle=pal.l[0][9];tg.fillText(ws[0],W-1,y);tg.fillStyle=pal.l[1][9];tg.fillText(ws.slice(1).join(" "),split,y)}
      else{tg.fillStyle=pal.l[n][9];tg.fillText(l,x,y)}});
    const d=g.getImageData(0,0,W,H).data,cols=Math.floor(W/cw),rows=Math.floor(H/ch),count={};
    const ends=lines.map(l=>[...l].map((_,k)=>1+g.measureText(l.slice(0,k+1)).width));
    const code=[...role].map(c=>c.codePointAt(0).toString(2).padStart(ar?16:8,"0"));
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
      let s=0,n=0;for(let y=Math.floor(r*ch);y<(r+1)*ch&&y<H;y+=1)for(let x=Math.floor(c*cw);x<(c+1)*cw&&x<W;x+=1){s+=d[(y*W+x)*4+3];n++}
      const v=s/(n*255);if(v<.36)continue;
      const x=c*cw,y=r*ch,mid=x+cw/2,ln=ar?0:Math.min(lines.length-1,Math.floor((y+ch/2)/lh));
      let k=0,at=0;if(ar){k=0}else{at=ends[ln].findIndex(e=>mid<e);if(at<0)at=lines[ln].length-1;k=at+(ln?lines[0].length+1:0)}
      const bits=ar?code.join(""):code[k],q=count[k]=(count[k]||0)+1;
      cells.push({x,y,v,b:+bits[(q-1)%bits.length],w:ar?(mid<split?1:0):ln,o:x+rnd(r*91+c*7.3)*W*.16});
    }
    cells.sort((a,b)=>a.o-b.o);
    return{cells,tint};
  }
  function build(){
    const W=Math.floor(box.clientWidth),H=Math.floor(box.clientHeight);if(W<40||H<40)return;
    const cw=Math.max(3.9,Math.min(5.8,H/(lang==="ar"?34:40))),ch=cw/.62,dpr=Math.min(2,devicePixelRatio||1);
    cv.width=(W+PAD*2)*dpr;cv.height=(H+PAD*2)*dpr;ctx.setTransform(dpr,0,0,dpr,PAD*dpr,PAD*dpr);   /* room around the words, so digits in flight are never cut */
    ctx.font=`700 ${ch*.98}px "JetBrains Mono",monospace`;ctx.textBaseline="top";
    const words=roles().map(r=>shape(r,W,H,cw,ch)),N=Math.max(...words.map(w=>w.cells.length));
    /* each digit has a seat in every role; when a role needs fewer digits, the spare ones share a seat and hide */
    const seats=words.map(w=>{const n=w.cells.length;let p=-1;return Array.from({length:N},(_,i)=>{const j=Math.floor(i*n/N),show=j!==p;p=j;return{c:w.cells[j],a:show?1:0}})});
    S={W,H,cw,ch,words,seats,N,pal:artPalette(),theme:root.dataset.theme,lang};
  }
  function draw(now){
    const {W,H,cw,ch,seats,N,pal}=S,T=(now-t0)/1000,to=seats[wi],from=first?null:seats[(wi+2)%3],still=reduce;
    ctx.clearRect(-PAD,-PAD,W+PAD*2,H+PAD*2);
    const settle=still?1:Math.max(0,Math.min(1,(T-SPREAD-FLY*.6)/.5)),dark=S.theme==="dark";
    ctx.globalAlpha=(dark?.16:.17)*settle;ctx.drawImage(S.words[wi].tint,0,0,W,H);
    if(from&&T<.4){ctx.globalAlpha=(dark?.16:.17)*(1-T/.4);ctx.drawImage(S.words[(wi+2)%3].tint,0,0,W,H)}
    const gp=still?-1e4:(T-SPREAD-FLY-.2)/1.5*(W+160)-80,tick=Math.floor(now/90),R=Math.max(34,W*.11),B=new Map();
    ptr.k+=((ptr.on?1:0)-ptr.k)*.16;
    for(let i=0;i<N;i++){
      const a=to[i],c=a.c,r1=rnd(i*1.7),p=still?1:Math.max(0,Math.min(1,(T-(c.x/W)*SPREAD*.7-r1*SPREAD*.3)/FLY)),e=ease(p);
      let x,y,al;
      if(from){const f=from[i],z=f.c;x=z.x+(c.x-z.x)*e;y=z.y+(c.y-z.y)*e+Math.sin(p*Math.PI)*(rnd(i*3.1)-.5)*H*.36;al=f.a+(a.a-f.a)*e}
      else{x=c.x;y=c.y+(1-e)*(rnd(i*3.1)-.5)*H*.7;al=a.a*Math.min(1,p*1.6)}
      if(al<.06)continue;
      const flying=p>0&&p<1,dx=x-gp+(y-H/2)*.4,gust=Math.exp(-(dx*dx)/1500);
      if(ptr.k>.02){const px=x-ptr.x,py=y-ptr.y,dd=Math.hypot(px,py)||1;if(dd<R){const m=(1-dd/R)*(1-dd/R)*20*ptr.k;x+=px/dd*m;y+=py/dd*m}}
      /* in flight a digit flips; at rest it shows the letter's real code */
      const bit=flying?(rnd(i+tick*3.3)>.5?1:0):c.b;
      const lv=Math.max(2,Math.min(9,Math.round(((bit?.86:.6)*(.6+.4*c.v)+gust*.5)*9*(al<1?Math.max(.4,al):1))));
      const g=gust>.45,key=(g?"g":c.w)+"_"+lv;let b=B.get(key);if(!b)B.set(key,b=[g?pal.g[lv]:pal.l[c.w][lv],[]]);b[1].push(bit?"1":"0",x,y);
    }
    ctx.globalAlpha=1;B.forEach(([col,l])=>{ctx.fillStyle=col;for(let i=0;i<l.length;i+=3)ctx.fillText(l[i],l[i+1],l[i+2])});
    if(!still&&T>SPREAD+FLY+HOLD){t0=now;wi=(wi+1)%3;first=false}
  }
  function loop(now){raf=requestAnimationFrame(loop);if(now-last<30)return;last=now;if(!S||S.theme!==root.dataset.theme||S.lang!==lang)build();if(S)draw(now)}
  const run=()=>{if(raf||reduce)return;t0=performance.now();wi=0;first=true;raf=requestAnimationFrame(loop)},stop=()=>{cancelAnimationFrame(raf);raf=0};
  const stillDraw=()=>{build();if(S){wi=0;first=true;draw(performance.now())}};
  const io=new IntersectionObserver(es=>es.forEach(e=>{seen=e.isIntersecting;seen?run():stop()}),{threshold:.15});
  let rt=0;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{if(!box||!box.isConnected||(S&&S.W===Math.floor(box.clientWidth)&&S.H===Math.floor(box.clientHeight)))return;reduce?stillDraw():build()},150)});
  if(reduce)new MutationObserver(()=>{if(box&&box.isConnected)stillDraw()}).observe(root,{attributes:true,attributeFilter:["data-theme"]});
  return{start(){
    box=$("#bin");if(!box)return;stop();S=null;box.dir="ltr";cv=document.createElement("canvas");box.replaceChildren(cv);ctx=cv.getContext("2d");
    const at=e=>{const r=cv.getBoundingClientRect();ptr.x=e.clientX-r.left-PAD;ptr.y=e.clientY-r.top-PAD;ptr.on=true};
    box.addEventListener("pointermove",at);box.addEventListener("pointerdown",at);
    ["pointerleave","pointerup","pointercancel"].forEach(n=>box.addEventListener(n,()=>{ptr.on=false}));
    if(reduce)stillDraw();
    document.fonts&&document.fonts.ready.then(()=>{if(!box.isConnected)return;if(reduce)stillDraw();else S=null});
    io.disconnect();io.observe(box)}};
})();

/* ---------- feed: header progress, section dots, reveals ---------- */
const SECS=["about","do","build","edu","projects","contact"];
/* phones keep six named tabs (pages grouped by topic); wide screens get one dot per page so the dot always matches the page */
const PAGE_LABEL={about:"nav_about",statement:"how_h",do:"nav_do",build:"nav_build",edu:"nav_edu",certs:"certh",projects:"nav_projects",contact:"nav_contact"};
let dotsMode=null,curId="about";
function renderDots(){
  dotsMode=PH()?"tabs":"pages";
  if(dotsMode==="tabs")$("#dots").innerHTML=SECS.map(k=>`<button type="button" data-go="${k}" data-nav="${k}" aria-label="${t("nav_"+k)}" title="${t("nav_"+k)}"><span>${t("nav_"+k)}</span></button>`).join("");
  else $("#dots").innerHTML=$$(".snap").map(s=>{const l=t(PAGE_LABEL[s.id]||"nav_"+s.dataset.nav);return `<button type="button" data-go="${s.id}" data-page="${s.id}" aria-label="${l}" title="${l}"><span>${l}</span></button>`}).join("");
  markDots();
}
function markDots(){$$("#dots button").forEach(b=>b.setAttribute("aria-current",String(b.dataset.page?b.dataset.page===curId:b.dataset.nav===curNav)))}
addEventListener("resize",()=>{if((PH()?"tabs":"pages")!==dotsMode)renderDots()});
let curNav="about";
function goId(id){const s=document.getElementById(id);if(s)s.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"})}
document.addEventListener("click",e=>{const a=e.target.closest("[data-go]");if(!a)return;e.preventDefault();goId(a.dataset.go)});
const secIO=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add("is-active");if(e.target.id==="edu")countUp()}
}),{rootMargin:"-45% 0px -45% 0px"});
$$(".snap").forEach(s=>secIO.observe(s));
/* the dot for the page that covers the middle of the screen, worked out on every scroll, so it never lags a page behind */
{let q=0;const sync=()=>{q=0;const mid=innerHeight/2;for(const s of $$(".snap")){const r=s.getBoundingClientRect();if(r.top<=mid&&r.bottom>mid){if(s.id!==curId||s.dataset.nav!==curNav){curId=s.id;curNav=s.dataset.nav;markDots()}break}}};
 addEventListener("scroll",()=>{if(!q)q=requestAnimationFrame(sync)},{passive:true});addEventListener("resize",sync);requestAnimationFrame(sync)}
/* reveals run both ways too: an element that has fully left the screen fades in again when it comes back */
const rvIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.intersectionRatio>=.12)e.target.classList.add("in");else if(!e.isIntersecting&&!root.classList.contains("intro"))e.target.classList.remove("in")}),{threshold:[0,.12]});
const watchRv=()=>$$(".rv").forEach(el=>rvIO.observe(el));

/* ---------- language + theme ---------- */
function apply(l){
  lang=l;root.lang=l;root.dir=l==="ar"?"rtl":"ltr";
  $$("[data-i18n]").forEach(el=>{const v=T[l][el.dataset.i18n];if(v!=null)el.textContent=v});
  $("#lang").textContent=T[l].other;$("#theme").textContent=T[l][root.dataset.theme==="dark"?"light":"dark"];
  renderHero();renderStatement();renderDo();renderTools();renderDeck();renderEdu();renderCerts();renderContacts();renderCV();renderDots();sprinkle();
  if(pp.open)fillPage(ppIndex);
  watchRv();$("#sigtext").textContent=l==="ar"?"عبدالإله":"Abdulelah";
}
$("#lang").onclick=()=>{const next=lang==="en"?"ar":"en";
  if(reduce){apply(next);return}
  document.body.classList.add("swapping");setTimeout(()=>{apply(next);document.body.classList.remove("swapping")},180)};
const saved=localStorage.getItem("theme");if(saved)root.dataset.theme=saved;
{const m=document.querySelector("meta[name=theme-color]");if(m)m.content=root.dataset.theme==="dark"?"#0b0b0d":"#ffffff"}   /* browser bar matches the theme from the first paint */
$("#theme").onclick=e=>{
  const next=root.dataset.theme==="dark"?"light":"dark";
  const set=()=>{root.dataset.theme=next;localStorage.setItem("theme",next);
    document.querySelector("meta[name=theme-color]").content=next==="dark"?"#0b0b0d":"#ffffff";
    $("#theme").textContent=T[lang][next==="dark"?"light":"dark"];if(ART)buildArt()};
  const r=e.currentTarget.getBoundingClientRect();
  root.style.setProperty("--tx",r.left+r.width/2+"px");root.style.setProperty("--ty",r.top+r.height/2+"px");
  if(document.startViewTransition&&!reduce)document.startViewTransition(set);else set();
};
/* the page opens in English; ?lang=ar opens the Arabic version directly; #maal (or another project id) opens that project */
apply(new URLSearchParams(location.search).get("lang")==="ar"?"ar":"en");
{const h=location.hash.slice(1);if(PROJECTS.some(p=>p.id===h))openPage(h)}

/* Page guard: one swipe never carries past the end of a page; it takes a new swipe to move on.
   Phones: native vertical scrolling of the page is replaced by our own (iOS ignores preventDefault once a
   native scroll has started and its fling can't be stopped cleanly, which made the first version jumpy).
   Inside a page the finger moves the page 1:1 with a gentle glide afterwards, stopping at the page's edges;
   a swipe that starts at an edge and pulls past it goes to the next (or previous) page.
   Laptops: one wheel/trackpad gesture glides to the page edge at most; a pause starts a new gesture.
   Taps, the nav, sideways swipes, inner scroll boxes and open dialogs keep their own behaviour. */
{
const H=document.documentElement;
const marks=()=>{const b=[];document.querySelectorAll(".snap,.cvside,.cwrap,#degree,#why").forEach(el=>{
    const a=getComputedStyle(el).scrollSnapAlign;if(!a||a==="none"||!el.offsetHeight)return;
    const t=Math.round(el.getBoundingClientRect().top+scrollY);if(!b.some(v=>Math.abs(v-t)<40))b.push(t)});
  b.sort((x,y)=>x-y);if(!b.length||b[0]>4)b.unshift(0);b.push(H.scrollHeight);return b};
const pageAt=(b,y)=>{let i=0;while(i<b.length-2&&b[i+1]<=y+3)i++;return i};
const range=(b,i)=>{const max=H.scrollHeight-innerHeight,top=Math.min(b[i],max);const end=Math.max(top,Math.min(max,b[i+1]-innerHeight));return{top:end-top<90?end:top,end}};  /* a page barely taller than the screen counts as one screen (shown to its end) */
const dialogOpen=()=>!!document.querySelector("dialog[open]");
/* an inner box that can still scroll that way takes the gesture itself */
const innerCan=(el,down)=>{for(;el&&el!==document.body&&el!==H;el=el.parentElement){const s=getComputedStyle(el).overflowY;
  if((s==="auto"||s==="scroll")&&el.scrollHeight>el.clientHeight+1){if(down?el.scrollTop+el.clientHeight<el.scrollHeight-1:el.scrollTop>1)return true}}return false};
const jump=y=>scrollTo({top:y,behavior:"instant"});
let anim=0;const stop=()=>{if(anim){cancelAnimationFrame(anim);anim=0}};
const glide=(to,ms)=>{stop();const from=scrollY,d=to-from;if(reduce||Math.abs(d)<1){jump(to);return}
  const t0=performance.now(),f=t=>{const k=Math.min(1,(t-t0)/ms);jump(from+d*(1-Math.pow(1-k,4)));anim=k<1?requestAnimationFrame(f):0};
  anim=requestAnimationFrame(f)};
/* a glide stopped by a tap: finish on the nearest page edge */
const settle=()=>{const b=marks(),y=scrollY,i=pageAt(b,y),r=range(b,i);let to=y;
  if(y>r.end+1){const n=i+2<b.length?range(b,i+1).top:r.end;to=y-r.end<n-y?r.end:n}else if(y<r.top-1)to=r.top;if(to!==y)glide(to,320)};
const rub=o=>{const d=innerHeight;return o*d*0.55/(d+0.55*o)};            /* resistance past an edge */

if(matchMedia("(hover:none) and (pointer:coarse)").matches){
  H.classList.add("pager");
  let g=null;
  addEventListener("touchstart",e=>{const was=!!anim;stop();if(e.touches.length!==1||dialogOpen()){g=null;return}
    const t=e.touches[0],b=marks(),y=scrollY,i=pageAt(b,y),r=range(b,i);
    g={x:t.clientX,y:t.clientY,s:y,b,i,top:r.top,end:r.end,atTop:y<=r.top+24,atEnd:y>=r.end-24,mode:"",was,el:e.target,pts:[[t.clientY,performance.now()]]}},{passive:true});
  addEventListener("touchmove",e=>{if(!g)return;if(e.touches.length!==1){g=null;return}
    const t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;
    if(!g.mode){if(Math.abs(dx)<3&&Math.abs(dy)<3)return;
      g.mode=Math.abs(dx)>Math.abs(dy)?"x":innerCan(g.el,dy<0)?"inner":"y"}
    if(g.mode!=="y")return;
    if(e.cancelable)e.preventDefault();
    const want=g.s-dy,y=want>g.end?g.end+rub(want-g.end):want<g.top?g.top-rub(g.top-want):want;
    jump(Math.max(0,Math.min(H.scrollHeight-innerHeight,y)));
    g.pts.push([t.clientY,performance.now()]);if(g.pts.length>5)g.pts.shift()},{passive:false});
  const end=()=>{const G=g;g=null;if(!G)return;if(!G.mode&&G.was)return settle();if(G.mode!=="y")return;
    const p=G.pts,a=p[0],z=p[p.length-1],now=performance.now();
    const v=p.length>1&&now-z[1]<90&&z[1]>a[1]?(a[0]-z[0])/(z[1]-a[1]):0;   /* px per ms, + means towards the next page */
    const y=scrollY,b=G.b,i=G.i;
    if(G.atEnd&&i+2<b.length&&(y-G.end>60||(y>G.end+4&&v>0.25))){glide(range(b,i+1).top,460);return}
    if(G.atTop&&i>0&&(G.top-y>60||(y<G.top-4&&v<-0.25))){glide(range(b,i-1).end,460);return}
    const to=Math.max(G.top,Math.min(G.end,y+v*320));                        /* glide on, but stop at the page edge */
    glide(to,Math.max(240,Math.min(650,Math.abs(to-y)*1.3)))};
  addEventListener("touchend",end,{passive:true});addEventListener("touchcancel",end,{passive:true});
}else{
  let lim=null,last=0;
  addEventListener("wheel",e=>{if(dialogOpen()||e.ctrlKey||!e.deltaY)return;const now=performance.now();
    if(now-last>220){const b=marks(),y=scrollY,i=pageAt(b,y),r=range(b,i),atTop=y<=r.top+24,atEnd=y>=r.end-24;
      lim={lo:atTop&&i>0?range(b,i-1).top:r.top,hi:atEnd&&i+2<b.length?range(b,i+1).end:r.end}}  /* a pause of 220ms starts a new gesture */
    last=now;const down=e.deltaY>0;if(innerCan(e.target,down))return;
    const px=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1),y=scrollY;
    if(down?y+px>lim.hi:y+px<lim.lo){e.preventDefault();const to=down?lim.hi:lim.lo;   /* glide to the page edge, not past it */
      if(Math.abs(to-y)>1)scrollTo({top:to,behavior:reduce?"instant":"smooth"})}},{passive:false});
}
}
