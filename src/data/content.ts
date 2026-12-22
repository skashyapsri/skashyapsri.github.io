// Facts shared across the page. Papers were checked against Crossref, OpenAlex and arXiv in December 2026.
export const EMAIL = "skashyapsri04@gmail.com";
export const LINKS = {
  linkedin: "https://www.linkedin.com/in/srikrishna-s-kashyap/",
  github: "https://github.com/skashyapsri",
  orcid: "https://orcid.org/0009-0008-9508-058X",
  youtube: "https://www.youtube.com/@TranquilityTuned",
  album: "https://www.youtube.com/playlist?list=PLDMSNUaiwhByGcPw3taw4fUaofXVivJ-J",
  instagram: "https://www.instagram.com/srikrishna_s_kashyap",
};

export const PAPERS = {
  cmb: { title: "CMBAnalysis: A Modern Framework for High\u2060-\u2060Precision Cosmic Microwave Background Analysis", doi: "10.48550/arXiv.2411.12207", url: "https://arxiv.org/abs/2411.12207", code: "https://github.com/skashyapsri/CMBAnalysis" },
  copper: { title: "Portable optical determination of copper(II) in water using machine learning-assisted calibration: comparative evaluation of regression models and analytical validation", doi: "10.1080/03067319.2026.2710703" },
  lead: { title: "A Portable Smart Electrochemical Sensor System for Real\u2060-\u2060Time Pb²⁺ Detection in Water", doi: "10.1109/CISCON71603.2026.11709236" },
  olive: { title: "Machine Learning Techniques for Predicting Olive Oil Pigment Concentrations", doi: "10.1007/978-3-032-14531-4_45" },
};

export const NOW = 2027;
export type Row = { name: string; role: string; from: number; to: number; years: string; kind: "now" | "past" | "study" };
export const TRACK: Row[] = [
  { name: "CredMatrix", role: "Engineering lead, through Kashyap Tech", from: 2025.5, to: NOW, years: "2025 to now", kind: "now" },
  { name: "Savasana AI", role: "Head of Product & Engineering", from: 2023.3, to: NOW, years: "2023 to now", kind: "now" },
  { name: "Kashyap Tech", role: "Founder and consultant", from: 2020.95, to: NOW, years: "2020 to now", kind: "now" },
  { name: "Abiyaanprashikshana", role: "Director of a technical training company", from: 2018.6, to: NOW, years: "2018 to now", kind: "now" },
  { name: "DriveGuard Intelligence", role: "Founder, motor insurance risk from telematics", from: 2024, to: 2026.5, years: "2024 to 2026", kind: "past" },
  { name: "Hemista, Boston", role: "Senior engineer on a robo-adviser", from: 2021.45, to: 2022.9, years: "2021 to 2022", kind: "past" },
  { name: "WeddingVia", role: "Interim CTO, team of four", from: 2020, to: 2020.95, years: "2020", kind: "past" },
  { name: "AdverSize", role: "Co-founder and CTO, outdoor advertising", from: 2017.85, to: 2019.05, years: "2017 to 2019", kind: "past" },
  { name: "ISRO", role: "Project trainee, orbit target file generator", from: 2017, to: 2017.55, years: "2017", kind: "past" },
  { name: "Yubaris", role: "Full-stack developer", from: 2016.6, to: 2017.55, years: "2016 to 2017", kind: "past" },
  { name: "Liverpool John Moores University", role: "MSc (Research), Artificial Intelligence", from: 2024.6, to: 2026.4, years: "Graduated 2026", kind: "study" },
  { name: "IIIT Bangalore", role: "Executive PG, Machine Learning and AI", from: 2023.1, to: 2024.3, years: "2023 to 2024", kind: "study" },
  { name: "Vidyavardhaka College of Engineering", role: "BE, Electrical and Electronics", from: 2015.6, to: 2022.5, years: "2015 to 2022", kind: "study" },
];

export const CLIENTS = [
  ["BlueQueue", "Plan generation and product recommendations with early GPT-3 and BERT models"],
  ["CoachList", "Coaching platform on AWS, with infrastructure as code and monitoring"],
  ["North Loop", "Corporate banking: ICICI's API suite, payment gateways and a mutual fund platform"],
  ["Digivaxc", "Digital health wallet for vaccine and test records"],
  ["Innade", "First version of its web product, built as the only engineer"],
  ["LIM Lessons", "Search-friendly, multilingual pages for a learning platform"],
];
