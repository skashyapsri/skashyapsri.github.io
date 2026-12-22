// Facts shared across the page. Papers were checked against Crossref, OpenAlex and arXiv in December 2026.
// Figures in ROLES and PROJECTS are the owner's own, carried over from the previous site.
export const EMAIL = "skashyapsri04@gmail.com";
export const RESUME = "/Srikrishna-S-Kashyap-Resume.pdf";
export const LINKS = {
  linkedin: "https://www.linkedin.com/in/srikrishna-s-kashyap/",
  github: "https://github.com/skashyapsri",
  orcid: "https://orcid.org/0009-0008-9508-058X",
  youtube: "https://www.youtube.com/@TranquilityTuned",
  album: "https://www.youtube.com/playlist?list=PLDMSNUaiwhByGcPw3taw4fUaofXVivJ-J",
  instagram: "https://www.instagram.com/srikrishna_s_kashyap",
};

type Fig = [string, string];
type Link = [string, string];
export type Role = { when: string; org: string; place: string; title: string; line: string; points: string[]; figs?: Fig[]; tags: string[]; links?: Link[] };

export const ROLES: Role[] = [
  { when: "Jul 2025 to now", org: "CredMatrix", place: "India, through Kashyap Tech", title: "Engineering lead", line: "Credit assessment platform for Indian businesses.",
    points: ["Lead engineering across the web app, the report pipeline and the data services", "Four routes to a credit report, with scoring models built for each sector", "Background checks that link every finding to its source", "Consent-based collection of GST and income tax returns"], tags: ["Next.js", "TypeScript", "Postgres", "Python", "FastAPI", "AWS Lambda", "SQS"], links: [["credmatrix.ai", "https://credmatrix.ai"]] },
  { when: "Apr 2023 to now", org: "Savasana AI", place: "New York, remote", title: "Head of Product & Engineering", line: "AI workspace where a team and its assistant work on the same data.",
    points: ["Joined as Head of Engineering, now lead product as well", "Built the first agent mode, human approval for changes, streaming that survives a dropped connection, and the test suite that guards answer quality", "2023 to 2024: led retrieval-augmented generation on open models such as LLaMA, with data pipelines on Apache Airflow"], figs: [["2M+", "requests served"], ["99.9%", "system uptime"], ["85%", "better pipeline efficiency"]], tags: ["TypeScript", "Mastra", "AI SDK", "Postgres", "LLaMA", "RAG", "Apache Airflow", "Python", "MLOps", "Cloud Architecture"] },
  { when: "Dec 2020 to now", org: "Kashyap Tech", place: "Bengaluru", title: "Owner and tech consultant", line: "My consultancy. Custom software and technical leadership for startups.",
    points: ["Built and led a team of 8 engineers across client projects", "Agile delivery that cut delivery times by 30%", "Shared development standards and review practices across projects"], figs: [["8+", "team size"], ["50%", "higher client satisfaction"], ["30%", "faster delivery"]], tags: ["MERN Stack", "AWS", "Agile", "Technical Leadership", "Solution Architecture"] },
  { when: "Aug 2018 to now", org: "Abiyaanprashikshana Tech Solutions", place: "Mysuru", title: "Director", line: "Training company closing the gap between college theory and industry work.",
    points: ["Workshops that have reached over 1,000 students, more than 100 of them trained by me", "Led the curriculum and teaching materials", "The name joins two Sanskrit words: abhiyaan, a mission, and prashikshana, training"], figs: [["1000+", "students trained"], ["2018", "company founded"]], tags: ["Web Development", "Multimedia", "Technical Training", "Education Technology"], links: [["Company record", "https://www.zaubacorp.com/company/ABIYAANPRASHIKSHANA-TECH-SOLUTIONS-PRIVATE-LIMITED/U72900KA2018PTC115690"]] },
  { when: "2024 to 2026", org: "DriveGuard Intelligence", place: "Bengaluru", title: "Founder and AI research lead", line: "Telematics platform for motor insurance: real-time vehicle risk from driving data.",
    points: ["Models for location-based risk and driver behaviour", "Vehicle analytics with live monitoring", "A data pipeline handling over 1M data points a day", "Partnerships with insurers and fleet operators"], figs: [["95%", "underwriting accuracy"], ["1M+", "data points a day"], ["50+", "risk factors"]], tags: ["Python", "TensorFlow", "AWS", "Computer Vision", "Machine Learning"], links: [["Crunchbase", "https://www.crunchbase.com/organization/driveguard-intelligence"]] },
  { when: "Jun 2021 to Nov 2022", org: "Hemista", place: "Boston, remote", title: "Senior software engineer", line: "Boston investment platform for Indians living in the United States, with portfolios across both markets.",
    points: ["Lead frontend developer for versions 1, 2 and 3", "Serverless microservices that improved reliability by 40%", "Secure backend on API Gateway, Lambda and Cognito", "CloudFormation templates and CloudWatch monitoring"], figs: [["60%", "faster load time"], ["50%", "better dev efficiency"], ["90%", "fewer deployment errors"]], tags: ["NodeJS", "React", "Microservices", "AWS", "CloudFormation", "Serverless"], links: [["Press: the DriveWealth partnership", "https://financefeeds.com/drivewealth-cater-indians-united-states-via-hemista/"], ["Crunchbase", "https://www.crunchbase.com/organization/hemista"], ["Team page, archived", "https://web.archive.org/web/20221203080514/https://www.hemista.com/about-us/"]] },
  { when: "Dec 2019 to Nov 2020", org: "WeddingVia.com", place: "Bengaluru", title: "CTO", line: "Matrimony platform on web and mobile.",
    points: ["Led a team of 4 developers", "Rewrote the backend as microservices on AWS", "Automated deployments with infrastructure as code", "Built the back-office tools"], figs: [["50%", "better reliability"], ["75%", "fewer errors"], ["20%", "better UX scores"]], tags: ["AWS", "Microservices", "IaC", "MLOps", "Web/Mobile Development"], links: [["weddingvia.com", "https://weddingvia.com"], ["Crunchbase", "https://www.crunchbase.com/organization/weddingvia-com"]] },
  { when: "Nov 2017 to Jan 2019", org: "AdverSize", place: "Bengaluru", title: "Co-founder and CTO", line: "Online marketplace for booking billboards across India.",
    points: ["Raised ₹2 million in pre-seed funding", "Billboard campaigns for Redmi phones and the Russian aircraft maker MiG", "MiG's month-long Aero India 2019 campaign included the city's biggest hoarding, 200 by 50 feet", "Built the platform on the MEAN stack with REST APIs", "Set up AWS, Jenkins and JIRA from scratch"], figs: [["₹2M", "initial funding"], ["100%", "platform growth"], ["5+", "major clients"]], tags: ["MEAN Stack", "AWS", "Jenkins", "JIRA", "Git"], links: [["MiG campaign coverage", "https://www.media4growth.com/showcase/campaigns/migs-ooh-route-to-promote-fighter-planes-3568-53043"], ["Crunchbase", "https://www.crunchbase.com/organization/adversize"]] },
  { when: "2017", org: "ISRO, ISTRAC and Dvizira", place: "Bengaluru", title: "Trainee and intern", line: "Software for satellite orbit targeting, in the weeks before ISRO's 104-satellite launch.",
    points: ["Project trainee at the ISRO Satellite Centre: built the Profile Orbit Target File Generator", "Intern at ISTRAC, ISRO's tracking and command network, on mission control protocols", "Engineer intern at Dvizira"], figs: [["104", "satellites on the launch"]], tags: ["Satellite Systems", "Mission Control", "Hardware Testing", "Python"] },
  { when: "Aug 2016 to Jul 2017", org: "Yubaris", place: "Bengaluru", title: "Full-stack developer", line: "My first job: building and maintaining web applications.", points: ["Frontend and backend work on client web applications"], tags: ["PHP", "Web Development", "Full Stack"] },
];

export type Project = { name: string; role: string; when: string; line: string; points: string[]; figs: Fig[]; tags: string[] };
export const PROJECTS: Project[] = [
  { name: "CoachList", role: "Technical lead", when: "Jun 2022 to Feb 2023", line: "A marketplace for sports and fitness coaching, built to stay fast as it grew.", points: ["CloudFront and Lightsail tuning", "Backend on API Gateway, Lambda and Cognito", "Infrastructure automated with CloudFormation", "Live monitoring with CloudWatch"], figs: [["60%", "faster load"], ["90%", "fewer errors"], ["99.9%", "uptime"]], tags: ["AWS", "CloudFormation", "Node.js", "React", "CloudWatch"] },
  { name: "BlueQueue", role: "AI consultant", when: "Dec 2020 to Nov 2022", line: "Early GPT-3 product: step-by-step plans and product recommendations.", points: ["Plan generation with GPT-3 Davinci, Codex and BERT", "Recommendation engine across Amazon, Walmart, Kroger and Target data"], figs: [["4+", "models used"], ["5+", "data sources"], ["40%", "more efficient"]], tags: ["GPT-3", "BERT", "Machine Learning", "Python", "Data Analytics"] },
  { name: "Digivaxc", role: "Full-stack engineer", when: "Jan 2021 to Apr 2022", line: "A US digital health wallet: vaccine and test records shown by QR code.", points: ["Encrypted health records", "International certificate standards", "Mobile web app with live verification"], figs: [["50K+", "users"], ["75%", "faster processing"], ["99.9%", "accuracy"]], tags: ["React Native", "Node.js", "MongoDB", "AWS", "JWT"] },
  { name: "Innade", role: "Senior software engineer", when: "Sep 2021 to Feb 2022", line: "A complete first version, built as the only engineer.", points: ["Frontend, backend and deployment from nothing", "Documentation for the team that followed"], figs: [["100%", "complete"], ["6 mo", "timeline"], ["MERN", "stack"]], tags: ["MongoDB", "Express.js", "React", "Node.js", "AWS"] },
  { name: "LIM Lessons", role: "Frontend developer", when: "Mar 2021 to May 2021", line: "Search-friendly, multilingual pages for an online language learning community.", points: ["Server-side rendering for search", "Multilingual support", "Faster React Native builds"], figs: [["40%", "better SEO ranking"], ["45%", "faster load"], ["35%", "better retention"]], tags: ["React", "Next.js", "SSR", "i18n", "React Native"] },
];

export const PAPERS = [
  { kind: "Journal article", year: "2026", title: "Portable optical determination of copper(II) in water using machine learning-assisted calibration: comparative evaluation of regression models and analytical validation", venue: "International Journal of Environmental Analytical Chemistry", by: "Co-author", text: "A portable optical sensor for copper in water. We compared 30 regression models on 97 samples. The best, Extra Trees, reached a mean R² of 0.9998.", links: [["Read the paper", "https://doi.org/10.1080/03067319.2026.2710703"]] },
  { kind: "Conference paper", year: "2026", title: "A Portable Smart Electrochemical Sensor System for Real-Time Pb²⁺ Detection in Water", venue: "IEEE CISCON 2026", by: "Co-author", text: "A low-cost device that measures lead in water on site, with a touchscreen and no lab bench. Its response is almost perfectly linear, with an R² of 0.9999.", links: [["Read the paper", "https://doi.org/10.1109/CISCON71603.2026.11709236"]] },
  { kind: "Conference paper", year: "2024", title: "Machine Learning Techniques for Predicting Olive Oil Pigment Concentrations", venue: "MIND 2024, published by Springer in Communications in Computer and Information Science, 2026", by: "First author", text: "Separates the pigments in extra virgin olive oil from one absorption spectrum. Every method rebuilt the spectrum with an R² above 0.99.", links: [["Read the paper", "https://doi.org/10.1007/978-3-032-14531-4_45"], ["Preprint (PDF)", "/docs/olive-oil-pigments.pdf"]] },
  { kind: "Preprint", year: "2024", title: "CMBAnalysis: A Modern Framework for High-Precision Cosmic Microwave Background Analysis", venue: "arXiv:2411.12207", by: "Sole author", text: "An open-source Python framework that estimates cosmological parameters from Planck satellite data. Running the sampling in parallel cuts analysis time by up to 75%.", links: [["Read on arXiv", "https://arxiv.org/abs/2411.12207"], ["View the code", "https://github.com/skashyapsri/CMBAnalysis"]] },
  { kind: "Best Paper, ICST 2025", year: "2025", title: "Sustainable Healthcare Through Early Autism Spectrum Disorder Detection: A Multi-Model Machine Learning Framework for Survey-Based Assessment and Classification", venue: "International Conclave on Sustainable Technologies", by: "Co-author", text: "Four models screen for autism from questionnaires. Random forest and support vector machines both reached 98% accuracy on the survey data.", links: [] },
  { kind: "Manuscript", year: "2025", title: "Data-Driven Analysis of Olive Oil Pigments via Regularized Adaptive Deconvolution and Machine Learning Integration", venue: "Written for Engineering Applications of Artificial Intelligence", by: "First author", text: "A model that separates overlapping pigments without ever predicting an impossible negative amount, and shows which wavelengths it relied on.", links: [["Preprint (PDF)", "/docs/olive-oil-rad.pdf"]] },
];

export const STUDIES = [
  ["Solar irradiance forecasting", "MSc dissertation, Liverpool John Moores University", "An adversarial sparse transformer that forecasts sunlight from NASA POWER data, with CERES and MERRA-2 as sources. The focus is on difficult weather."],
  ["ISRO satellite launch project", "ISRO Satellite Centre, 2017", "The Profile Orbit Target File Generator, plus validation of mission parameters, in the weeks before the 104-satellite launch."],
  ["Mission control systems", "ISTRAC", "Studied real-time satellite tracking, data acquisition and control protocols at ISRO's telemetry and command network."],
  ["Defence technology research", "DRDO collaboration", "Detection algorithms and real-time signal processing for border security."],
  ["Business analytics research", "IIIT Bangalore", "Data science strategy for a Brazilian e-commerce company, from pipelines to process improvement."],
  ["Power system security", "BE project", "A support vector machine in Matlab that classifies a power grid as secure or insecure, using a composite security index."],
  ["Wireless power from solar satellites", "IEEE PES Student Chapter Conference, 2016", "A feasibility paper on beaming solar power to Earth."],
];

export const EDUCATION = [
  ["2026", "Liverpool John Moores University, UK", "Master of Science (Research), Artificial Intelligence"],
  ["2024", "International Institute of Information Technology Bangalore", "Executive Postgraduate Diploma, Machine Learning and Artificial Intelligence. GPA 3.54 of 4.0"],
  ["2015 to 2022", "Vidyavardhaka College of Engineering, Mysuru", "Bachelor of Engineering, Electrical and Electronics Engineering"],
  ["2013 to 2015", "National College, Basavanagudi, Bengaluru", "Pre-University Course, Science"],
  ["2004 to 2013", "SSB International School", "High school"],
];

const v = (id: string) => `https://coursera.org/verify/${id}`;
/** Title, issuer, year or certificate number, proof. */
export const CERTS: [string, [string, string, string?, string?][]][] = [
  ["AWS and Google Cloud", [
    ["Architecting for Operational Excellence on AWS", "Pluralsight", "2020", "aws-operational"], ["Architecting for Reliability on AWS", "Pluralsight", "2020", "aws-reliability"], ["Automating AWS with CloudFormation", "Pluralsight", "2020", "aws-cloudformation"], ["AWS Lambda Foundations", "Amazon Web Services", "2020", "aws-lambda"], ["Introduction to Containers", "Amazon Web Services", "2020", "aws-containers"], ["AWS Well-Architected", "Amazon Web Services", "2020", "aws-well-architected"],
    ["Google Cloud Platform Fundamentals: Core Infrastructure", "Coursera", "2023", v("ZW4GYXTGLNJJ")], ["Google Cloud Platform Big Data and Machine Learning Fundamentals", "Coursera", "2023", v("PDNBLD7738SD")]]],
  ["AI and machine learning", [
    ["Neural Networks and Deep Learning", "Coursera", "2023", v("AKUNFJJDCE7Y")], ["Introduction to TensorFlow for AI, ML, and Deep Learning", "Coursera", "2023", v("78XQJZD29LD6")], ["Deep Learning 101", "PadhAI, One Fourth Labs", "2019", "deep-learning-101"], ["Deep Learning 102", "PadhAI, One Fourth Labs", "2020", "deep-learning-102"], ["Machine Learning 101", "GUVI, IITM Research Park", "2020", "machine-learning-101"], ["Machine Learning", "Coursera, audited", "2018"], ["Data Science and Machine Learning with Python", "Udemy", "2018"], ["Knowledge Graphs for RAG", "DeepLearning.AI"], ["Neo4j and LLM Fundamentals", "Neo4j"], ["Introduction to Data Science in Python", "Coursera"], ["Microsoft Professional Program Certificate in Data Science", "edX, audited"]]],
  ["Software", [
    ["Building Microservices", "Pluralsight", "2020", "building-microservices"], ["Building Reactive Microservices", "Pluralsight", "2020", "reactive-microservices"], ["Microservices: The Big Picture", "Pluralsight", "2020", "microservices-big-picture"], ["Microservices DevOps", "Pluralsight", "2020", "microservices-devops"], ["Microservices Fundamentals", "Pluralsight", "2020", "microservices-fundamentals"], ["Your Microservices Transition", "Pluralsight", "2020", "microservices-transition"], ["Node.js: The Big Picture", "Pluralsight", "2020", "node-big-picture"], ["MongoDB Basics", "MongoDB University", "2020", "mongodb-basics"], ["Advanced Java", "NIIT Limited"], ["Java 8", "Udemy"]]],
  ["Finance and professional", [
    ["Strategic Management", "Coursera", "2023", v("LCC95B4386XU")], ["Financial Markets: A Beginner's Module", "NSEIT Limited", "Nov 2018 to Nov 2023"], ["NISM-Series-X-A: Investment Adviser (Level 1)", "NISM", "Dec 2018 to Dec 2021"], ["Stock Market Foundations", "Udemy"], ["Accounting in 60 minutes", "Udemy"], ["Psychology of Persuasion", "Udemy"], ["Effective Time Management", "Udemy"], ["Everyday Mindfulness", "Udemy"], ["Telecom Technology", "Real Time Travel Connections"]]],
];

export const INSTRUMENTS = [
  ["Piano", "Since 2008. Five grades of Trinity College London training, and many recitals."],
  ["Mridangam", "Since 2020. Trained by Vid. Bhanuprakash Kolar, with two levels from Rabindra Bharathi University."],
  ["Sitar", "Since 2021. Trained by Pt. Radhakrishna, a senior disciple of Pt. Ravishankar."],
  ["Guitar", "Carnatic style on acoustic and electric. Trained by Acharya R. Vijayendran."],
  ["Djembe", "Since 2020."],
  ["Ukulele", "Since 2023."],
  ["Handpan", "The newest one."],
];
export const TRACKS = [["First Light", "Piano instrumental", "Gpdl9pTENmk"], ["Metallic Meltdown", "Metal rock and violin fusion", "AMAZOB48ovM"], ["Pulse of Harmony", "Progressive house", "7E10AvyMot4"], ["Infinite Echoes", "Interstellar ambient", "1VQE7d_BlSY"], ["Harbor of Hope", "Piano instrumental", "FmlqoAqknok"], ["Enchanted Strings", "String ensemble", "UVS0Mg3jPok"]];
export const VIDEOS = [
  ["oNZaPD1VW1g", "Thyagaraja krithi, nadaswaram sound on GeoShred"], ["JRyoWkF81AM", "Sundari Kannal Oru Sethi on guitar"], ["JpWCY4ufECs", "Srimannarayana on Carnatic guitar"], ["9BbHJ_v9_gk", "Raag Ahir Bhairavi on ukulele"], ["E6UZgpBXazE", "Vageeshwari Vani Saraswathi on GeoShred"],
  ["oX1XeFMOGGo", "Pibare Rama Rasam on Carnatic guitar"], ["8Dv_4dsZ7kM", "Raga Yamunakalyani on bansuri"], ["ETAGQ42szz8", "Stairway to Heaven intro on ukulele"], ["oAWeA_3YWYc", "Srimannarayana, instrumental version"], ["7crnptiKVMg", "Pibare Rama Rasam, short version"],
];
const ig = (p: string) => `https://www.instagram.com/${p}/`;
export const INSTA = [["ig-stage", "On stage, December 2024", ig("reel/DEAIQGwPPOd")], ["ig-geoshred", "GeoShred by the sea", ig("reel/DEXSxwCvr-a")], ["ig-guitar", "A Hindi melody on electric guitar", ig("reel/DEgllLpvTRW")], ["ig-sitar", "Raag Yaman on sitar", ig("reel/Cz6AkQjv1Lq")], ["ig-portrait", "Acoustic guitar", ig("p/DEFoaGPyOJc")]];
const gh = (r: string) => `https://github.com/skashyapsri/${r}`;
export const OPEN = [
  { img: "cmb", alt: "Measured cosmic microwave background spectrum with the fitted curve", name: "CMBAnalysis", by: "Python", text: "Fits models of the early universe to cosmic microwave background data. The code behind my 2024 arXiv paper.", links: [["Code", gh("CMBAnalysis")], ["Paper", "https://arxiv.org/abs/2411.12207"]] },
  { img: "ghi", alt: "Map of which past hours the forecasting model pays attention to", name: "Solar energy forecasting", by: "Python", text: "My master's thesis code: a sparse transformer, trained against a second network, that forecasts sunlight reaching the ground.", links: [["Code", gh("ghi-forecasting")]] },
] as const;
export const APPS = [
  { img: "app-areca", alt: "Areca nut collector app on a phone", name: "Areca nut collector", text: "Phone app for photographing and grading areca nuts, to build a training set for a sorting model.", link: "https://areca-annotator.kashyaptech.in" },
  { img: "app-chrom", alt: "Chromium calibration curves with one measured sample", name: "Chromium in water", text: "Turns a light reading from a water sample into a chromium level and its likely pH.", link: "https://papaya-lamington-20dec1.netlify.app" },
  { img: "app-ram", alt: "Ram Tech quotation system dashboard", name: "Ram Tech quotations", text: "Proof of concept for a precision manufacturer: enter the parts and processes, get a quotation as a PDF." },
] as { img: string; alt: string; name: string; text: string; link?: string }[];
export const FUN: { img: string; alt: string; name: string; text: string; links: [string, string][] }[] = [
  { img: "app-gold", alt: "Gold and oil prices since 2014 with world events marked", name: "Gold, oil and geopolitics", text: "Charts gold, oil and bond prices since 2014 against 83 world events, each with its source.", links: [["Open it", "https://willowy-alpaca-244a69.netlify.app"]] },
  { img: "solar", alt: "Simulation of the Sun moving through the spiral arms of the Milky Way", name: "Solar system in the galaxy", text: "Watch the Sun travel around the Milky Way, with its age, temperature and brightness as it goes.", links: [["Open it", "https://skashyapsri.github.io/solar-galactic-motion/"], ["Code", gh("solar-galactic-motion")]] },
  { img: "app-vidya", alt: "Madhwa Vidhya list of hymns to practise", name: "Madhwa Vidhya", text: "Prototype for learning Vedic hymns, verse by verse.", links: [["Open it", "https://taupe-kataifi-9ee5d5.netlify.app"]] },
  { img: "app-chat", alt: "ChatterPal chat screen", name: "ChatterPal and Battleship", text: "Two small React builds: a chat interface, and the two-player board game.", links: [["ChatterPal code", gh("chatterpal")], ["Battleship code", gh("battleship-game")]] },
];
export const REPOS: [string, [string, string, string][]][] = [
  ["Machine learning", [["Dielectric properties", "Predicts how polymer composites behave in an electric field", gh("enhanced-dielectric-properties-prediction")], ["Oil absorbance", "Compares models on maize, rapeseed and olive oil spectra", gh("Absorbance-Prediction-Using-ML")], ["Gesture recognition", "Reads hand gestures from video", gh("gesture-recognition-deep-learning")], ["Melanoma detection", "Image classifier for skin cancer", gh("melanoma-detection-case-study")]]],
  ["Data studies", [["Telecom churn", "Which high-value customers are about to leave", gh("telecom-churn-case-study")], ["Lending Club", "What loan defaults have in common", gh("Lending-Club-Case-Study")], ["Bike sharing", "What drives daily rentals", gh("bike-sharing-case-study")], ["House prices", "Ridge and lasso regression", gh("house-price-prediction")]]],
  ["Teaching material", [["Applied mathematics for engineers", "Session notebooks and slides", gh("Applied-Mathematics-for-Engineers")], ["Cloud RAG workshop", "Notebook and slides", gh("Cloud-RAG")], ["MEAN course", "Exercises and project ideas for web development", gh("MEAN")]]],
  ["Web and tools", [["AgriScrapper", "Browser extension that collects crop market prices", gh("AgriScrapper")], ["Result scraper", "Fetches university exam results", gh("resultScraper")], ["College website", "For a government college in Bengaluru", gh("GFGCMB")]]],
];

/** Work shown in the project explorer. `pic` is the photo key; without one, the figures take its place. */
export type Shown = { id: string; kind?: string; name: string; role: string; when: string; line: string; points: string[]; figs?: Fig[]; tags: string[]; links?: Link[]; pic?: string; fit?: string; alt?: string };
const role = (org: string, id: string, name: string, more: Partial<Shown>): Shown => { const r = ROLES.find((x) => x.org === org)!; return { id, name, role: r.title, when: r.when, line: r.line, points: r.points, figs: r.figs, tags: r.tags, links: r.links, ...more }; };
const client = (name: string, id: string): Shown => ({ id, ...PROJECTS.find((x) => x.name === name)! });
const app = (img: string, id: string, fit: string): Shown => { const a = APPS.find((x) => x.img === img)!; return { id, name: a.name, role: "Designer and developer", when: "", line: a.text, points: [], tags: [], links: a.link ? [["Open it", a.link]] : undefined, pic: img, fit, alt: a.alt }; };
export const SHOWN: [string, Shown[]][] = [
  ["Startups I founded or led", [
    role("WeddingVia.com", "weddingvia", "WeddingVia", { pic: "weddingvia", fit: "dark", alt: "Screens from the WeddingVia mobile app" }),
    role("DriveGuard Intelligence", "driveguard", "DriveGuard Intelligence", { pic: "driveguard", alt: "DriveGuard app showing a driving score" }),
    role("AdverSize", "adversize", "AdverSize", { pic: "mig-billboard", fit: "fill", alt: "A floodlit MiG-35 billboard in Bengaluru" }),
  ]],
  ["Client products", [
    { id: "northloop", name: "North Loop Technologies", role: "Full-stack engineer", when: "Dec 2020 to Mar 2021", line: "Corporate banking for businesses, built on ICICI's API suite.", points: ["Mutual fund platform", "Expense and cash flow tools", "Razorpay and Cashfree payments"], figs: [["₹50 crore+", "in transactions"]], tags: [], pic: "northloop", fit: "dark", alt: "North Loop screens: document upload, mutual funds and bank linking" },
    role("Hemista", "hemista", "Hemista", {}), client("Digivaxc", "digivaxc"), client("CoachList", "coachlist"), client("BlueQueue", "bluequeue"),
    { id: "retailor", name: "Retailor", role: "Kashyap Tech client", when: "", line: "Business-to-business retail on web and mobile.", points: ["Coupons and cashback", "Checkout and payments"], tags: [], pic: "retailor", fit: "dark", alt: "Retailor screens: coupon setup and payment" },
    client("Innade", "innade"), client("LIM Lessons", "lim-lessons"),
  ]],
  ["Tools I designed and built", [app("app-ram", "ram-tech", "top"), app("app-areca", "areca", ""), app("app-chrom", "chromium", "")]],
];
const KIND: Record<string, string> = {"weddingvia": "Matrimony app", "driveguard": "Motor insurance", "adversize": "Billboard booking", "northloop": "Business banking", "hemista": "Cross-border investing", "digivaxc": "Digital health wallet", "coachlist": "Coaching marketplace", "bluequeue": "Early GPT-3 product", "retailor": "Business-to-business retail", "innade": "First version, built alone", "lim-lessons": "Language learning", "ram-tech": "Factory quotations", "areca": "Farming and image data", "chromium": "Water testing"};
SHOWN.forEach(([, list]) => list.forEach((s) => (s.kind = KIND[s.id])));
