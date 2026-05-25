// OpportunityAtlas AI: global demo intelligence built with plain JavaScript.

const tiers = [
  "Tier 1: Global Leaders",
  "Tier 2: High-Growth Tech",
  "Tier 3: Strong Regional Employers",
  "Tier 4: Entry-Friendly Companies",
  "Tier 5: Startup / Agency / Local Business",
  "Tier 6: Nonprofit / Public Sector / Education"
];

const regions = ["North America", "Europe", "Asia", "Middle East", "Africa", "Latin America", "Oceania"];
const industries = ["AI", "Software", "UX Design", "FinTech", "Gaming", "Cloud", "Cybersecurity", "E-commerce", "Healthcare", "Education", "Government", "Media", "Retail Tech", "Consulting", "Design Tools", "SaaS", "Telecommunications", "Creative Agencies", "Nonprofit"];
const roles = ["Front-End Developer", "UX Designer", "UI Designer", "AI Developer", "Product Designer", "Web Developer", "Data Visualization Developer", "Software Developer", "Digital Designer", "Product Manager Intern", "Marketing Technology Specialist", "Business Analyst"];
const difficulties = ["Very High", "High", "Medium", "Accessible"];
const skillCategories = ["Front-End", "Design", "AI", "Data", "Cloud", "Business", "Marketing Tech"];
const salaryBands = ["Entry", "Mid", "Premium", "Elite"];

function cleanText(value) {
  return String(value)
    .replaceAll("S\u00c3\u00a3o", "Sao")
    .replaceAll("Bogot\u00c3\u00a1", "Bogota")
    .replaceAll("\u00e2\u201a\u00ac", "EUR ")
    .replaceAll("\u00c2\u00a3", "GBP ")
    .replaceAll("\u00c2\u00a5", "JPY ")
    .replaceAll("\u00e2\u201a\u00b9", "INR ")
    .replaceAll("\u00e2\u201a\u00a9", "KRW ");
}

const cityData = [
  ["Toronto", "North America", [43.6532, -79.3832], 91, ["AI", "FinTech", "Software"], ["Cohere", "Shopify", "RBC", "Wealthsimple"], ["AI Developer", "Product Designer", "Front-End Developer"], "$78k-$135k CAD", "Very High", "Strong", "High"],
  ["Ottawa", "North America", [45.4215, -75.6972], 82, ["Government", "Telecommunications", "Cybersecurity"], ["Shopify", "Kinaxis", "Nokia", "Adobe Canada"], ["Web Developer", "Business Analyst", "AI Developer"], "$72k-$118k CAD", "High", "Strong", "High"],
  ["Vancouver", "North America", [49.2827, -123.1207], 86, ["Gaming", "UX Design", "Cloud"], ["Microsoft", "Amazon", "Hootsuite", "Electronic Arts"], ["UX Designer", "Product Designer", "Software Developer"], "$75k-$128k CAD", "High", "Excellent", "High"],
  ["Montreal", "North America", [45.5017, -73.5673], 88, ["AI", "Gaming", "Education"], ["Mila", "Google", "Unity", "Lightspeed"], ["AI Developer", "Data Visualization Developer", "Front-End Developer"], "$70k-$122k CAD", "Very High", "Moderate", "High"],
  ["New York", "North America", [40.7128, -74.006], 93, ["FinTech", "Media", "AI"], ["Google", "Bloomberg", "Spotify", "Datadog"], ["AI Developer", "UX Designer", "Product Manager Intern"], "$95k-$165k USD", "Very High", "Moderate", "High"],
  ["San Francisco", "North America", [37.7749, -122.4194], 98, ["AI", "Software", "Design Tools"], ["OpenAI", "NVIDIA", "Figma", "Notion"], ["AI Developer", "Software Developer", "Product Designer"], "$120k-$210k USD", "Medium", "Strong", "Elite"],
  ["Seattle", "North America", [47.6062, -122.3321], 92, ["Cloud", "AI", "E-commerce"], ["Microsoft", "Amazon", "Tableau", "Expedia Group"], ["Cloud Developer", "Data Visualization Developer", "Front-End Developer"], "$105k-$178k USD", "High", "Excellent", "High"],
  ["Austin", "North America", [30.2672, -97.7431], 84, ["Software", "SaaS", "Retail Tech"], ["Dell Technologies", "Oracle", "Canva", "Tesla"], ["Front-End Developer", "Product Designer", "AI Developer"], "$85k-$145k USD", "High", "Strong", "High"],
  ["Boston", "North America", [42.3601, -71.0589], 87, ["Healthcare", "Education", "AI"], ["HubSpot", "IBM Research", "Moderna", "Toast"], ["AI Developer", "UX Researcher", "Data Visualization Developer"], "$92k-$155k USD", "High", "Moderate", "High"],
  ["London UK", "Europe", [51.5072, -0.1276], 91, ["FinTech", "AI", "Consulting"], ["Google", "Revolut", "Wise", "Publicis Sapient"], ["Product Designer", "Business Analyst", "Software Developer"], "£45k-£95k GBP", "High", "Strong", "High"],
  ["Berlin", "Europe", [52.52, 13.405], 86, ["SaaS", "E-commerce", "Design Tools"], ["SAP", "Zalando", "Miro", "DeepL"], ["Front-End Developer", "UX Designer", "Product Manager Intern"], "€48k-€88k EUR", "High", "Strong", "High"],
  ["Amsterdam", "Europe", [52.3676, 4.9041], 87, ["FinTech", "E-commerce", "Cloud"], ["Booking.com", "Adyen", "Uber", "Miro"], ["Software Developer", "Data Visualization Developer", "UX Designer"], "€50k-€92k EUR", "High", "Strong", "High"],
  ["Paris", "Europe", [48.8566, 2.3522], 85, ["AI", "Consulting", "Creative Agencies"], ["Capgemini", "Publicis Sapient", "DeepL", "Adobe"], ["UX Designer", "AI Developer", "Digital Designer"], "€45k-€86k EUR", "High", "Moderate", "High"],
  ["Dublin", "Europe", [53.3498, -6.2603], 88, ["Cloud", "SaaS", "Software"], ["Google", "Meta", "Salesforce", "Stripe"], ["Software Developer", "Product Manager Intern", "Business Analyst"], "€48k-€90k EUR", "High", "Strong", "High"],
  ["Zurich", "Europe", [47.3769, 8.5417], 89, ["AI", "FinTech", "Cybersecurity"], ["Google", "IBM", "Oracle", "Adobe"], ["AI Developer", "Software Developer", "Data Visualization Developer"], "CHF 85k-CHF 150k", "Medium", "Moderate", "Premium"],
  ["Dubai", "Middle East", [25.2048, 55.2708], 84, ["Government", "E-commerce", "AI"], ["Careem", "Noon", "Emirates Group", "Dubai Future Foundation"], ["Product Designer", "AI Developer", "Business Analyst"], "AED 160k-320k", "High", "Strong", "High"],
  ["Bengaluru", "Asia", [12.9716, 77.5946], 90, ["Software", "AI", "Cloud"], ["Infosys", "TCS", "Wipro", "Google"], ["Software Developer", "AI Developer", "Web Developer"], "₹8L-₹35L INR", "Very High", "Strong", "High"],
  ["Singapore", "Asia", [1.3521, 103.8198], 89, ["FinTech", "E-commerce", "Cloud"], ["Grab", "Sea Group", "Google", "Stripe"], ["Product Manager Intern", "Software Developer", "UX Designer"], "S$60k-S$130k", "High", "Strong", "High"],
  ["Tokyo", "Asia", [35.6762, 139.6503], 86, ["Gaming", "AI", "Consumer Tech"], ["Sony", "Rakuten", "LINE", "Toyota"], ["Software Developer", "UI Designer", "Data Visualization Developer"], "¥5.5M-¥12M JPY", "Medium", "Moderate", "High"],
  ["Seoul", "Asia", [37.5665, 126.978], 85, ["AI", "Gaming", "Consumer Tech"], ["Samsung", "Naver", "Kakao", "LG"], ["AI Developer", "Product Designer", "Software Developer"], "₩45M-₩110M KRW", "Medium", "Moderate", "High"],
  ["Sydney", "Oceania", [-33.8688, 151.2093], 87, ["Design Tools", "FinTech", "SaaS"], ["Atlassian", "Canva", "Afterpay", "Xero"], ["Product Designer", "Front-End Developer", "UX Designer"], "A$80k-A$150k", "High", "Excellent", "High"],
  ["Melbourne", "Oceania", [-37.8136, 144.9631], 82, ["Retail Tech", "Creative Agencies", "Education"], ["REA Group", "Telstra", "Xero", "WiseTech Global"], ["Web Developer", "Digital Designer", "Business Analyst"], "A$75k-A$135k", "High", "Strong", "High"],
  ["São Paulo", "Latin America", [-23.5558, -46.6396], 84, ["FinTech", "E-commerce", "Software"], ["Mercado Libre", "Nubank", "iFood", "Globant"], ["Software Developer", "UX Designer", "Data Visualization Developer"], "R$90k-R$220k BRL", "High", "Strong", "High"],
  ["Mexico City", "Latin America", [19.4326, -99.1332], 82, ["FinTech", "E-commerce", "Consulting"], ["Kavak", "Rappi", "Oracle", "IBM"], ["Web Developer", "Product Designer", "Business Analyst"], "MX$420k-MX$980k", "High", "Strong", "High"],
  ["Cape Town", "Africa", [-33.9249, 18.4241], 78, ["E-commerce", "FinTech", "Creative Agencies"], ["Takealot", "Yoco", "Amazon", "Jumia"], ["Web Developer", "UX Designer", "Marketing Technology Specialist"], "R420k-R950k ZAR", "High", "Strong", "High"],
  ["Nairobi", "Africa", [-1.2921, 36.8219], 80, ["FinTech", "Nonprofit", "Telecommunications"], ["M-Pesa", "Andela", "Flutterwave", "Jumia"], ["Software Developer", "Business Analyst", "AI Developer"], "KES 1.8M-5M", "High", "Strong", "High"]
].map(city => ({
  name: cleanText(city[0]), region: city[1], coords: city[2], score: city[3], industries: city[4],
  companies: city[5].map(cleanText), roles: city[6], salary: cleanText(city[7]), studentAccessibility: city[8],
  remoteFriendliness: city[9], accessibility: city[10],
  project: `${city[0]} opportunity intelligence dashboard for ${city[4][0]} students`,
  strategy: `Target ${city[6][0]} roles in ${city[0]}, build a focused ${city[4][0]} portfolio project, and network with teams at ${city[5].slice(0, 2).join(" and ")}.`
}));

const seedCompanies = [
  ["Google", 0, "AI", "North America", "Mountain View", "Very High", 74, 82, ["AI Developer", "Software Developer", "UX Designer"], ["Python", "JavaScript", "Algorithms", "System Design", "UX Research"], "Elite", "AI Search Experience Prototype"],
  ["Apple", 0, "Software", "North America", "Cupertino", "Very High", 70, 72, ["UI Designer", "Software Developer", "Product Designer"], ["Swift", "UI Design", "Accessibility", "Prototyping"], "Elite", "Privacy-first product experience prototype"],
  ["Microsoft", 0, "Cloud", "North America", "Redmond", "High", 82, 88, ["Cloud Developer", "AI Developer", "Product Manager Intern"], ["Azure", "React", "Python", "APIs", "Communication"], "Premium", "Cloud AI productivity dashboard"],
  ["Amazon", 0, "E-commerce", "North America", "Seattle", "Very High", 74, 78, ["Software Developer", "Business Analyst", "Data Visualization Developer"], ["JavaScript", "SQL", "Data Analysis", "Cloud"], "Elite", "Retail operations analytics dashboard"],
  ["Meta", 0, "Media", "North America", "Menlo Park", "Very High", 70, 78, ["Front-End Developer", "Product Designer", "AI Developer"], ["React", "Product Thinking", "Experimentation", "UX Research"], "Elite", "Social AI moderation insight tool"],
  ["NVIDIA", 0, "AI", "North America", "Santa Clara", "Very High", 68, 74, ["AI Developer", "Software Developer", "Data Visualization Developer"], ["Python", "Machine Learning", "CUDA Basics", "Data Visualization"], "Elite", "GPU demand visualization console"],
  ["OpenAI", 0, "AI", "North America", "San Francisco", "Very High", 64, 82, ["AI Developer", "Product Designer", "Software Developer"], ["AI APIs", "Prompt Engineering", "Python", "Evaluation"], "Elite", "AI Prompt Workflow Studio"],
  ["Tesla", 0, "Software", "North America", "Austin", "Very High", 68, 70, ["Software Developer", "Data Visualization Developer", "Product Designer"], ["JavaScript", "Maps", "Data Visualization", "APIs"], "Elite", "EV Charging Station Map"],
  ["IBM", 0, "Consulting", "North America", "Armonk", "High", 80, 76, ["Business Analyst", "AI Developer", "Software Developer"], ["Python", "Consulting", "Cloud", "Communication"], "Premium", "Enterprise AI transformation case study"],
  ["Oracle", 0, "Cloud", "North America", "Austin", "High", 78, 74, ["Software Developer", "Business Analyst", "Cloud Developer"], ["SQL", "Cloud", "JavaScript", "Dashboards"], "Premium", "Cloud database monitoring dashboard"],
  ["Adobe", 0, "Design Tools", "North America", "San Jose", "High", 82, 86, ["Product Designer", "UX Designer", "Front-End Developer"], ["Figma", "Design Systems", "JavaScript", "Creative Tools"], "Premium", "Creative Asset Management Dashboard"],
  ["Salesforce", 0, "SaaS", "North America", "San Francisco", "High", 84, 86, ["Business Analyst", "Software Developer", "Product Manager Intern"], ["CRM", "JavaScript", "Data Analysis", "Communication"], "Premium", "CRM AI sales insights app"],
  ["Samsung", 0, "Software", "Asia", "Seoul", "High", 74, 68, ["Software Developer", "UI Designer", "AI Developer"], ["Android", "UX", "Python", "Product Thinking"], "Premium", "Smart device experience dashboard"],
  ["Sony", 0, "Gaming", "Asia", "Tokyo", "High", 76, 66, ["UI Designer", "Software Developer", "Data Visualization Developer"], ["UI Design", "JavaScript", "Analytics", "Gaming UX"], "Premium", "Game performance dashboard"],
  ["Intel", 0, "Cybersecurity", "North America", "Santa Clara", "High", 72, 70, ["Software Developer", "Data Visualization Developer", "AI Developer"], ["Python", "Systems", "Data Visualization", "Security"], "Premium", "Chip supply intelligence dashboard"],
  ["Cisco", 0, "Cybersecurity", "North America", "San Jose", "High", 80, 82, ["Cybersecurity Analyst", "Software Developer", "Business Analyst"], ["Networking", "Security", "Python", "Dashboards"], "Premium", "Network risk monitoring console"],
  ["Shopify", 1, "E-commerce", "North America", "Ottawa", "High", 88, 94, ["Front-End Developer", "Product Designer", "Web Developer"], ["HTML", "CSS", "JavaScript", "React", "UX"], "Premium", "E-commerce Analytics Dashboard"],
  ["Stripe", 1, "FinTech", "Europe", "Dublin", "Very High", 76, 86, ["Software Developer", "Product Designer", "Business Analyst"], ["APIs", "JavaScript", "Payments", "Documentation"], "Elite", "Payment onboarding optimization app"],
  ["Canva", 1, "Design Tools", "Oceania", "Sydney", "High", 88, 90, ["Product Designer", "Front-End Developer", "UX Designer"], ["Figma", "React", "Design Systems", "Accessibility"], "Premium", "Creator template performance dashboard"],
  ["Figma", 1, "Design Tools", "North America", "San Francisco", "Very High", 80, 88, ["Product Designer", "UX Designer", "Front-End Developer"], ["Figma", "Design Systems", "Collaboration", "React"], "Elite", "Collaborative UX Case Study Platform"],
  ["Notion", 1, "SaaS", "North America", "San Francisco", "High", 82, 90, ["Product Designer", "Software Developer", "Marketing Technology Specialist"], ["Product Thinking", "Writing", "JavaScript", "UX"], "Premium", "Student productivity AI workspace"],
  ["Datadog", 1, "Cloud", "North America", "New York", "High", 78, 86, ["Data Visualization Developer", "Software Developer", "Business Analyst"], ["Dashboards", "SQL", "Cloud", "JavaScript"], "Premium", "Observability command center"],
  ["Vercel", 1, "Cloud", "North America", "New York", "High", 82, 92, ["Front-End Developer", "Web Developer", "Software Developer"], ["React", "Next.js", "Deployment", "APIs"], "Premium", "Web performance deployment dashboard"],
  ["GitLab", 1, "SaaS", "North America", "Remote", "High", 86, 96, ["Software Developer", "Product Manager Intern", "Business Analyst"], ["GitHub", "DevOps", "Writing", "JavaScript"], "Premium", "Developer workflow analytics app"],
  ["Snowflake", 1, "Cloud", "North America", "Bozeman", "High", 74, 84, ["Data Visualization Developer", "Software Developer", "Business Analyst"], ["SQL", "Data Modeling", "Dashboards", "Cloud"], "Premium", "Data warehouse cost dashboard"],
  ["MongoDB", 1, "Software", "North America", "New York", "High", 82, 86, ["Software Developer", "Web Developer", "Business Analyst"], ["JavaScript", "Databases", "APIs", "Documentation"], "Premium", "Developer education portal"],
  ["Atlassian", 1, "SaaS", "Oceania", "Sydney", "High", 86, 92, ["Product Manager Intern", "UX Designer", "Software Developer"], ["Agile", "UX", "JavaScript", "Communication"], "Premium", "Team productivity insight board"],
  ["ServiceNow", 1, "SaaS", "North America", "Santa Clara", "High", 80, 84, ["Business Analyst", "Software Developer", "Product Designer"], ["Workflow", "JavaScript", "Dashboards", "Communication"], "Premium", "IT workflow automation app"],
  ["Cloudflare", 1, "Cybersecurity", "North America", "San Francisco", "High", 78, 88, ["Software Developer", "Data Visualization Developer", "Cybersecurity Analyst"], ["Security", "Cloud", "JavaScript", "Data"], "Premium", "Internet traffic security dashboard"],
  ["Miro", 1, "Design Tools", "Europe", "Amsterdam", "High", 84, 90, ["UX Designer", "Product Designer", "Front-End Developer"], ["Figma", "Collaboration", "Design Systems", "React"], "Premium", "Remote workshop planning tool"],
  ["Hugging Face", 1, "AI", "Europe", "Paris", "High", 82, 92, ["AI Developer", "Data Visualization Developer", "Product Designer"], ["Python", "Machine Learning", "APIs", "Community"], "Premium", "Model comparison explorer"]
];

const moreCompanies = [
  "Wealthsimple|FinTech|North America|Toronto", "Cohere|AI|North America|Toronto", "Clio|SaaS|North America|Vancouver", "Hootsuite|Media|North America|Vancouver", "Lightspeed|Retail Tech|North America|Montreal", "Kinaxis|Software|North America|Ottawa", "D2L|Education|North America|Kitchener", "TELUS|Telecommunications|North America|Vancouver", "Bell|Telecommunications|North America|Montreal", "Rogers|Telecommunications|North America|Toronto", "RBC|FinTech|North America|Toronto", "TD|FinTech|North America|Toronto", "Scotiabank|FinTech|North America|Toronto", "CIBC|FinTech|North America|Toronto", "BMO|FinTech|North America|Toronto", "CGI|Consulting|North America|Montreal",
  "Spotify|Media|Europe|Stockholm", "SAP|Software|Europe|Walldorf", "Siemens|Software|Europe|Munich", "ASML|Software|Europe|Veldhoven", "Revolut|FinTech|Europe|London", "Wise|FinTech|Europe|London", "Klarna|FinTech|Europe|Stockholm", "Booking.com|E-commerce|Europe|Amsterdam", "Adyen|FinTech|Europe|Amsterdam", "DeepL|AI|Europe|Cologne", "Graphcore|AI|Europe|Bristol", "Zalando|E-commerce|Europe|Berlin", "Capgemini|Consulting|Europe|Paris", "Publicis Sapient|Consulting|Europe|Paris",
  "Tencent|Gaming|Asia|Shenzhen", "Alibaba|E-commerce|Asia|Hangzhou", "ByteDance|Media|Asia|Beijing", "TSMC|Software|Asia|Hsinchu", "Infosys|Consulting|Asia|Bengaluru", "TCS|Consulting|Asia|Mumbai", "Wipro|Consulting|Asia|Bengaluru", "Grab|E-commerce|Asia|Singapore", "Sea Group|Gaming|Asia|Singapore", "Rakuten|E-commerce|Asia|Tokyo", "LINE|Media|Asia|Tokyo", "Naver|AI|Asia|Seoul", "Kakao|Media|Asia|Seoul",
  "Careem|E-commerce|Middle East|Dubai", "Noon|E-commerce|Middle East|Dubai", "Talabat|E-commerce|Middle East|Dubai", "Emirates Group|Travel Tech|Middle East|Dubai", "STC|Telecommunications|Middle East|Riyadh", "Aramco Digital|AI|Middle East|Dhahran", "Etisalat|Telecommunications|Middle East|Abu Dhabi", "Dubai Future Foundation|Government|Middle East|Dubai",
  "Xero|FinTech|Oceania|Wellington", "Afterpay|FinTech|Oceania|Melbourne", "REA Group|Retail Tech|Oceania|Melbourne", "Telstra|Telecommunications|Oceania|Melbourne", "WiseTech Global|Software|Oceania|Sydney",
  "Mercado Libre|E-commerce|Latin America|Buenos Aires", "Nubank|FinTech|Latin America|São Paulo", "Rappi|E-commerce|Latin America|Bogotá", "Kavak|Retail Tech|Latin America|Mexico City", "Globant|Consulting|Latin America|Buenos Aires", "iFood|E-commerce|Latin America|São Paulo",
  "Andela|Education|Africa|Nairobi", "Flutterwave|FinTech|Africa|Lagos", "Jumia|E-commerce|Africa|Lagos", "M-Pesa|FinTech|Africa|Nairobi", "Yoco|FinTech|Africa|Cape Town", "Takealot|E-commerce|Africa|Cape Town"
];

const practicalNames = [
  "Local Web Studio", "Shopify Launch Agency", "Community UX Lab", "Small SaaS Collective", "Government Digital Vendor", "Healthcare Clinic Tech Team", "Retail Automation Agency", "University Innovation Office", "College Learning Systems", "Nonprofit Data Studio", "Creative Growth Agency", "Business Automation Partners", "Civic Services Lab", "Local Marketing Technology Team", "Education Analytics Group", "Startup Design Studio", "Small Business Booking Systems", "Public Sector Experience Team", "Healthcare Portal Builders", "Regional Cloud Consultancy"
];

function makeCompanyFromSeed(seed) {
  const [name, tierIndex, industry, region, hq, difficulty, studentFriendly, remoteFriendly, bestRoles, skills, salaryBand, project] = seed;
  return makeCompany({ name, tier: tiers[tierIndex], industry, region, hq, difficulty, studentFriendly, remoteFriendly, bestRoles, skills, salaryBand, project });
}

function makeCompany(config) {
  const roleSet = config.bestRoles || rolesByIndustry(config.industry);
  const skills = config.skills || skillsByIndustry(config.industry);
  const niceToHaveSkills = niceSkillsByIndustry(config.industry);
  const tier = config.tier || tierFromDifficulty(config.difficulty);
  const fit = Math.round((config.studentFriendly + config.remoteFriendly + (difficultyScore(config.difficulty) * 0.7)) / 2.7);

  return {
    name: cleanText(config.name),
    tier,
    industry: config.industry,
    region: config.region,
    headquarters: cleanText(config.hq),
    hiringDifficulty: config.difficulty,
    studentFriendliness: config.studentFriendly,
    remoteFriendliness: config.remoteFriendly,
    bestRoles: roleSet,
    roleCategories: roleSet,
    requiredSkills: skills,
    niceToHaveSkills,
    salaryRange: salaryFor(config.salaryBand || "Mid", config.region),
    salaryBand: config.salaryBand || "Mid",
    studentFitScore: fit,
    opportunitySignal: Math.round((fit + config.remoteFriendly + difficultyScore(config.difficulty)) / 3),
    portfolioProject: cleanText(config.project || projectFor(config.name, config.industry)),
    networkingMessage: `Hi, I am exploring early-career ${roleSet[0]} opportunities and admire how ${config.name} works in ${config.industry}. I built a related portfolio project and would appreciate one suggestion on what your team values in student candidates.`,
    resumeKeywords: [...new Set([...skills.slice(0, 4), config.industry, "student project", "measurable impact"])],
    summary: `${config.name} is a ${config.region} ${config.industry} employer with strong opportunities for ${roleSet.slice(0, 2).join(" and ")} candidates.`,
    whyItMatters: `${config.name} gives students a concrete way to connect ${config.industry} skills with business impact, portfolio evidence, and recruiter-friendly storytelling.`,
    difficultyExplanation: `${config.hiringDifficulty} difficulty based on brand demand, role competition, student accessibility, and how much proof-of-work is usually expected.`
  };
}

const companies = [
  ...seedCompanies.map(makeCompanyFromSeed),
  ...moreCompanies.map((item, index) => {
    const [name, industry, region, hq] = item.split("|");
    const tierIndex = index % 6 < 2 ? 2 : index % 6 < 4 ? 3 : 1;
    return makeCompany({
      name, industry, region, hq,
      tier: tiers[tierIndex],
      difficulty: ["High", "Medium", "Accessible"][index % 3],
      studentFriendly: 74 + (index % 18),
      remoteFriendly: 68 + (index % 24),
      salaryBand: ["Entry", "Mid", "Premium"][index % 3]
    });
  }),
  ...Array.from({ length: 70 }, (_, index) => {
    const base = practicalNames[index % practicalNames.length];
    const region = regions[index % regions.length];
    const industry = ["Creative Agencies", "Nonprofit", "Education", "Healthcare", "Government", "Retail Tech", "SaaS"][index % 7];
    return makeCompany({
      name: `${base} ${index + 1}`,
      tier: tiers[index % 4 === 0 ? 5 : 4],
      industry,
      region,
      hq: cityData[index % cityData.length].name,
      difficulty: index % 3 === 0 ? "Accessible" : "Medium",
      studentFriendly: 82 + (index % 16),
      remoteFriendly: 70 + (index % 24),
      salaryBand: index % 4 === 0 ? "Entry" : "Mid",
      project: projectFor(base, industry)
    });
  })
];

companies.push(makeCompany({
  name: "Deloitte",
  tier: tiers[2],
  industry: "Consulting",
  region: "North America",
  hq: "New York",
  difficulty: "High",
  studentFriendly: 82,
  remoteFriendly: 78,
  bestRoles: ["Business Analyst", "Product Manager Intern", "Data Visualization Developer"],
  skills: ["Business Analysis", "Dashboards", "Communication", "SQL", "Presentation"],
  salaryBand: "Premium",
  project: "Digital Transformation Case Study App"
}));

let selectedCity = cityData[0];
let selectedCompany = companies[0];
let selectedRole = "Front-End Developer";
let savedCompanies = JSON.parse(localStorage.getItem("oaSavedCompanies") || "[]");
let favoriteCities = JSON.parse(localStorage.getItem("oaFavoriteCities") || "[]");
let comparisonItems = [];
let currentMatches = [];
let map;
let modalMap;
let mapLayers = {};
let intelligenceCities = [];
let intelligenceCompanies = [];
let mapLayerState = {
  cities: true,
  companies: true,
  heatmap: true,
  hotspots: true,
  remote: true,
  featured: true,
  student: true
};
let charts = {};
const state = {
  selectedSignal: null,
  selectedCity: selectedCity,
  selectedCompany: selectedCompany,
  activeMarkerId: null,
  activeMarker: null,
  isMapMoving: false,
  movedUntil: 0,
  isModalOpen: false,
  signalPreviewOpen: false,
  densityMode: "Standard",
  focusMode: false
};

const featuredReports = [
  { company: "Google", title: "AI Search Experience Prototype" },
  { company: "Shopify", title: "E-commerce Analytics Dashboard" },
  { company: "OpenAI", title: "Prompt Workflow Studio" },
  { company: "RBC", title: "FinTech Budget Intelligence App" },
  { company: "Adobe", title: "Creative Asset Management Dashboard" },
  { company: "Deloitte", title: "Digital Transformation Case Study App" }
];

const els = {
  skillsInput: document.getElementById("skillsInput"),
  analyzeButton: document.getElementById("analyzeButton"),
  clearSavedButton: document.getElementById("clearSavedButton"),
  matchResults: document.getElementById("matchResults"),
  tierFilter: document.getElementById("tierFilter"),
  regionFilter: document.getElementById("regionFilter"),
  industryFilter: document.getElementById("industryFilter"),
  roleFilter: document.getElementById("roleFilter"),
  difficultyFilter: document.getElementById("difficultyFilter"),
  salaryFilter: document.getElementById("salaryFilter"),
  skillFilter: document.getElementById("skillFilter"),
  studentFilter: document.getElementById("studentFilter"),
  remoteFilter: document.getElementById("remoteFilter"),
  resetFiltersButton: document.getElementById("resetFiltersButton"),
  companyGrid: document.getElementById("companyGrid"),
  resultCount: document.getElementById("resultCount"),
  cityName: document.getElementById("cityName"),
  cityRegion: document.getElementById("cityRegion"),
  cityScore: document.getElementById("cityScore"),
  citySalary: document.getElementById("citySalary"),
  cityStudent: document.getElementById("cityStudent"),
  cityRemote: document.getElementById("cityRemote"),
  cityAccess: document.getElementById("cityAccess"),
  cityIndustries: document.getElementById("cityIndustries"),
  cityCompanies: document.getElementById("cityCompanies"),
  cityRoles: document.getElementById("cityRoles"),
  cityProject: document.getElementById("cityProject"),
  cityStrategy: document.getElementById("cityStrategy"),
  favoriteCityButton: document.getElementById("favoriteCityButton"),
  difficultyLadder: document.getElementById("difficultyLadder"),
  compareType: document.getElementById("compareType"),
  compareSelect: document.getElementById("compareSelect"),
  addCompareButton: document.getElementById("addCompareButton"),
  comparisonGrid: document.getElementById("comparisonGrid"),
  strategyButton: document.getElementById("strategyButton"),
  strategyOutput: document.getElementById("strategyOutput"),
  attackPlanButton: document.getElementById("attackPlanButton"),
  copyPlanButton: document.getElementById("copyPlanButton"),
  attackPlanGrid: document.getElementById("attackPlanGrid"),
  cityModalButton: document.getElementById("cityModalButton"),
  reportsGrid: document.getElementById("reportsGrid"),
  savedCompaniesGrid: document.getElementById("savedCompaniesGrid"),
  detailModal: document.getElementById("detailModal"),
  modalClose: document.getElementById("modalClose"),
  modalContent: document.getElementById("modalContent"),
  radarButton: document.getElementById("radarButton"),
  opportunityRadar: document.getElementById("opportunityRadar"),
  pitchButton: document.getElementById("pitchButton"),
  pitchOutput: document.getElementById("pitchOutput"),
  companyPassport: document.getElementById("companyPassport"),
  pathwayButton: document.getElementById("pathwayButton"),
  pathwayRole: document.getElementById("pathwayRole"),
  pathwayTier: document.getElementById("pathwayTier"),
  pathwayLevel: document.getElementById("pathwayLevel"),
  pathwayOutput: document.getElementById("pathwayOutput"),
  constellationButton: document.getElementById("constellationButton"),
  constellationRole: document.getElementById("constellationRole"),
  constellationTier: document.getElementById("constellationTier"),
  constellationRegion: document.getElementById("constellationRegion"),
  constellationOutput: document.getElementById("constellationOutput"),
  heatIndexGrid: document.getElementById("heatIndexGrid"),
  snapshotButton: document.getElementById("snapshotButton"),
  snapshotOutput: document.getElementById("snapshotOutput"),
  commandPalette: document.getElementById("commandPalette"),
  commandSearch: document.getElementById("commandSearch"),
  commandList: document.getElementById("commandList"),
  mapDensity: document.getElementById("mapDensity"),
  mapCitiesCount: document.getElementById("mapCitiesCount"),
  mapCompaniesCount: document.getElementById("mapCompaniesCount"),
  mapRemoteCount: document.getElementById("mapRemoteCount"),
  mapStudentCount: document.getElementById("mapStudentCount"),
  hotspotList: document.getElementById("hotspotList"),
  signalPreview: document.getElementById("signalPreview"),
  proofLabButton: document.getElementById("proofLabButton"),
  proofLabOutput: document.getElementById("proofLabOutput"),
  pathwayRegion: document.getElementById("pathwayRegion"),
  constellationCompany: document.getElementById("constellationCompany"),
  waitlistForm: document.getElementById("waitlistForm"),
  waitlistName: document.getElementById("waitlistName"),
  waitlistEmail: document.getElementById("waitlistEmail"),
  waitlistRole: document.getElementById("waitlistRole"),
  waitlistGoal: document.getElementById("waitlistGoal"),
  waitlistMessage: document.getElementById("waitlistMessage")
};

function init() {
  els.skillsInput.value = localStorage.getItem("oaUserSkills") || "";
  restoreFilters();
  populateFilters();
  populatePathwayControls();
  populateConstellationControls();
  initMap();
  renderCity(selectedCity);
  renderCompanies();
  renderLadder();
  populateCompareSelect();
  renderComparison();
  renderReports();
  renderSavedCompanies();
  renderOpportunityRadar();
  renderHeatIndex();
  renderCompanyPassport();
  renderProofLab();
  buildPathway();
  renderConstellation();
  initCharts();
  bindEvents();
  initMotion();
  initCommandPalette();
}

function populateFilters() {
  fillSelect(els.tierFilter, ["All tiers", ...tiers]);
  fillSelect(els.regionFilter, ["All regions", ...regions]);
  fillSelect(els.industryFilter, ["All industries", ...industries]);
  fillSelect(els.roleFilter, ["All roles", ...roles]);
  fillSelect(els.difficultyFilter, ["All difficulties", ...difficulties]);
  fillSelect(els.salaryFilter, ["All salary ranges", ...salaryBands]);
  fillSelect(els.skillFilter, ["All skill categories", ...skillCategories]);
}

function fillSelect(select, options) {
  const saved = localStorage.getItem(`oaFilter:${select.id}`);
  select.innerHTML = options.map(option => `<option value="${option}">${option}</option>`).join("");
  if (saved && options.includes(saved)) select.value = saved;
}

function restoreFilters() {
  els.studentFilter.checked = localStorage.getItem("oaFilter:studentFilter") === "true";
  els.remoteFilter.checked = localStorage.getItem("oaFilter:remoteFilter") === "true";
}

function bindEvents() {
  els.analyzeButton.addEventListener("click", analyzeFit);
  els.clearSavedButton.addEventListener("click", clearSaved);
  els.resetFiltersButton.addEventListener("click", resetFilters);
  els.favoriteCityButton.addEventListener("click", favoriteCity);
  els.compareType.addEventListener("change", populateCompareSelect);
  els.addCompareButton.addEventListener("click", addComparison);
  els.strategyButton.addEventListener("click", renderStrategy);
  els.attackPlanButton.addEventListener("click", renderAttackPlan);
  els.copyPlanButton.addEventListener("click", copyAttackPlan);
  els.cityModalButton.addEventListener("click", () => openCityModal(selectedCity));
  els.radarButton.addEventListener("click", renderOpportunityRadar);
  els.pitchButton.addEventListener("click", renderRecruiterPitch);
  els.pathwayButton.addEventListener("click", buildPathway);
  if (els.proofLabButton) els.proofLabButton.addEventListener("click", renderProofLab);
  if (els.constellationButton) els.constellationButton.addEventListener("click", renderConstellation);
  if (els.waitlistForm) {
    els.waitlistForm.addEventListener("submit", event => {
      event.preventDefault();
      localStorage.setItem("oaWaitlist", JSON.stringify({
        name: els.waitlistName?.value || "",
        email: els.waitlistEmail.value,
        role: els.waitlistRole?.value || "Student",
        goal: els.waitlistGoal?.value || ""
      }));
      els.waitlistMessage.textContent = "Added to the early-access list for this local demo.";
      els.waitlistForm.classList.add("is-saved-pulse");
    });
  }
  els.snapshotButton.addEventListener("click", renderSnapshot);
  if (els.mapDensity) els.mapDensity.addEventListener("change", renderMapLayers);
  document.querySelectorAll("[data-map-layer]").forEach(input => {
    input.addEventListener("change", () => {
      mapLayerState[input.dataset.mapLayer] = input.checked;
      renderMapLayers();
    });
  });
  els.modalClose.addEventListener("click", closeModal);
  els.detailModal.addEventListener("click", event => {
    if (event.target === els.detailModal) closeModal();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeCommandPalette();
      closeModal();
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openCommandPalette();
    }
  });
  els.skillsInput.addEventListener("input", () => localStorage.setItem("oaUserSkills", els.skillsInput.value));

  [els.tierFilter, els.regionFilter, els.industryFilter, els.roleFilter, els.difficultyFilter, els.salaryFilter, els.skillFilter].forEach(select => {
    select.addEventListener("change", () => {
      localStorage.setItem(`oaFilter:${select.id}`, select.value);
      animateFilteringThenRender();
    });
  });
  [els.studentFilter, els.remoteFilter].forEach(input => {
    input.addEventListener("change", () => {
      localStorage.setItem(`oaFilter:${input.id}`, input.checked);
      animateFilteringThenRender();
    });
  });
}

function initMap() {
  if (typeof L === "undefined") {
    document.getElementById("map").innerHTML = '<p class="empty-state">Map library could not load. Check your connection and refresh the page.</p>';
    return;
  }
  buildMapIntelligenceData();
  map = L.map("map", {
    zoomControl: false,
    worldCopyJump: true,
    preferCanvas: true
  }).setView([23, 8], 2);
  L.control.zoom({ position: "bottomright" }).addTo(map);
  L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
    attribution: "&copy; OpenStreetMap contributors &copy; CARTO",
    maxZoom: 18
  }).addTo(map);

  renderMapLayers();
  renderMapStats();
  renderHotspotList();

  map.on("zoomend", () => {
    const zoom = map.getZoom();
    const showCompanies = zoom >= 3;
    document.querySelectorAll("[data-map-layer='companies'], [data-map-layer='featured']").forEach(input => {
      input.closest("label").classList.toggle("is-muted", !showCompanies);
    });
  });
  map.on("movestart", () => {
    state.isMapMoving = true;
  });
  map.on("moveend", () => {
    state.isMapMoving = false;
    state.movedUntil = Date.now() + 220;
  });
  map.on("click", () => {
    if (Date.now() < state.movedUntil) return;
    closeSignalPreview();
    clearActiveMarker();
  });
}

function createClusterGroup() {
  if (L.markerClusterGroup) {
    return L.markerClusterGroup({
      showCoverageOnHover: false,
      spiderfyOnMaxZoom: true,
      maxClusterRadius: zoom => zoom < 3 ? 66 : zoom < 5 ? 50 : 32,
      iconCreateFunction: cluster => {
        const count = cluster.getChildCount();
        const size = count > 120 ? 58 : count > 50 ? 50 : 44;
        const tone = count > 120 ? "major" : count > 50 ? "strong" : "standard";
        return L.divIcon({
          className: "",
          html: `<div class="atlas-cluster atlas-cluster-${tone}"><strong>${count}</strong><span>signals</span></div>`,
          iconSize: [size, size],
          iconAnchor: [size / 2, size / 2]
        });
      }
    });
  }
  return L.layerGroup();
}

function renderMapLayers() {
  if (!map || !intelligenceCities.length) return;
  state.densityMode = els.mapDensity?.value || "Standard";
  Object.values(mapLayers).forEach(layer => layer && map.removeLayer(layer));
  mapLayers = {
    cities: createClusterGroup(),
    companies: createClusterGroup(),
    hotspots: L.layerGroup(),
    remote: L.layerGroup(),
    featured: createClusterGroup(),
    student: L.layerGroup(),
    heatmap: null
  };

  const density = state.densityMode;
  const cityLimit = density === "Calm" ? 85 : density === "Mastermind" ? intelligenceCities.length : density === "Dense" ? intelligenceCities.length : intelligenceCities.length;
  const companyLimit = density === "Calm" ? 150 : density === "Mastermind" ? intelligenceCompanies.length : density === "Dense" ? intelligenceCompanies.length : 320;
  const citySample = intelligenceCities.slice(0, cityLimit);
  const companySample = intelligenceCompanies.slice(0, companyLimit);

  citySample.forEach(city => mapLayers.cities.addLayer(createCityMarker(city, "city")));
  citySample.filter(city => city.remoteFriendliness === "Excellent" || city.remoteFriendliness === "Strong").slice(0, density === "Mastermind" ? 96 : density === "Dense" ? 72 : 46)
    .forEach(city => mapLayers.remote.addLayer(createCircleMarker(city, "remote")));
  citySample.filter(city => city.studentAccessibility === "Very High" || city.studentAccessibility === "High").slice(0, density === "Mastermind" ? 120 : density === "Dense" ? 90 : 64)
    .forEach(city => mapLayers.student.addLayer(createCircleMarker(city, "student")));
  citySample.filter(city => city.score >= 84).slice(0, density === "Mastermind" ? 120 : density === "Dense" ? 90 : 58)
    .forEach(city => mapLayers.hotspots.addLayer(createCircleMarker(city, "hotspot")));

  companySample.forEach(company => {
    const layer = featuredReports.some(report => report.company === company.name) || company.tier.includes("Tier 1")
      ? mapLayers.featured
      : mapLayers.companies;
    layer.addLayer(createCompanyMarker(company));
  });

  if (L.heatLayer) {
    const heatPoints = citySample.map(city => [city.lat, city.lng, Math.max(0.35, city.score / 100)]);
    mapLayers.heatmap = L.heatLayer(heatPoints, {
      radius: density === "Mastermind" ? 38 : density === "Dense" ? 34 : density === "Calm" ? 22 : 29,
      blur: 30,
      maxZoom: 6,
      gradient: { 0.25: "#2563eb", 0.45: "#06b6d4", 0.65: "#14b8a6", 0.82: "#f59e0b", 1: "#f97316" }
    });
  }

  if (mapLayerState.heatmap && mapLayers.heatmap) map.addLayer(mapLayers.heatmap);
  ["hotspots", "remote", "student", "cities", "companies", "featured"].forEach(name => {
    if (mapLayerState[name] && mapLayers[name]) map.addLayer(mapLayers[name]);
  });
}

function createCityMarker(city) {
  const marker = L.marker([city.lat, city.lng], {
    icon: mapIcon("city", city.score >= 90 ? "large" : "medium")
  });
  marker.bindTooltip(`
    <div class="atlas-tooltip-card">
      <strong>${city.name}</strong>
      <span>${city.region} / ${city.country}</span>
      <em>Opportunity ${city.score} / ${city.industries.slice(0, 2).join(", ")}</em>
    </div>
  `, { direction: "top", offset: [0, -12], className: "atlas-tooltip" });
  marker.on("click", event => handleCityMarkerClick(city, marker, event));
  marker.on("dblclick", event => handleMarkerDoubleClick("city", city, event));
  return marker;
}

function createCompanyMarker(company) {
  const featured = featuredReports.some(report => report.company === company.name) || company.tier.includes("Tier 1");
  const marker = L.marker([company.lat, company.lng], {
    icon: mapIcon(featured ? "featured" : "company", featured ? "large" : "small")
  });
  marker.bindTooltip(`
    <div class="atlas-tooltip-card">
      <strong>${company.name}</strong>
      <span>${company.industry} / ${company.tier.replace("Tier ", "T")}</span>
      <em>Student fit ${company.studentFit} / Proof ${company.proofScore}</em>
    </div>
  `, { direction: "top", offset: [0, -12], className: "atlas-tooltip" });
  marker.on("click", event => handleCompanyMarkerClick(company, marker, event));
  marker.on("dblclick", event => handleMarkerDoubleClick("company", company, event));
  return marker;
}

function createCircleMarker(city, type) {
  const colors = {
    remote: "#8b5cf6",
    student: "#10b981",
    hotspot: "#f59e0b"
  };
  const marker = L.circleMarker([city.lat, city.lng], {
    radius: type === "hotspot" ? 9 : 7,
    color: colors[type],
    fillColor: colors[type],
    fillOpacity: 0.18,
    weight: 2,
    opacity: 0.75
  });
  marker.bindTooltip(`
    <div class="atlas-tooltip-card">
      <strong>${city.name}</strong>
      <span>${type === "remote" ? "Remote-friendly hub" : type === "student" ? "Student-friendly zone" : "Hiring hotspot"}</span>
      <em>${city.region} / Score ${city.score}</em>
    </div>
  `, { direction: "top", className: "atlas-tooltip" });
  marker.on("click", event => handleCityMarkerClick(city, marker, event));
  marker.on("dblclick", event => handleMarkerDoubleClick("city", city, event));
  return marker;
}

function mapIcon(type, size = "medium") {
  const sizeMap = { small: 13, medium: 17, large: 21 };
  const colors = {
    city: "#06b6d4",
    company: "#3b82f6",
    featured: "#f59e0b"
  };
  const dimension = sizeMap[size];
  return L.divIcon({
    className: "",
    html: `<div class="atlas-marker atlas-${type}" style="--marker-color:${colors[type]};--marker-size:${dimension}px"></div>`,
    iconSize: [dimension + 10, dimension + 10],
    iconAnchor: [(dimension + 10) / 2, (dimension + 10) / 2]
  });
}

function handleCityMarkerClick(city, marker, event) {
  event?.originalEvent?.stopPropagation();
  if (Date.now() < state.movedUntil) return;
  const panelCity = cityData.find(item => item.name === cleanText(city.name)) || cityToPanelCity(city);
  selectedCity = panelCity;
  state.selectedCity = panelCity;
  state.selectedSignal = { type: "city", data: panelCity };
  setActiveMarker(marker, `city:${panelCity.name}`);
  updateSidePanelWithTransition("city", panelCity);
  showSignalPreview("city", panelCity);
  flyToSignal(city.lat, city.lng, Math.max(map.getZoom(), 5.4));
  drawSignalTrail("city", city);
}

function handleCompanyMarkerClick(markerCompany, marker, event) {
  event?.originalEvent?.stopPropagation();
  if (Date.now() < state.movedUntil) return;
  const company = markerCompany.company || companies.find(item => item.name === markerCompany.name);
  if (!company) return;
  selectedCompany = company;
  selectedRole = company.bestRoles[0];
  state.selectedCompany = company;
  state.selectedSignal = { type: "company", data: company };
  setActiveMarker(marker, `company:${company.name}`);
  const city = intelligenceCities.find(item => item.name === markerCompany.city);
  if (city) {
    selectedCity = cityData.find(item => item.name === city.name) || cityToPanelCity(city);
    state.selectedCity = selectedCity;
    updateSidePanelWithTransition("city", selectedCity);
  }
  renderStrategy();
  renderAttackPlan();
  renderProofLab();
  updateRadar();
  showSignalPreview("company", company);
  flyToSignal(markerCompany.lat, markerCompany.lng, Math.max(map.getZoom(), 6.2));
  drawSignalTrail("company", markerCompany);
}

function handleMarkerDoubleClick(type, data, event) {
  event?.originalEvent?.stopPropagation();
  state.movedUntil = Date.now() + 500;
  openSignalReport(type, data);
}

function updateSidePanelWithTransition(type, data) {
  const panel = document.querySelector(".city-panel");
  if (!panel) return;
  panel.classList.add("is-updating");
  setTimeout(() => {
    if (type === "city") renderCity(data);
    panel.classList.remove("is-updating");
  }, prefersReducedMotion() ? 0 : 120);
}

function flyToSignal(lat, lng, zoom = 5.5) {
  if (!map || state.isModalOpen) return;
  state.isMapMoving = true;
  map.flyTo([lat, lng], zoom, { duration: prefersReducedMotion() ? 0 : 0.95, easeLinearity: 0.22 });
}

function openSignalReport(type, data) {
  if (type === "city") {
    const city = data.lat ? (cityData.find(item => item.name === cleanText(data.name)) || cityToPanelCity(data)) : data;
    return openCityModal(city);
  }
  if (type === "company") {
    const company = data.company || companies.find(item => item.name === data.name) || data;
    return openCompanyModal(company);
  }
  return openIntelligenceModal(data, type);
}

function setActiveMarker(marker, id) {
  if (state.activeMarker && state.activeMarker.getElement) {
    state.activeMarker.getElement()?.classList.remove("is-active-signal");
  }
  state.activeMarker = marker;
  state.activeMarkerId = id;
  marker?.getElement?.()?.classList.add("is-active-signal");
}

function clearActiveMarker() {
  state.activeMarker?.getElement?.()?.classList.remove("is-active-signal");
  state.activeMarker = null;
  state.activeMarkerId = null;
  clearSignalTrail();
}

function showSignalPreview(type, data) {
  if (!els.signalPreview) return;
  state.signalPreviewOpen = true;
  const isCompany = type === "company";
  const company = isCompany ? data : null;
  const city = isCompany ? selectedCity : data;
  const match = company ? calculateMatch(company) : null;
  const proof = company ? proofOfWorkScore(company, match) : null;
  els.signalPreview.innerHTML = isCompany ? `
    <button class="signal-preview-close" type="button" aria-label="Close signal preview">&times;</button>
    <p class="eyebrow">Company Signal</p>
    <h3>${company.name}</h3>
    <div class="tag-row"><span class="tier-badge">${company.tier.replace("Tier ", "T")}</span><span class="industry-badge">${company.industry}</span></div>
    <p>${company.headquarters} / ${company.region}</p>
    <div class="signal-preview-stats">
      <span>Student fit <strong>${company.studentFitScore}</strong></span>
      <span>Proof <strong>${proof.score}</strong></span>
      <span>Match <strong>${match.percent}%</strong></span>
    </div>
    <p><strong>Best role:</strong> ${company.bestRoles[0]}</p>
    <div class="tag-row">${company.requiredSkills.slice(0, 3).map(skill => `<span class="tag">${skill}</span>`).join("")}</div>
    <div class="button-row">
      <button class="primary-button" data-preview-report="company">Open Signal Report</button>
      <button class="secondary-button" data-preview-save="${company.name}">Save to Passport</button>
      <button class="ghost-button" data-preview-trail>View Career Trail</button>
    </div>
  ` : `
    <button class="signal-preview-close" type="button" aria-label="Close signal preview">&times;</button>
    <p class="eyebrow">City Signal</p>
    <h3>${city.name}</h3>
    <p>${city.region} / Opportunity score ${city.score}</p>
    <div class="tag-row">${city.industries.slice(0, 3).map(item => `<span class="tag">${item}</span>`).join("")}</div>
    <p><strong>Best roles:</strong> ${city.roles.slice(0, 2).join(", ")}</p>
    <p><strong>Top companies:</strong> ${city.companies.slice(0, 3).join(", ")}</p>
    <p><strong>Salary:</strong> ${city.salary} / <strong>Student access:</strong> ${city.studentAccessibility}</p>
    <div class="button-row">
      <button class="primary-button" data-preview-report="city">Open Signal Report</button>
      <button class="secondary-button" data-preview-favorite>Save City</button>
    </div>
  `;
  els.signalPreview.classList.add("is-open");
  els.signalPreview.querySelector(".signal-preview-close")?.addEventListener("click", closeSignalPreview);
  els.signalPreview.querySelector("[data-preview-report]")?.addEventListener("click", () => openSignalReport(type, data));
  els.signalPreview.querySelector("[data-preview-save]")?.addEventListener("click", event => saveCompany(event.currentTarget.dataset.previewSave, event.currentTarget));
  els.signalPreview.querySelector("[data-preview-favorite]")?.addEventListener("click", favoriteCity);
  els.signalPreview.querySelector("[data-preview-trail]")?.addEventListener("click", () => {
    renderConstellation();
    document.querySelector("#constellations")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  });
}

function closeSignalPreview() {
  if (!els.signalPreview) return;
  state.signalPreviewOpen = false;
  els.signalPreview.classList.remove("is-open");
}

function drawSignalTrail(type, data) {
  if (!map || !L.polyline) return;
  clearSignalTrail();
  const city = type === "company"
    ? intelligenceCities.find(item => item.name === data.city)
    : data;
  if (!city) return;
  const related = intelligenceCompanies
    .filter(company => company.region === city.region)
    .slice(0, 4)
    .map(company => [company.lat, company.lng]);
  state.signalTrail = L.polyline([[city.lat, city.lng], ...related], {
    color: "#58e6ff",
    weight: 1.5,
    opacity: 0.46,
    dashArray: "6 10"
  }).addTo(map);
}

function clearSignalTrail() {
  if (state.signalTrail && map) map.removeLayer(state.signalTrail);
  state.signalTrail = null;
}

function selectMapCity(city) {
  const existing = cityData.find(item => item.name === city.name) || cityToPanelCity(city);
  selectedCity = existing;
  renderCity(existing);
  map.flyTo([city.lat, city.lng], Math.max(map.getZoom(), 5.5), { duration: 1.05, easeLinearity: 0.22 });
  showSignalPreview("city", existing);
}

function selectMapCompany(markerCompany) {
  const company = markerCompany.company || companies.find(item => item.name === markerCompany.name);
  if (!company) return;
  selectedCompany = company;
  selectedRole = company.bestRoles[0];
  renderStrategy();
  renderAttackPlan();
  updateRadar();
  const city = intelligenceCities.find(item => item.name === markerCompany.city);
  if (city) {
    selectedCity = cityData.find(item => item.name === city.name) || cityToPanelCity(city);
    renderCity(selectedCity);
    map.flyTo([markerCompany.lat, markerCompany.lng], Math.max(map.getZoom(), 6.2), { duration: 1.05, easeLinearity: 0.22 });
  }
  showSignalPreview("company", company);
}

function flyToCompany(company, showPreview = false) {
  if (!map || !company || !intelligenceCompanies.length) return;
  const markerCompany = intelligenceCompanies.find(item => item.name === company.name)
    || intelligenceCompanies.find(item => item.industry === company.industry && item.region === company.region);
  if (!markerCompany) return;
  flyToSignal(markerCompany.lat, markerCompany.lng, Math.max(map.getZoom(), 5.8));
  if (showPreview) {
    selectedCompany = company;
    selectedRole = company.bestRoles[0];
    const city = intelligenceCities.find(item => item.name === markerCompany.city);
    if (city) {
      selectedCity = cityData.find(item => item.name === city.name) || cityToPanelCity(city);
      updateSidePanelWithTransition("city", selectedCity);
    }
    showSignalPreview("company", company);
    drawSignalTrail("company", markerCompany);
    document.querySelector("#globalMap")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  }
}

function cityToPanelCity(city) {
  return {
    name: city.name,
    region: city.region,
    coords: [city.lat, city.lng],
    score: city.score,
    industries: city.industries,
    companies: city.companies,
    roles: city.roles,
    salary: city.salary,
    studentAccessibility: city.studentAccessibility,
    remoteFriendliness: city.remoteFriendliness,
    accessibility: city.studentAccessibility,
    project: city.project,
    strategy: city.strategy
  };
}

function renderMapStats() {
  if (!els.mapCitiesCount) return;
  els.mapCitiesCount.textContent = intelligenceCities.length;
  els.mapCompaniesCount.textContent = intelligenceCompanies.length;
  els.mapRemoteCount.textContent = intelligenceCities.filter(city => city.remoteFriendliness === "Excellent" || city.remoteFriendliness === "Strong").length;
  els.mapStudentCount.textContent = intelligenceCities.filter(city => city.studentAccessibility === "Very High" || city.studentAccessibility === "High").length;
}

function renderHotspotList() {
  if (!els.hotspotList) return;
  const names = ["Toronto", "London UK", "Singapore", "Bengaluru", "San Francisco", "Berlin", "Dubai", "Sydney"];
  els.hotspotList.innerHTML = names.map(name => {
    const city = intelligenceCities.find(item => item.name === name) || intelligenceCities.find(item => item.name.includes(name));
    return city ? `<button type="button" data-hotspot="${city.name}"><strong>${city.name}</strong><span>${city.score}</span></button>` : "";
  }).join("");
  els.hotspotList.querySelectorAll("[data-hotspot]").forEach(button => {
    button.addEventListener("click", () => {
      const city = intelligenceCities.find(item => item.name === button.dataset.hotspot);
      if (!city) return;
      els.hotspotList.querySelectorAll("button").forEach(item => item.classList.toggle("is-active", item === button));
      map.flyTo([city.lat, city.lng], 5.4, { duration: 1.05, easeLinearity: 0.22 });
      renderCity(cityData.find(item => item.name === city.name) || cityToPanelCity(city));
    });
  });
}

function buildMapIntelligenceData() {
  const baseCities = cityData.map(city => ({
    name: city.name,
    country: countryForCity(city.name),
    region: city.region,
    lat: city.coords[0],
    lng: city.coords[1],
    score: city.score,
    industries: city.industries,
    companies: city.companies,
    salary: city.salary,
    studentAccessibility: city.studentAccessibility,
    remoteFriendliness: city.remoteFriendliness,
    roles: city.roles,
    project: city.project,
    nextSkill: nextSkillForIndustry(city.industries[0]),
    strategy: city.strategy
  }));

  const generatedCities = globalCitySeeds().map((seed, index) => {
    const industry = industries[index % industries.length];
    const industry2 = industries[(index + 5) % industries.length];
    const industry3 = industries[(index + 11) % industries.length];
    const cityCompanies = companies
      .filter(company => company.region === seed.region || company.industry === industry)
      .slice(index % 12, index % 12 + 4);
    const score = 68 + ((index * 7) % 30);
    return {
      name: seed.name,
      country: seed.country,
      region: seed.region,
      lat: seed.lat,
      lng: seed.lng,
      score,
      industries: [industry, industry2, industry3],
      companies: cityCompanies.length ? cityCompanies.map(company => company.name).slice(0, 4) : ["Regional SaaS teams", "Digital agencies", "Public innovation labs"],
      salary: salaryFor(index % 4 === 0 ? "Premium" : index % 3 === 0 ? "Mid" : "Entry", seed.region),
      studentAccessibility: score >= 88 ? "Very High" : score >= 78 ? "High" : "Medium",
      remoteFriendliness: index % 5 === 0 ? "Excellent" : index % 3 === 0 ? "Strong" : "Moderate",
      roles: rolesByIndustry(industry),
      project: `${seed.name} ${industry} opportunity intelligence dashboard`,
      nextSkill: nextSkillForIndustry(industry),
      strategy: `Target ${rolesByIndustry(industry)[0]} roles in ${seed.name}, build a ${industry} project, and network with teams connected to ${industry2}.`
    };
  });

  const seen = new Set();
  intelligenceCities = [...baseCities, ...generatedCities].filter(city => {
    const key = `${city.name}:${city.country}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).sort((a, b) => b.score - a.score);

  intelligenceCompanies = companies.flatMap((company, index) => {
    const homeCity = intelligenceCities.find(city => city.name === company.headquarters)
      || intelligenceCities.find(city => city.region === company.region)
      || intelligenceCities[index % intelligenceCities.length];
    return [0, 1].map(offset => {
      const city = offset === 0 ? homeCity : intelligenceCities[(index * 3 + offset * 17) % intelligenceCities.length];
      const jitter = offset === 0 ? 0.08 : 0.18;
      const lat = city.lat + (((index % 7) - 3) * jitter);
      const lng = city.lng + ((((index + 2) % 7) - 3) * jitter);
      const match = calculateMatch(company);
      const proof = proofOfWorkScore(company, match);
      return {
        name: company.name,
        city: city.name,
        region: company.region,
        lat,
        lng,
        industry: company.industry,
        tier: company.tier,
        hiringDifficulty: company.hiringDifficulty,
        studentFit: company.studentFitScore,
        requiredSkills: company.requiredSkills,
        bestRoles: company.bestRoles,
        proofScore: proof.score,
        company
      };
    });
  });
}

function countryForCity(name) {
  const map = {
    Toronto: "Canada", Ottawa: "Canada", Vancouver: "Canada", Montreal: "Canada",
    "New York": "United States", "San Francisco": "United States", Seattle: "United States", Austin: "United States", Boston: "United States",
    "London UK": "United Kingdom", Berlin: "Germany", Amsterdam: "Netherlands", Paris: "France", Dublin: "Ireland", Zurich: "Switzerland",
    Dubai: "United Arab Emirates", Bengaluru: "India", Singapore: "Singapore", Tokyo: "Japan", Seoul: "South Korea",
    Sydney: "Australia", Melbourne: "Australia", "São Paulo": "Brazil", "Mexico City": "Mexico", "Cape Town": "South Africa", Nairobi: "Kenya"
  };
  return map[name] || "Global";
}

function nextSkillForIndustry(industry) {
  const skill = skillsByIndustry(industry)[0];
  return skill || "Portfolio storytelling";
}

function globalCitySeeds() {
  return [
    ["Waterloo","Canada","North America",43.4643,-80.5204],["Calgary","Canada","North America",51.0447,-114.0719],["Edmonton","Canada","North America",53.5461,-113.4938],["Quebec City","Canada","North America",46.8139,-71.208],["Halifax","Canada","North America",44.6488,-63.5752],["Winnipeg","Canada","North America",49.8951,-97.1384],["Mississauga","Canada","North America",43.589,-79.6441],["Kitchener","Canada","North America",43.4516,-80.4925],["Victoria","Canada","North America",48.4284,-123.3656],["Los Angeles","United States","North America",34.0522,-118.2437],["Chicago","United States","North America",41.8781,-87.6298],["Miami","United States","North America",25.7617,-80.1918],["Atlanta","United States","North America",33.749,-84.388],["Denver","United States","North America",39.7392,-104.9903],["Dallas","United States","North America",32.7767,-96.797],["Houston","United States","North America",29.7604,-95.3698],["Washington DC","United States","North America",38.9072,-77.0369],["Philadelphia","United States","North America",39.9526,-75.1652],["Portland","United States","North America",45.5152,-122.6784],["Raleigh","United States","North America",35.7796,-78.6382],["Pittsburgh","United States","North America",40.4406,-79.9959],["Minneapolis","United States","North America",44.9778,-93.265],["Phoenix","United States","North America",33.4484,-112.074],["Salt Lake City","United States","North America",40.7608,-111.891],["San Diego","United States","North America",32.7157,-117.1611],["Nashville","United States","North America",36.1627,-86.7816],
    ["Manchester","United Kingdom","Europe",53.4808,-2.2426],["Cambridge","United Kingdom","Europe",52.2053,0.1218],["Edinburgh","United Kingdom","Europe",55.9533,-3.1883],["Bristol","United Kingdom","Europe",51.4545,-2.5879],["Munich","Germany","Europe",48.1351,11.582],["Hamburg","Germany","Europe",53.5511,9.9937],["Frankfurt","Germany","Europe",50.1109,8.6821],["Stockholm","Sweden","Europe",59.3293,18.0686],["Copenhagen","Denmark","Europe",55.6761,12.5683],["Oslo","Norway","Europe",59.9139,10.7522],["Helsinki","Finland","Europe",60.1699,24.9384],["Madrid","Spain","Europe",40.4168,-3.7038],["Barcelona","Spain","Europe",41.3874,2.1686],["Lisbon","Portugal","Europe",38.7223,-9.1393],["Milan","Italy","Europe",45.4642,9.19],["Rome","Italy","Europe",41.9028,12.4964],["Vienna","Austria","Europe",48.2082,16.3738],["Prague","Czech Republic","Europe",50.0755,14.4378],["Warsaw","Poland","Europe",52.2297,21.0122],["Krakow","Poland","Europe",50.0647,19.945],["Budapest","Hungary","Europe",47.4979,19.0402],["Tallinn","Estonia","Europe",59.437,24.7536],["Vilnius","Lithuania","Europe",54.6872,25.2797],["Brussels","Belgium","Europe",50.8503,4.3517],["Luxembourg","Luxembourg","Europe",49.6116,6.1319],["Bucharest","Romania","Europe",44.4268,26.1025],
    ["Mumbai","India","Asia",19.076,72.8777],["Delhi","India","Asia",28.7041,77.1025],["Hyderabad","India","Asia",17.385,78.4867],["Pune","India","Asia",18.5204,73.8567],["Chennai","India","Asia",13.0827,80.2707],["Gurugram","India","Asia",28.4595,77.0266],["Shenzhen","China","Asia",22.5431,114.0579],["Beijing","China","Asia",39.9042,116.4074],["Shanghai","China","Asia",31.2304,121.4737],["Hangzhou","China","Asia",30.2741,120.1551],["Taipei","Taiwan","Asia",25.033,121.5654],["Hong Kong","Hong Kong","Asia",22.3193,114.1694],["Osaka","Japan","Asia",34.6937,135.5023],["Fukuoka","Japan","Asia",33.5904,130.4017],["Busan","South Korea","Asia",35.1796,129.0756],["Kuala Lumpur","Malaysia","Asia",3.139,101.6869],["Jakarta","Indonesia","Asia",-6.2088,106.8456],["Bangkok","Thailand","Asia",13.7563,100.5018],["Manila","Philippines","Asia",14.5995,120.9842],["Ho Chi Minh City","Vietnam","Asia",10.8231,106.6297],["Hanoi","Vietnam","Asia",21.0278,105.8342],
    ["Abu Dhabi","United Arab Emirates","Middle East",24.4539,54.3773],["Riyadh","Saudi Arabia","Middle East",24.7136,46.6753],["Jeddah","Saudi Arabia","Middle East",21.4858,39.1925],["Doha","Qatar","Middle East",25.2854,51.531],["Manama","Bahrain","Middle East",26.2235,50.5876],["Kuwait City","Kuwait","Middle East",29.3759,47.9774],["Muscat","Oman","Middle East",23.588,58.3829],["Tel Aviv","Israel","Middle East",32.0853,34.7818],["Amman","Jordan","Middle East",31.9539,35.9106],["Istanbul","Turkey","Middle East",41.0082,28.9784],
    ["Lagos","Nigeria","Africa",6.5244,3.3792],["Accra","Ghana","Africa",5.6037,-0.187],["Kigali","Rwanda","Africa",-1.9441,30.0619],["Casablanca","Morocco","Africa",33.5731,-7.5898],["Cairo","Egypt","Africa",30.0444,31.2357],["Johannesburg","South Africa","Africa",-26.2041,28.0473],["Pretoria","South Africa","Africa",-25.7479,28.2293],["Durban","South Africa","Africa",-29.8587,31.0218],["Addis Ababa","Ethiopia","Africa",8.9806,38.7578],["Tunis","Tunisia","Africa",36.8065,10.1815],["Dakar","Senegal","Africa",14.7167,-17.4677],["Abidjan","Côte d'Ivoire","Africa",5.36,-4.0083],
    ["Buenos Aires","Argentina","Latin America",-34.6037,-58.3816],["Santiago","Chile","Latin America",-33.4489,-70.6693],["Bogotá","Colombia","Latin America",4.711,-74.0721],["Medellín","Colombia","Latin America",6.2442,-75.5812],["Lima","Peru","Latin America",-12.0464,-77.0428],["Montevideo","Uruguay","Latin America",-34.9011,-56.1645],["Rio de Janeiro","Brazil","Latin America",-22.9068,-43.1729],["Florianópolis","Brazil","Latin America",-27.5949,-48.5482],["Curitiba","Brazil","Latin America",-25.4284,-49.2733],["Guadalajara","Mexico","Latin America",20.6597,-103.3496],["Monterrey","Mexico","Latin America",25.6866,-100.3161],["San José","Costa Rica","Latin America",9.9281,-84.0907],["Panama City","Panama","Latin America",8.9824,-79.5199],
    ["Brisbane","Australia","Oceania",-27.4698,153.0251],["Perth","Australia","Oceania",-31.9523,115.8613],["Adelaide","Australia","Oceania",-34.9285,138.6007],["Canberra","Australia","Oceania",-35.2809,149.13],["Auckland","New Zealand","Oceania",-36.8509,174.7645],["Wellington","New Zealand","Oceania",-41.2865,174.7762],["Christchurch","New Zealand","Oceania",-43.5321,172.6362],
    ["Cleveland","United States","North America",41.4993,-81.6944],["Columbus","United States","North America",39.9612,-82.9988],["Orlando","United States","North America",28.5383,-81.3792],["Charlotte","United States","North America",35.2271,-80.8431],["Bordeaux","France","Europe",44.8378,-0.5792],["Lyon","France","Europe",45.764,4.8357],["Rotterdam","Netherlands","Europe",51.9244,4.4777],["Thessaloniki","Greece","Europe",40.6401,22.9444],["Marrakesh","Morocco","Africa",31.6295,-7.9811],["Porto Alegre","Brazil","Latin America",-30.0346,-51.2177],["Quito","Ecuador","Latin America",-0.1807,-78.4678],["La Paz","Bolivia","Latin America",-16.4897,-68.1193],["Darwin","Australia","Oceania",-12.4634,130.8456],["Gold Coast","Australia","Oceania",-28.0167,153.4]
  ].map(([name, country, region, lat, lng]) => ({ name, country, region, lat, lng }));
}

function renderCity(city) {
  selectedCity = city;
  state.selectedCity = city;
  els.cityName.textContent = city.name;
  els.cityRegion.textContent = city.region;
  animateNumber(els.cityScore, city.score);
  els.citySalary.textContent = city.salary;
  els.cityStudent.textContent = city.studentAccessibility;
  els.cityRemote.textContent = city.remoteFriendliness;
  els.cityAccess.textContent = city.accessibility;
  els.cityIndustries.innerHTML = city.industries.map(text => `<span class="pill">${text}</span>`).join("");
  els.cityCompanies.innerHTML = city.companies.map(text => `<span class="pill">${text}</span>`).join("");
  els.cityRoles.innerHTML = city.roles.map(role => `<li>${role}</li>`).join("");
  els.cityProject.textContent = city.project;
  els.cityStrategy.textContent = city.strategy;
  els.favoriteCityButton.textContent = favoriteCities.includes(city.name) ? "City Saved" : "Save City";
  updateRadar();
}

function renderCompanies() {
  const filtered = getFilteredCompanies();
  els.resultCount.classList.add("copy-success");
  setTimeout(() => els.resultCount.classList.remove("copy-success"), 420);
  els.resultCount.textContent = `${filtered.length} companies`;
  els.companyGrid.innerHTML = filtered.slice(0, 80).map(company => companyCard(company)).join("");
  addCompanyCardEvents();
  revealCompanyCards();
  renderLadder();
  updateCharts();
}

function animateFilteringThenRender() {
  els.resultCount.textContent = "Filtering results...";
  els.companyGrid.querySelectorAll(".company-card").forEach(card => card.classList.add("is-filtering"));
  setTimeout(renderCompanies, prefersReducedMotion() ? 0 : 220);
}

function addCompanyCardEvents() {
  document.querySelectorAll("[data-view]").forEach(button => {
    if (button.dataset.bound === "true") return;
    button.dataset.bound = "true";
    button.addEventListener("click", () => selectCompany(button.dataset.view));
  });
  document.querySelectorAll("[data-save]").forEach(button => {
    if (button.dataset.bound === "true") return;
    button.dataset.bound = "true";
    button.addEventListener("click", () => saveCompany(button.dataset.save, button));
  });
  document.querySelectorAll("[data-copy]").forEach(button => {
    if (button.dataset.bound === "true") return;
    button.dataset.bound = "true";
    button.addEventListener("click", () => copyNetworkingMessage(button.dataset.copy, button));
  });
  document.querySelectorAll("[data-map-company]").forEach(button => {
    if (button.dataset.bound === "true") return;
    button.dataset.bound = "true";
    button.addEventListener("click", () => {
      const company = companies.find(item => item.name === button.dataset.mapCompany);
      flyToCompany(company, true);
      button.textContent = "On Atlas";
      button.classList.add("copy-success");
      setTimeout(() => {
        button.textContent = "View on Map";
        button.classList.remove("copy-success");
      }, 1000);
    });
  });
  document.querySelectorAll("[data-card-compare]").forEach(button => {
    if (button.dataset.bound === "true") return;
    button.dataset.bound = "true";
    button.addEventListener("click", () => {
      addItemToComparison("company", button.dataset.cardCompare);
      button.textContent = "Added";
      button.classList.add("copy-success");
    });
  });
  document.querySelectorAll("[data-remove-company]").forEach(button => {
    if (button.dataset.bound === "true") return;
    button.dataset.bound = "true";
    button.addEventListener("click", () => removeCompanyFromPassport(button.dataset.removeCompany));
  });
}

function selectCompany(name) {
  selectedCompany = companies.find(company => company.name === name) || selectedCompany;
  state.selectedCompany = selectedCompany;
  selectedRole = selectedCompany.bestRoles[0];
  renderStrategy();
  renderAttackPlan();
  updateRadar();
  renderProofLab();
  flyToCompany(selectedCompany);
  openCompanyModal(selectedCompany);
}

function getFilteredCompanies() {
  return companies.filter(company => {
    if (els.tierFilter.value !== "All tiers" && company.tier !== els.tierFilter.value) return false;
    if (els.regionFilter.value !== "All regions" && company.region !== els.regionFilter.value) return false;
    if (els.industryFilter.value !== "All industries" && company.industry !== els.industryFilter.value) return false;
    if (els.roleFilter.value !== "All roles" && !company.bestRoles.includes(els.roleFilter.value)) return false;
    if (els.difficultyFilter.value !== "All difficulties" && company.hiringDifficulty !== els.difficultyFilter.value) return false;
    if (els.salaryFilter.value !== "All salary ranges" && company.salaryBand !== els.salaryFilter.value) return false;
    if (els.skillFilter.value !== "All skill categories" && !skillCategoryMatch(company, els.skillFilter.value)) return false;
    if (els.studentFilter.checked && company.studentFriendliness < 82) return false;
    if (els.remoteFilter.checked && company.remoteFriendliness < 82) return false;
    return true;
  });
}

function calculateMatch(company) {
  const userSkills = getUserSkills();
  if (!userSkills.length) {
    return { percent: company.studentFitScore, matches: [], gaps: company.requiredSkills.slice(0, 3), nextSkill: company.requiredSkills[0] };
  }

  const matches = company.requiredSkills.filter(skill => {
    const normalizedSkill = skill.toLowerCase();
    return userSkills.some(userSkill => normalizedSkill.includes(userSkill) || userSkill.includes(normalizedSkill));
  });
  const gaps = company.requiredSkills.filter(skill => !matches.includes(skill));
  const raw = Math.round((matches.length / company.requiredSkills.length) * 72 + company.studentFriendliness * 0.18 + company.remoteFriendliness * 0.1);
  return { percent: Math.min(99, raw), matches, gaps, nextSkill: gaps[0] || "Portfolio storytelling" };
}

function renderLadder() {
  const sample = getFilteredCompanies().slice(0, 80).map(company => ({ company, match: calculateMatch(company).percent }));
  const groups = {
    "Dream Companies": sample.filter(item => item.company.hiringDifficulty === "Very High").slice(0, 6),
    "Reach Companies": sample.filter(item => item.company.hiringDifficulty === "High").slice(0, 6),
    "Target Companies": sample.filter(item => item.company.hiringDifficulty === "Medium").slice(0, 6),
    "Entry-Friendly Companies": sample.filter(item => item.company.hiringDifficulty === "Accessible" || item.company.studentFriendliness >= 86).slice(0, 6)
  };
  els.difficultyLadder.innerHTML = Object.entries(groups).map(([title, items]) => `
    <div class="ladder-column">
      <h3>${title}</h3>
      <div>${items.map(item => `<span>${item.company.name} / ${item.match}%</span>`).join("") || "<span>No matches yet</span>"}</div>
    </div>
  `).join("");
}

function populateCompareSelect() {
  const source = els.compareType.value === "city" ? cityData : companies;
  els.compareSelect.innerHTML = source.map(item => `<option value="${item.name}">${item.name}</option>`).join("");
}

function addComparison() {
  const type = els.compareType.value;
  const name = els.compareSelect.value;
  const id = `${type}:${name}`;
  if (comparisonItems.some(item => item.id === id)) return;
  if (comparisonItems.length >= 3) comparisonItems.shift();
  comparisonItems.push({ id, type, name });
  renderComparison();
}

function renderComparison() {
  comparisonItems = comparisonItems.filter(item => {
    return item.type === "city"
      ? cityData.some(city => city.name === item.name)
      : companies.some(company => company.name === item.name);
  });

  if (!comparisonItems.length) {
    els.comparisonGrid.innerHTML = '<p class="empty-state">Add companies or cities to compare opportunity score, skills, salary, remote fit, and best first step.</p>';
    return;
  }

  els.comparisonGrid.innerHTML = comparisonItems.map(item => {
    const data = item.type === "city" ? cityData.find(city => city.name === item.name) : companies.find(company => company.name === item.name);
    return item.type === "city" ? cityComparison(data) : companyComparison(data);
  }).join("");
}
function renderAttackPlan() {
  const match = calculateMatch(selectedCompany);
  const gap = match.nextSkill;
  const skills = getUserSkills().join(", ") || "your current student skill set";
  const weeks = [
    ["Week 1", "Resume and skill keyword upgrade", `Rewrite your resume headline for ${selectedRole} roles at ${selectedCompany.name}. Add keywords: ${selectedCompany.requiredSkills.slice(0, 4).join(", ")}. Study ${gap} for 45 minutes a day and update your portfolio intro for ${selectedCity.name}.`],
    ["Week 2", "Build recommended portfolio project", `Build ${selectedCompany.portfolioProject}. Use your current skills (${skills}) and visibly add ${gap}. Publish a clean README, screenshots, and a short problem statement.`],
    ["Week 3", "Apply and improve GitHub/portfolio", `Apply to ${selectedCompany.name} plus 8 similar ${selectedCompany.industry} companies. Improve GitHub commits, project polish, accessibility, and case-study metrics.`],
    ["Week 4", "Network and track interviews", `Send 10 targeted messages using the ${selectedCompany.name} networking message. Track replies, interviews, blockers, and next actions in a simple dashboard.`]
  ];

  els.attackPlanGrid.innerHTML = weeks.map(week => `
    <article class="week-card">
      <span>${week[0]}</span>
      <h3>${week[1]}</h3>
      <p>${week[2]}</p>
    </article>
  `).join("");
}

function copyAttackPlan() {
  const text = [...els.attackPlanGrid.querySelectorAll(".week-card")].map(card => card.innerText).join("\n\n");
  copyText(text || "Generate a 30-day career plan first.").then(() => {
    els.copyPlanButton.textContent = "Copied";
    els.copyPlanButton.classList.add("copy-success");
    setTimeout(() => {
      els.copyPlanButton.textContent = "Copy Plan";
      els.copyPlanButton.classList.remove("copy-success");
    }, 1400);
  });
}

function favoriteCity() {
  if (!favoriteCities.includes(selectedCity.name)) favoriteCities.push(selectedCity.name);
  localStorage.setItem("oaFavoriteCities", JSON.stringify(favoriteCities));
  renderCity(selectedCity);
}

function copyNetworkingMessage(name, button) {
  const company = companies.find(item => item.name === name);
  copyText(company.networkingMessage).then(() => {
    button.textContent = "Copied";
    setTimeout(() => button.textContent = "Copy Pitch", 1200);
  });
}

function resetFilters() {
  [els.tierFilter, els.regionFilter, els.industryFilter, els.roleFilter, els.difficultyFilter, els.salaryFilter, els.skillFilter].forEach(select => {
    select.selectedIndex = 0;
    localStorage.removeItem(`oaFilter:${select.id}`);
  });
  [els.studentFilter, els.remoteFilter].forEach(input => {
    input.checked = false;
    localStorage.removeItem(`oaFilter:${input.id}`);
  });
  renderCompanies();
}

function initCharts() {
  if (typeof Chart === "undefined") {
    document.querySelectorAll(".chart-wrap").forEach(chart => {
      chart.innerHTML = '<p class="empty-state">Charts could not load. Check your connection and refresh the page.</p>';
    });
    return;
  }
  charts.skill = new Chart(document.getElementById("skillDemandChart"), chartConfig("bar", skillDemandData()));
  charts.industry = new Chart(document.getElementById("industryChart"), chartConfig("doughnut", countBy(companies, "industry")));
  charts.tier = new Chart(document.getElementById("tierChart"), chartConfig("bar", countBy(companies, "tier")));
  charts.radar = new Chart(document.getElementById("fitRadarChart"), radarConfig());
}

function updateCharts() {
  if (!charts.skill) return;
  const filtered = getFilteredCompanies();
  updateDataset(charts.industry, countBy(filtered, "industry"));
  updateDataset(charts.tier, countBy(filtered, "tier"));
  updateRadar();
}

function updateRadar() {
  if (!charts.radar) return;
  const match = calculateMatch(selectedCompany);
  charts.radar.data.datasets[0].data = [
    match.percent,
    selectedCompany.studentFriendliness,
    selectedCompany.remoteFriendliness,
    difficultyScore(selectedCompany.hiringDifficulty),
    salaryScore(selectedCompany.salaryBand)
  ];
  charts.radar.data.datasets[0].label = selectedCompany.name;
  charts.radar.update();
}

function chartConfig(type, dataMap) {
  return {
    type,
    data: {
      labels: Object.keys(dataMap).slice(0, 10),
      datasets: [{
        label: "Count",
        data: Object.values(dataMap).slice(0, 10),
        backgroundColor: ["#2563eb", "#06b6d4", "#14b8a6", "#8b5cf6", "#10b981", "#f59e0b", "#60a5fa", "#2dd4bf", "#a78bfa", "#94a3b8"],
        borderColor: "rgba(15,23,42,0.08)",
        borderWidth: 1,
        borderRadius: type === "bar" ? 8 : 0
      }]
    },
    options: baseChartOptions(type)
  };
}

function radarConfig() {
  return {
    type: "radar",
    data: {
      labels: ["Skill Match", "Student Fit", "Remote", "Access", "Salary"],
      datasets: [{
        label: selectedCompany.name,
        data: [70, 80, 80, 70, 80],
        backgroundColor: "rgba(37, 99, 235, 0.14)",
        borderColor: "#2563eb",
        pointBackgroundColor: "#14b8a6"
      }]
    },
    options: baseChartOptions("radar")
  };
}

function baseChartOptions(type) {
  const color = "#334155";
  if (type === "radar") {
    return {
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: prefersReducedMotion() ? 0 : 850,
        easing: "easeOutQuart"
      },
      interaction: {
        intersect: false,
        mode: "nearest"
      },
      plugins: { legend: { labels: { color } } },
      scales: {
        r: {
          angleLines: { color: "rgba(15,23,42,0.1)" },
          grid: { color: "rgba(15,23,42,0.1)" },
          pointLabels: { color },
          ticks: { color, backdropColor: "transparent" },
          suggestedMin: 0,
          suggestedMax: 100
        }
      }
    };
  }
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: prefersReducedMotion() ? 0 : 850,
      easing: "easeOutQuart"
    },
    interaction: {
      intersect: false,
      mode: "nearest"
    },
    plugins: { legend: { labels: { color } } },
    scales: type === "doughnut" ? {} : {
      x: { ticks: { color }, grid: { color: "rgba(15,23,42,0.06)" } },
      y: { ticks: { color }, grid: { color: "rgba(15,23,42,0.06)" }, beginAtZero: true }
    }
  };
}

function updateDataset(chart, dataMap) {
  chart.data.labels = Object.keys(dataMap).slice(0, 10);
  chart.data.datasets[0].data = Object.values(dataMap).slice(0, 10);
  chart.update();
}

function skillDemandData() {
  const counts = {};
  companies.forEach(company => company.requiredSkills.forEach(skill => counts[skill] = (counts[skill] || 0) + 1));
  return Object.fromEntries(Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 10));
}

function countBy(items, key) {
  const counts = {};
  items.forEach(item => counts[item[key]] = (counts[item[key]] || 0) + 1);
  return Object.fromEntries(Object.entries(counts).sort((a, b) => b[1] - a[1]));
}

function rolesByIndustry(industry) {
  const map = {
    AI: ["AI Developer", "Software Developer", "Data Visualization Developer"],
    "UX Design": ["UX Designer", "Product Designer", "UI Designer"],
    FinTech: ["Business Analyst", "Software Developer", "Product Manager Intern"],
    Gaming: ["UI Designer", "Software Developer", "Data Visualization Developer"],
    Cloud: ["Software Developer", "Data Visualization Developer", "Business Analyst"],
    "E-commerce": ["Front-End Developer", "Web Developer", "Product Designer"],
    "Creative Agencies": ["Digital Designer", "Web Developer", "Marketing Technology Specialist"]
  };
  return map[industry] || ["Software Developer", "Product Designer", "Business Analyst"];
}

function skillsByIndustry(industry) {
  const map = {
    AI: ["Python", "AI APIs", "Prompt Engineering", "Data Analysis", "GitHub"],
    Software: ["JavaScript", "React", "APIs", "GitHub", "Testing"],
    "UX Design": ["Figma", "UX Research", "Prototyping", "Accessibility", "Communication"],
    FinTech: ["SQL", "Dashboards", "APIs", "Data Analysis", "Communication"],
    Gaming: ["JavaScript", "UI Design", "Analytics", "Creative Coding", "Performance"],
    Cloud: ["Cloud", "APIs", "Dashboards", "JavaScript", "Security"],
    Cybersecurity: ["Security", "Python", "Networking", "Dashboards", "Documentation"],
    "E-commerce": ["HTML", "CSS", "JavaScript", "React", "Analytics"],
    Healthcare: ["UX Research", "Accessibility", "Data Analysis", "Dashboards", "Communication"],
    Education: ["Learning Design", "JavaScript", "Accessibility", "UX Research", "Communication"],
    Government: ["Accessibility", "Service Design", "JavaScript", "Documentation", "Security"],
    Media: ["Content Systems", "Analytics", "React", "UX", "Communication"],
    "Retail Tech": ["Analytics", "Dashboards", "JavaScript", "SQL", "UX"],
    Consulting: ["Business Analysis", "Dashboards", "Communication", "SQL", "Presentation"],
    "Design Tools": ["Figma", "Design Systems", "React", "Collaboration", "Accessibility"],
    SaaS: ["React", "Product Analytics", "APIs", "UX", "GitHub"],
    Telecommunications: ["Networking", "Dashboards", "Python", "Security", "Business Analysis"],
    "Creative Agencies": ["HTML", "CSS", "JavaScript", "Figma", "SEO"],
    Nonprofit: ["Data Analysis", "Accessibility", "Web Design", "Communication", "Dashboards"]
  };
  return map[industry] || ["JavaScript", "Communication", "GitHub", "Dashboards", "UX"];
}

function projectFor(name, industry) {
  const known = {
    Google: "AI Search Experience Prototype",
    Shopify: "E-commerce Analytics Dashboard",
    Figma: "Collaborative UX Case Study Platform",
    RBC: "FinTech Budget Intelligence App",
    Tesla: "EV Charging Station Map",
    OpenAI: "AI Prompt Workflow Studio",
    Adobe: "Creative Asset Management Dashboard",
    Ubisoft: "Game Performance Dashboard",
    Deloitte: "Digital Transformation Case Study App"
  };
  if (known[name]) return known[name];
  if (industry === "Creative Agencies") return "Small Business Website + Booking System";
  return `${industry} student intelligence dashboard`;
}

function salaryFor(band, region) {
  const table = {
    "North America": { Entry: "$55k-$85k", Mid: "$80k-$125k", Premium: "$110k-$170k", Elite: "$140k-$230k" },
    Europe: { Entry: "€38k-€58k", Mid: "€55k-€90k", Premium: "€85k-€130k", Elite: "€110k-€180k" },
    Asia: { Entry: "$28k-$55k", Mid: "$50k-$95k", Premium: "$85k-$145k", Elite: "$120k-$190k" },
    "Middle East": { Entry: "$40k-$70k", Mid: "$65k-$115k", Premium: "$105k-$170k", Elite: "$140k-$220k" },
    Africa: { Entry: "$18k-$38k", Mid: "$35k-$70k", Premium: "$65k-$110k", Elite: "$95k-$150k" },
    "Latin America": { Entry: "$20k-$42k", Mid: "$40k-$82k", Premium: "$75k-$125k", Elite: "$105k-$165k" },
    Oceania: { Entry: "A$65k-A$90k", Mid: "A$85k-A$135k", Premium: "A$125k-A$180k", Elite: "A$160k-A$240k" }
  };
  return table[region]?.[band] || "$50k-$110k";
}

function tierFromDifficulty(difficulty) {
  return difficulty === "Very High" ? tiers[0] : difficulty === "High" ? tiers[2] : difficulty === "Medium" ? tiers[3] : tiers[4];
}

function difficultyScore(difficulty) {
  return { Accessible: 92, Medium: 78, High: 62, "Very High": 45 }[difficulty] || 70;
}

function salaryScore(band) {
  return { Entry: 55, Mid: 72, Premium: 88, Elite: 98 }[band] || 72;
}

function skillCategoryMatch(company, category) {
  const joined = company.requiredSkills.join(" ").toLowerCase();
  const map = {
    "Front-End": ["html", "css", "javascript", "react"],
    Design: ["figma", "ux", "design", "prototype"],
    AI: ["ai", "python", "machine", "prompt"],
    Data: ["sql", "data", "dashboard", "analytics"],
    Cloud: ["cloud", "security", "apis"],
    Business: ["business", "communication", "presentation"],
    "Marketing Tech": ["seo", "analytics", "content", "marketing"]
  };
  return map[category].some(token => joined.includes(token));
}

function getUserSkills() {
  return els.skillsInput.value.toLowerCase().split(/,|\n/).map(skill => skill.trim()).filter(Boolean);
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
  return Promise.resolve();
}

function companyCard(company) {
  const match = calculateMatch(company);
  const proof = proofOfWorkScore(company, match);
  return `
    <article class="company-card">
      <div>
        <h3>${company.name}</h3>
        <small>${company.headquarters} / ${company.region}</small>
      </div>
      <div class="card-badges">
        <span class="tier-badge">${company.tier.replace("Tier ", "T")}</span>
        <span class="industry-badge">${company.industry}</span>
      </div>
      <p>${company.summary}</p>
      <small><strong>Match:</strong> ${match.percent}% / <strong>Student fit:</strong> ${company.studentFitScore}/100 / <strong>Proof:</strong> ${proof.score}/100</small>
      <small><strong>Best role:</strong> ${company.bestRoles[0]} / <strong>Location:</strong> ${company.headquarters}</small>
      <div class="tag-row">${company.requiredSkills.slice(0, 3).map(skill => `<span class="tag">${skill}</span>`).join("")}</div>
      <p><strong>Project:</strong> ${company.portfolioProject}</p>
      <div class="company-actions">
        <button class="primary-button" data-view="${company.name}">Open Signal Report</button>
        <button class="secondary-button" data-save="${company.name}">${savedCompanies.includes(company.name) ? "Saved" : "Save to Passport"}</button>
        <button class="ghost-button" data-map-company="${company.name}">View on Map</button>
        <button class="ghost-button" data-copy="${company.name}">Copy Pitch</button>
        <button class="ghost-button" data-card-compare="${company.name}">Add to Compare</button>
      </div>
    </article>
  `;
}

function renderReports() {
  els.reportsGrid.innerHTML = featuredReports.map(report => {
    const company = companies.find(item => item.name === report.company) || companies.find(item => item.portfolioProject === report.title) || companies[0];
    return `
      <button class="report-card" data-project="${company.name}" data-project-title="${encodeForData(report.title)}" type="button">
        <span class="industry-badge">${company.industry}</span>
        <h3>${report.company} - ${report.title}</h3>
        <p>${company.whyItMatters}</p>
        <small>${company.bestRoles[0]} / ${company.requiredSkills.slice(0, 3).join(", ")}</small>
      </button>
    `;
  }).join("");

  document.querySelectorAll("[data-project]").forEach(button => {
    button.addEventListener("click", () => {
      const company = companies.find(item => item.name === button.dataset.project);
      flyToCompany(company);
      openProjectModal(company, decodeForData(button.dataset.projectTitle || ""));
    });
  });
}

function renderSavedCompanies() {
  const saved = savedCompanies.map(name => companies.find(company => company.name === name)).filter(Boolean);
  els.savedCompaniesGrid.innerHTML = saved.length ? saved.map(company => `
    <article class="saved-card">
      <div>
        <h3>${company.name}</h3>
        <small>${company.headquarters} / ${company.region}</small>
      </div>
      <p>${company.portfolioProject}</p>
      <div class="company-actions">
        <button class="primary-button" data-view="${company.name}">Open Signal Report</button>
        <button class="ghost-button" data-copy="${company.name}">Copy Pitch</button>
        <button class="ghost-button" data-remove-company="${company.name}">Remove</button>
      </div>
    </article>
  `).join("") : '<p class="empty-state">Save companies from the signal library to build a focused target list.</p>';

  addCompanyCardEvents();
}

function openIntelligenceModal(item, type = "company") {
  if (type === "city") return renderCityModal(item);
  if (type === "project") return renderProjectModal(item);
  return renderCompanyModal(item);
}

function openCompanyModal(company) {
  openIntelligenceModal(company, "company");
}

function openCityModal(city) {
  openIntelligenceModal(city, "city");
}

function openProjectModal(company, projectTitle = "") {
  openIntelligenceModal({ company, projectTitle }, "project");
}

function renderCompanyModal(company) {
  if (!company) return;
  selectedCompany = company;
  selectedRole = company.bestRoles[0] || selectedRole;
  const match = calculateMatch(company);
  const difficultyLane = getDifficultyLane(company, match.percent);
  const strategy = generateCompanyStrategy(company, match);
  const plan = generateCompanyActionPlan(company, selectedCity, selectedRole, match);
  const project = getProjectBlueprint(company);
  const proof = proofOfWorkScore(company, match);
  const metrics = [
    ["Student Fit", company.studentFitScore, "How approachable this company is for early-career talent."],
    ["Skill Match", match.percent, "Your entered skills compared with required skills."],
    ["Hiring Difficulty", difficultyScore(company.hiringDifficulty), company.hiringDifficulty],
    ["Remote Friendliness", company.remoteFriendliness, "Flexibility signal for student candidates."],
    ["Salary Strength", salaryScore(company.salaryBand), company.salaryRange],
    ["Portfolio Readiness", portfolioReadiness(company, match), "How clearly a project can prove fit."]
  ];

  openModal(`
    <div class="modal-body">
      ${reportHeader({
        eyebrow: "Company Signal Report",
        title: company.name,
        summary: `${company.name} is a ${company.tier.toLowerCase()} in ${company.industry} with strong opportunities for students targeting ${company.bestRoles.slice(0, 3).join(", ")} roles. The best student strategy is to build proof-of-work projects that show technical depth, product thinking, and measurable impact.`,
        badges: [company.tier, company.industry, company.region, company.headquarters],
        scores: [["Signal", company.opportunitySignal], ["Student Fit", company.studentFitScore]]
      })}
      ${metricTiles(metrics)}
      <div class="modal-layout">
        <div class="modal-grid">
          <section class="modal-section"><h3>Why This Company Matters</h3><p>${company.whyItMatters}</p></section>
          <section class="modal-section"><h3>Best Student Roles</h3><div class="tag-row">${company.bestRoles.map(role => `<span class="tag">${role}</span>`).join("")}</div></section>
          <section class="modal-section"><h3>Required Skills</h3><div class="tag-row">${company.requiredSkills.map(skill => `<span class="tag">${skill}</span>`).join("")}</div></section>
          <section class="modal-section"><h3>Nice-to-Have Skills</h3><div class="tag-row">${company.niceToHaveSkills.map(skill => `<span class="tag">${skill}</span>`).join("")}</div></section>
          <section class="modal-section"><h3>Hiring Difficulty Reality</h3><p>${difficultyLane}. ${company.difficultyExplanation}</p></section>
          <section class="modal-section"><h3>Student Entry Strategy</h3><p>${strategy}</p></section>
          <section class="modal-section"><h3>Resume Keyword Advice</h3><div class="tag-row">${company.resumeKeywords.map(word => `<span class="tag">${word}</span>`).join("")}</div></section>
          <section class="modal-section"><h3>Networking Message</h3><div class="message-box">${company.networkingMessage}</div></section>
        </div>
        <aside class="modal-side">
          ${modalMapCard(selectedCity)}
          <section class="modal-section">
            <h3>Proof-of-Work Score</h3>
            <div class="modal-score compact-score">
              <span>${proof.label}</span>
              <strong>${proof.score}/100</strong>
            </div>
            <p>${proof.next}</p>
          </section>
          ${projectCard(project)}
          <section class="modal-section"><h3>30-Day Action Plan</h3>${weekCards(plan.weeks)}</section>
          ${modalActions(company, plan.text, company.networkingMessage, company.resumeKeywords.join(", "), project.title)}
        </aside>
      </div>
    </div>
  `);
}

function renderCityModal(city) {
  const cityScore = Number(city.score) || 78;
  openModal(`
    <div class="modal-body">
      ${reportHeader({
        eyebrow: "City Signal Report",
        title: city.name,
        summary: `${city.name} is worth watching for students because it combines ${city.industries.join(", ")} demand with ${city.studentAccessibility.toLowerCase()} student accessibility and ${city.remoteFriendliness.toLowerCase()} remote friendliness.`,
        badges: [city.region, city.salary, `${city.remoteFriendliness} remote`, `${city.studentAccessibility} access`],
        scores: [["Opportunity", cityScore], ["Accessibility", city.accessibility]]
      })}
      ${metricTiles([
        ["Opportunity Score", cityScore, "Market signal across industries and student opportunity."],
        ["Student Access", labelScore(city.studentAccessibility), city.studentAccessibility],
        ["Remote Friendliness", labelScore(city.remoteFriendliness), city.remoteFriendliness],
        ["Salary Range", 82, city.salary],
        ["Industry Breadth", Math.min(95, city.industries.length * 25), city.industries.join(", ")],
        ["Portfolio Fit", 88, "Clear project paths for student proof-of-work."]
      ])}
      <div class="modal-layout">
        <div class="modal-grid">
          <section class="modal-section"><h3>Why This City Is Worth Watching</h3><p>Students should watch ${city.name} because its strongest industries create multiple entry points: ${city.industries.join(", ")}.</p></section>
          <section class="modal-section"><h3>Best First Move For Students</h3><p>Target ${city.roles[0]} roles while building projects that show dashboard design, API usage, product thinking, and clear communication.</p></section>
          <section class="modal-section"><h3>Top Industries</h3><div class="tag-row">${city.industries.map(item => `<span class="tag">${item}</span>`).join("")}</div></section>
          <section class="modal-section"><h3>Top Companies</h3><div class="tag-row">${city.companies.map(item => `<span class="tag">${item}</span>`).join("")}</div></section>
          <section class="modal-section"><h3>Best Roles</h3><div class="tag-row">${city.roles.map(item => `<span class="tag">${item}</span>`).join("")}</div></section>
          <section class="modal-section"><h3>City Career Strategy</h3><p>${city.strategy}</p></section>
        </div>
        <aside class="modal-side">
          ${modalMapCard(city)}
          ${projectCard({
            title: city.project,
            role: city.roles[0],
            skills: ["Dashboard design", "API usage", "Product thinking", "Data storytelling"],
            features: ["City opportunity map", "Company filter panel", "Role demand cards", "Salary comparison", "Student action checklist"],
            why: `Recruiters can quickly see that you understand ${city.name}'s market and can turn data into usable career intelligence.`,
            stack: "HTML, CSS, JavaScript, Leaflet, Chart.js"
          })}
          <section class="modal-section"><h3>Recommended Project</h3><p>${city.project}</p></section>
          <div class="modal-button-row">
            <button class="ghost-button" data-modal-copy="${encodeForData(city.project)}">Copy Portfolio Project Idea</button>
            <button class="secondary-button" data-modal-compare-city="${city.name}">Add City to Compare</button>
          </div>
          <p class="modal-feedback" id="modalFeedback"></p>
        </aside>
      </div>
    </div>
  `);
}

function renderProjectModal(payload) {
  const company = payload?.company || payload;
  if (!company) return;
  const project = getProjectBlueprint(company);
  if (payload?.projectTitle) project.title = payload.projectTitle;
  const plan = generateProjectBuildPlan(company, project);
  openModal(`
    <div class="modal-body">
      ${reportHeader({
        eyebrow: "Project Blueprint",
        title: project.title,
        summary: `A focused project blueprint for students targeting ${company.name}, ${company.industry}, and ${company.bestRoles[0]} roles. This is designed to be clear on GitHub, understandable on Handshake, and useful in recruiter conversations.`,
        badges: [company.name, company.industry, company.bestRoles[0], "Showcase project"],
        scores: [["Difficulty", project.difficulty], ["Recruiter Clarity", 92]]
      })}
      <div class="modal-layout">
        <div class="modal-grid">
          <section class="modal-section"><h3>Skills Proven</h3><div class="tag-row">${project.skills.map(skill => `<span class="tag">${skill}</span>`).join("")}</div></section>
          <section class="modal-section"><h3>Why Recruiters Would Care</h3><p>${project.why}</p></section>
          <section class="modal-section"><h3>Suggested Tech Stack</h3><p>${project.stack}</p></section>
          <section class="modal-section"><h3>How to Present It on GitHub</h3><p>Use a polished README with problem, users, screenshots, core features, architecture notes, and a short demo GIF or deployed link.</p></section>
          <section class="modal-section"><h3>How to Describe It on Handshake</h3><p>Frame it as a practical ${company.industry} project built to prove ${company.bestRoles[0]} readiness for ${company.name}-style teams.</p></section>
        </div>
        <aside class="modal-side">
          ${projectCard(project)}
          <section class="modal-section"><h3>7-Day Build Plan</h3>${weekCards(plan)}</section>
          <div class="modal-button-row">
            <button class="ghost-button" data-modal-copy="${encodeForData(`${project.title}: ${project.features.join(", ")}`)}">Copy Portfolio Project Idea</button>
            <button class="secondary-button" data-modal-save="${company.name}">Save Company</button>
          </div>
          <p class="modal-feedback" id="modalFeedback"></p>
        </aside>
      </div>
    </div>
  `);
}

function openModal(html) {
  state.isModalOpen = true;
  els.modalContent.innerHTML = html;
  els.detailModal.classList.add("is-open");
  els.detailModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  bindModalActions();
  initModalMap();
  els.modalClose.focus();
}

function closeModal() {
  state.isModalOpen = false;
  els.detailModal.classList.remove("is-open");
  els.detailModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (modalMap) {
    modalMap.remove();
    modalMap = null;
  }
}

function buildPlanText(company, city, role, match) {
  return `Week 1: tune resume keywords for ${role}. Week 2: build ${company.portfolioProject}. Week 3: apply to ${company.name} and similar ${company.industry} teams in ${city.name}. Week 4: send targeted messages and follow up. Current fit: ${match.percent}%.`;
}

function modalMapCard(city) {
  const fallbackCity = cityData.find(item => item.name === "Toronto") || cityData[0];
  const safeCity = city && Array.isArray(city.coords) ? city : selectedCity && Array.isArray(selectedCity.coords) ? selectedCity : fallbackCity;
  const coords = Array.isArray(safeCity.coords) ? safeCity.coords : [43.6532, -79.3832];
  return `
    <section class="modal-section">
      <h3>Interactive Location / Market Map</h3>
      <div id="modalMiniMap" class="modal-map" data-lat="${coords[0]}" data-lng="${coords[1]}" data-name="${safeCity.name || "Toronto"}"></div>
    </section>
  `;
}

function initModalMap() {
  const mapElement = document.getElementById("modalMiniMap");
  if (!mapElement || typeof L === "undefined") return;
  if (modalMap) modalMap.remove();

  const lat = Number(mapElement.dataset.lat);
  const lng = Number(mapElement.dataset.lng);
  modalMap = L.map(mapElement, {
    zoomControl: false,
    attributionControl: false,
    dragging: true,
    scrollWheelZoom: false
  }).setView([lat, lng], 4);

  L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
    maxZoom: 18
  }).addTo(modalMap);
  L.marker([lat, lng]).addTo(modalMap).bindPopup(mapElement.dataset.name);

  setTimeout(() => {
    if (modalMap) modalMap.invalidateSize();
  }, 120);
}

function reportHeader({ eyebrow, title, summary, badges, scores }) {
  return `
    <header class="modal-report-hero">
      <div class="modal-report-title">
        <p class="eyebrow">${eyebrow}</p>
        <h2 id="modalTitle">${title}</h2>
        <div class="modal-meta">${badges.map(badge => `<span class="tag">${badge}</span>`).join("")}</div>
        <p class="modal-summary">${summary}</p>
      </div>
      <div class="modal-score-stack">
        ${scores.map(score => `
          <div class="modal-score">
            <span>${score[0]}</span>
            <strong>${score[1]}</strong>
          </div>
        `).join("")}
      </div>
    </header>
  `;
}

function metricTiles(metrics) {
  return `
    <section class="modal-metrics">
      ${metrics.map(metric => {
        const value = Number(metric[1]);
        const width = Number.isFinite(value) ? Math.max(8, Math.min(100, value)) : 78;
        return `
          <article class="metric-tile">
            <span>${metric[0]}</span>
            <strong>${metric[1]}</strong>
            <small>${metric[2]}</small>
            <div class="metric-bar"><i style="width:${width}%"></i></div>
          </article>
        `;
      }).join("")}
    </section>
  `;
}

function projectCard(project) {
  return `
    <section class="project-hero-card">
      <p class="eyebrow">Build This To Stand Out</p>
      <h3>${project.title}</h3>
      <p><strong>Target role:</strong> ${project.role}</p>
      <p><strong>Skills proven:</strong> ${project.skills.join(", ")}</p>
      <ul class="feature-list">
        ${project.features.map(feature => `<li>${feature}</li>`).join("")}
      </ul>
      <p><strong>Why recruiters care:</strong> ${project.why}</p>
      <p><strong>Suggested stack:</strong> ${project.stack}</p>
    </section>
  `;
}

function weekCards(weeks) {
  return `<div class="week-report-grid">${weeks.map(week => `
    <article class="week-card">
      <span>${week.title || week[0]}</span>
      <h3>${week.focus || week[1]}</h3>
      <p>${week.action || week[2]}</p>
    </article>
  `).join("")}</div>`;
}

function modalActions(company, planText, message, keywords, projectIdea) {
  return `
    <section class="modal-section">
      <h3>Actions</h3>
      <div class="modal-button-row">
        <button class="secondary-button" data-modal-save="${company.name}">${savedCompanies.includes(company.name) ? "Saved" : "Save Company"}</button>
        <button class="ghost-button" data-modal-compare-company="${company.name}">Add to Compare</button>
        <button class="ghost-button" data-modal-copy="${encodeForData(message)}">Copy Networking Message</button>
        <button class="ghost-button" data-modal-copy="${encodeForData(planText)}">Copy 30-Day Plan</button>
        <button class="ghost-button" data-modal-copy="${encodeForData(keywords)}">Copy Resume Keywords</button>
        <button class="ghost-button" data-modal-copy="${encodeForData(projectIdea)}">Copy Portfolio Project Idea</button>
      </div>
      <p class="modal-feedback" id="modalFeedback"></p>
    </section>
  `;
}

function bindModalActions() {
  els.modalContent.querySelectorAll("[data-modal-copy]").forEach(button => {
    button.addEventListener("click", () => {
      copyText(decodeForData(button.dataset.modalCopy)).then(() => {
        button.classList.add("copy-success");
        setTimeout(() => button.classList.remove("copy-success"), 700);
        showModalFeedback("Copied");
      });
    });
  });
  els.modalContent.querySelectorAll("[data-modal-save]").forEach(button => {
    button.addEventListener("click", () => {
      saveCompany(button.dataset.modalSave, button);
      button.textContent = "Saved";
      showModalFeedback("Saved");
    });
  });
  els.modalContent.querySelectorAll("[data-modal-compare-company]").forEach(button => {
    button.addEventListener("click", () => {
      addItemToComparison("company", button.dataset.modalCompareCompany);
      showModalFeedback("Added to compare");
    });
  });
  els.modalContent.querySelectorAll("[data-modal-compare-city]").forEach(button => {
    button.addEventListener("click", () => {
      addItemToComparison("city", button.dataset.modalCompareCity);
      showModalFeedback("Added to compare");
    });
  });
}

function showModalFeedback(text) {
  const feedback = document.getElementById("modalFeedback");
  if (feedback) {
    feedback.textContent = text;
    setTimeout(() => feedback.textContent = "", 1400);
  }
}

function encodeForData(text) {
  return encodeURIComponent(String(text));
}

function decodeForData(text) {
  try {
    return decodeURIComponent(text);
  } catch (error) {
    return text;
  }
}

function addItemToComparison(type, name) {
  const id = `${type}:${name}`;
  if (!comparisonItems.some(item => item.id === id)) {
    if (comparisonItems.length >= 3) comparisonItems.shift();
    comparisonItems.push({ id, type, name });
    renderComparison();
  }
}

function generateCompanyStrategy(company, match) {
  const gap = match.nextSkill;
  const role = company.bestRoles[0];
  return `Start with ${role}, build ${company.portfolioProject}, improve ${gap}, and use ${company.industry} language in your resume. Network with a short note that connects your project to ${company.name}'s product or business context.`;
}

function generateCompanyActionPlan(company, city, role, match) {
  const project = company.portfolioProject;
  const gap = match.nextSkill;
  const weeks = [
    { title: "Week 1", focus: "Resume and profile", action: `Rewrite your resume headline for ${role}. Add ${company.resumeKeywords.slice(0, 4).join(", ")} and improve ${gap}.` },
    { title: "Week 2", focus: "Portfolio build", action: `Build ${project} with a polished core workflow, responsive UI, and clear screenshots.` },
    { title: "Week 3", focus: "Publish and apply", action: `Publish GitHub, a portfolio page, and apply to ${company.name} plus similar ${company.industry} teams in ${city.name}.` },
    { title: "Week 4", focus: "Network and follow up", action: `Send targeted messages, track replies, improve the project, and prepare a 60-second project walkthrough.` }
  ];
  return { weeks, text: weeks.map(week => `${week.title}: ${week.action}`).join("\n") };
}

function generateProjectBuildPlan(company, project) {
  return [
    { title: "Day 1", focus: "Scope", action: `Define users, problem, and success metrics for ${project.title}.` },
    { title: "Day 2", focus: "Design", action: "Create layout, states, and information hierarchy before coding." },
    { title: "Day 3-4", focus: "Build", action: `Implement ${project.features.slice(0, 3).join(", ")}.` },
    { title: "Day 5-6", focus: "Polish", action: "Add responsive behavior, accessibility, sample data, and visual polish." },
    { title: "Day 7", focus: "Publish", action: "Write README, add screenshots, deploy, and prepare a Handshake description." }
  ];
}

function getProjectBlueprint(company) {
  const featuresByIndustry = {
    "E-commerce": ["Sales dashboard", "Customer segmentation", "Product performance cards", "Abandoned cart insight", "Responsive admin UI"],
    AI: ["Prompt workflow builder", "Model comparison view", "Evaluation checklist", "Usage analytics", "Human review queue"],
    FinTech: ["Budget intelligence view", "Risk category cards", "Transaction insights", "Savings recommendations", "Accessible charts"],
    "Design Tools": ["Collaborative case study board", "Design token library", "Feedback threads", "Prototype status tracking", "Team handoff checklist"],
    Cloud: ["Service health dashboard", "Cost alerts", "Usage trends", "Incident timeline", "Team ownership view"],
    Consulting: ["Transformation roadmap", "Stakeholder dashboard", "Impact metrics", "Before-after workflow", "Executive summary view"],
    Gaming: ["Performance dashboard", "Player behavior cards", "Session analytics", "Bug trend view", "Release readiness checklist"]
  };
  const features = featuresByIndustry[company.industry] || ["Market overview", "Role filter panel", "Skill gap cards", "Company comparison", "Action checklist"];
  return {
    title: company.portfolioProject,
    role: company.bestRoles[0],
    difficulty: company.hiringDifficulty === "Very High" ? 86 : company.hiringDifficulty === "High" ? 74 : 62,
    skills: [...new Set([...company.requiredSkills.slice(0, 4), ...company.niceToHaveSkills.slice(0, 2)])],
    features,
    why: `It translates ${company.industry} knowledge into a concrete interface, showing recruiters that you can connect user needs, data, and product execution.`,
    stack: "HTML, CSS, JavaScript, Chart.js, localStorage, responsive UI"
  };
}

function getDifficultyLane(company, matchPercent) {
  if (company.hiringDifficulty === "Very High") return `Dream Company: strong brand demand means you need polished proof-of-work and a clear story. Your current match is ${matchPercent}%`;
  if (company.hiringDifficulty === "High") return `Reach Company: realistic with a strong project, targeted resume keywords, and networking. Your current match is ${matchPercent}%`;
  if (company.hiringDifficulty === "Medium") return `Target Company: a focused student portfolio can create a credible path. Your current match is ${matchPercent}%`;
  return `Entry-Friendly Company: prioritize speed, practical proof, and direct outreach. Your current match is ${matchPercent}%`;
}

function portfolioReadiness(company, match) {
  return Math.min(96, Math.round((match.percent + company.studentFitScore + company.remoteFriendliness) / 3));
}

function labelScore(label) {
  const text = String(label).toLowerCase();
  if (text.includes("elite") || text.includes("excellent") || text.includes("very")) return 92;
  if (text.includes("high") || text.includes("strong")) return 84;
  if (text.includes("medium") || text.includes("moderate")) return 70;
  return 64;
}

function populatePathwayControls() {
  els.pathwayRole.innerHTML = roles.map(role => `<option>${role}</option>`).join("");
  els.pathwayTier.innerHTML = tiers.map(tier => `<option>${tier}</option>`).join("");
  if (els.pathwayRegion) els.pathwayRegion.innerHTML = regions.map(region => `<option>${region}</option>`).join("");
}

function populateConstellationControls() {
  if (!els.constellationRole) return;
  els.constellationRole.innerHTML = roles.map(role => `<option>${role}</option>`).join("");
  els.constellationTier.innerHTML = tiers.map(tier => `<option>${tier}</option>`).join("");
  els.constellationRegion.innerHTML = regions.map(region => `<option>${region}</option>`).join("");
  if (els.constellationCompany) els.constellationCompany.innerHTML = companies.slice(0, 90).map(company => `<option>${company.name}</option>`).join("");
}

function getBestMatch() {
  return companies
    .map(company => ({ company, ...calculateMatch(company) }))
    .sort((a, b) => b.percent - a.percent)[0];
}

function renderOpportunityRadar() {
  const best = getBestMatch();
  const bestCity = cityData
    .map(city => ({ city, score: city.score + city.industries.filter(industry => industry === best.company.industry).length * 5 }))
    .sort((a, b) => b.score - a.score)[0].city;
  const gaps = best.gaps.length ? best.gaps : ["Portfolio storytelling"];
  const confidence = Math.min(98, Math.round((best.percent + best.company.studentFitScore + bestCity.score) / 3));

  els.opportunityRadar.innerHTML = `
    <div class="radar-metrics">
      <div class="radar-chip"><span>Best company</span><strong>${best.company.name}</strong></div>
      <div class="radar-chip"><span>Best city</span><strong>${bestCity.name}</strong></div>
      <div class="radar-chip"><span>Strongest industry</span><strong>${best.company.industry}</strong></div>
      <div class="radar-chip"><span>Weakest skill area</span><strong>${gaps[0]}</strong></div>
      <div class="radar-chip"><span>Next best skill</span><strong>${best.nextSkill}</strong></div>
      <div class="radar-chip"><span>Confidence</span><strong>${confidence}/100</strong></div>
    </div>
  `;
}

function renderCompanyPassport() {
  const saved = savedCompanies.map(name => companies.find(company => company.name === name)).filter(Boolean);
  const source = saved.length ? saved : [getBestMatch().company, selectedCompany].filter(Boolean);
  els.companyPassport.innerHTML = source.slice(0, 4).map(company => {
    const match = calculateMatch(company);
    const proof = proofOfWorkScore(company, match);
    return `
      <article class="passport-card">
        <span>${savedCompanies.includes(company.name) ? "Saved" : "Suggested"}</span>
        <strong>${company.name}</strong>
        <p>${company.region} / ${company.tier}</p>
        <p>Match ${match.percent}% / Proof-of-work ${proof.score}/100</p>
        <p><strong>Target role:</strong> ${company.bestRoles[0]}</p>
        <p><strong>Next skill:</strong> ${match.nextSkill}</p>
        <p><strong>Project:</strong> ${company.portfolioProject}</p>
        <p><strong>Readiness:</strong> ${proof.label}</p>
        <p><strong>Saved date:</strong> ${new Date().toLocaleDateString()}</p>
        <div class="company-actions">
          <button class="primary-button" data-view="${company.name}">Open Signal Report</button>
          <button class="ghost-button" data-copy="${company.name}">Copy Pitch</button>
          ${savedCompanies.includes(company.name) ? `<button class="ghost-button" data-remove-company="${company.name}">Remove</button>` : `<button class="secondary-button" data-save="${company.name}">Save</button>`}
        </div>
      </article>
    `;
  }).join("");
  addCompanyCardEvents();
}

function renderRecruiterPitch() {
  const best = getBestMatch().company;
  const skills = getUserSkills();
  const skillText = skills.length ? skills.slice(0, 5).join(", ") : "front-end development, UX design, data visualization, and product thinking";
  const match = calculateMatch(best);
  const missing = match.gaps.slice(0, 2).join(" and ") || "deeper project storytelling";
  const message = `Hi, I'm a student building practical career intelligence tools with ${skillText}. I recently built OpportunityAtlas AI to explore how students can match skills with companies like ${best.name}. I'd love to connect and learn what skills your team values most in early-career candidates.`;
  const headline = `Student ${best.bestRoles[0]} candidate building ${best.industry} projects with ${best.requiredSkills.slice(0, 3).join(", ")}`;

  els.pitchOutput.innerHTML = `
    <div class="pitch-block">
      <h3>What looks strong</h3>
      <p>Your ${skillText} foundation already maps to ${best.bestRoles[0]} work at ${best.name}, especially if you show a deployed product instead of only listing skills.</p>
      <h3>What looks weak</h3>
      <p>The profile still needs stronger evidence around ${missing}. Recruiters will believe the skill faster if they can inspect a live project and a concise case study.</p>
      <h3>Proof missing</h3>
      <p>Build ${best.portfolioProject} and frame it around users, metrics, screenshots, tradeoffs, and business value.</p>
      <h3>30-second intro</h3>
      <p>I am a student ${best.bestRoles[0]} candidate turning career research into usable AI-assisted tools. My work combines ${skillText} with product thinking, data visualization, and recruiter-ready storytelling.</p>
      <h3>1-line personal pitch</h3>
      <p>I'm an Interactive Media Design student building AI-assisted career tools with ${skillText}.</p>
      <button class="ghost-button" data-pitch-copy="${encodeForData(`I'm an Interactive Media Design student building AI-assisted career tools with ${skillText}.`)}">Copy Personal Pitch</button>
      <h3>Resume headline</h3>
      <p>${headline}</p>
      <button class="ghost-button" data-pitch-copy="${encodeForData(headline)}">Copy Resume Headline</button>
      <h3>Project explanation</h3>
      <ul>
        <li>Built OpportunityAtlas AI as a global company intelligence dashboard.</li>
        <li>Used maps, filters, matching logic, charts, and portfolio strategy outputs.</li>
        <li>Designed it to help students turn skills into realistic target companies.</li>
      </ul>
      <button class="ghost-button" data-pitch-copy="${encodeForData(`Built OpportunityAtlas AI as a global company intelligence dashboard.\nUsed maps, filters, matching logic, charts, and portfolio strategy outputs.\nDesigned it to help students turn skills into realistic target companies.`)}">Copy Project Bullets</button>
      <h3>Networking message</h3>
      <p>${message}</p>
      <button class="ghost-button" data-pitch-copy="${encodeForData(message)}">Copy Handshake Message</button>
      <h3>LinkedIn note</h3>
      <p>Hi, I'm building student-focused AI career tools and exploring ${best.industry} teams like ${best.name}. I'd love to connect and learn what early-career skills your team values most.</p>
      <button class="ghost-button" data-pitch-copy="${encodeForData(`Hi, I'm building student-focused AI career tools and exploring ${best.industry} teams like ${best.name}. I'd love to connect and learn what early-career skills your team values most.`)}">Copy LinkedIn Note</button>
      <h3>Interview answer</h3>
      <p>I built OpportunityAtlas AI to turn career research into a usable intelligence product. It combines global maps, company filters, skill matching, charts, and portfolio strategy so students can make better application decisions.</p>
      <button class="ghost-button" data-pitch-copy="${encodeForData(`I built OpportunityAtlas AI to turn career research into a usable intelligence product. It combines global maps, company filters, skill matching, charts, and portfolio strategy so students can make better application decisions.`)}">Copy Interview Answer</button>
    </div>
  `;
  els.pitchOutput.querySelectorAll("[data-pitch-copy]").forEach(button => {
    button.addEventListener("click", event => {
      copyText(decodeForData(event.currentTarget.dataset.pitchCopy)).then(() => event.currentTarget.textContent = "Copied");
    });
  });
}

function renderProofLab() {
  if (!els.proofLabOutput) return;
  const company = selectedCompany || getBestMatch().company;
  const match = calculateMatch(company);
  const project = getProjectBlueprint(company);
  const handshake = `${project.title} is a student-built proof-of-work project for ${company.bestRoles[0]} roles. It demonstrates ${project.skills.join(", ")} through a practical ${company.industry} workflow with responsive UI, clear data, and recruiter-friendly documentation.`;
  const demo = `In 60 seconds: explain the user problem, show the dashboard flow, highlight ${project.features.slice(0, 3).join(", ")}, then close with what you learned and what you would improve next.`;
  els.proofLabOutput.innerHTML = `
    <article class="proof-lab-card">
      <div>
        <p class="eyebrow">Selected signal</p>
        <h3>${project.title}</h3>
        <p><strong>Target company:</strong> ${company.name} / <strong>Role:</strong> ${company.bestRoles[0]}</p>
        <p><strong>Objective:</strong> Build a visible project that proves ${company.industry} thinking, ${match.nextSkill}, and product judgment.</p>
      </div>
      <div class="modal-grid">
        <section class="modal-section"><h3>Target users</h3><p>Students, early-career candidates, hiring teams, and operators who need a clearer ${company.industry} workflow.</p></section>
        <section class="modal-section"><h3>Required features</h3><ul>${project.features.map(feature => `<li>${feature}</li>`).join("")}</ul></section>
        <section class="modal-section"><h3>Skills proven</h3><div class="tag-row">${project.skills.map(skill => `<span class="tag">${skill}</span>`).join("")}</div></section>
        <section class="modal-section"><h3>Build estimate</h3><p>Difficulty: ${match.percent >= 75 ? "Intermediate" : "Focused beginner"} / Time: 7-10 days.</p></section>
      </div>
      <div class="pitch-block">
        <h3>GitHub README title</h3>
        <p>${project.title}: ${company.industry} Proof-of-Work Project for ${company.bestRoles[0]} Candidates</p>
        <button class="ghost-button" data-proof-copy="${encodeForData(`${project.title}: ${company.industry} Proof-of-Work Project for ${company.bestRoles[0]} Candidates`)}">Copy README Title</button>
        <h3>Handshake project description</h3>
        <p>${handshake}</p>
        <button class="ghost-button" data-proof-copy="${encodeForData(handshake)}">Copy Handshake Description</button>
        <h3>60-second demo script</h3>
        <p>${demo}</p>
        <button class="ghost-button" data-proof-copy="${encodeForData(demo)}">Copy Demo Script</button>
        <button class="secondary-button" data-proof-save="${company.name}">Save Project to Passport</button>
      </div>
    </article>
  `;
  els.proofLabOutput.querySelectorAll("[data-proof-copy]").forEach(button => {
    button.addEventListener("click", event => copyText(decodeForData(event.currentTarget.dataset.proofCopy)).then(() => event.currentTarget.textContent = "Copied"));
  });
  els.proofLabOutput.querySelector("[data-proof-save]")?.addEventListener("click", event => saveCompany(event.currentTarget.dataset.proofSave, event.currentTarget));
}

function proofOfWorkScore(company, match = calculateMatch(company)) {
  const roleAlignment = company.bestRoles.includes(selectedRole) ? 90 : 74;
  const difficulty = difficultyScore(company.hiringDifficulty);
  const score = Math.round(match.percent * 0.35 + company.studentFriendliness * 0.22 + roleAlignment * 0.18 + difficulty * 0.15 + portfolioReadiness(company, match) * 0.1);
  return {
    score,
    label: score >= 82 ? "Strong" : score >= 68 ? "Promising" : "Needs more proof",
    next: `Build ${company.portfolioProject} and emphasize ${match.nextSkill}.`
  };
}

function renderHeatIndex() {
  els.heatIndexGrid.innerHTML = regions.map(region => {
    const regionCities = cityData.filter(city => city.region === region);
    const regionCompanies = companies.filter(company => company.region === region);
    const score = Math.round((
      (regionCities.reduce((sum, city) => sum + city.score, 0) / Math.max(regionCities.length, 1)) +
      (regionCompanies.reduce((sum, company) => sum + company.studentFriendliness + company.remoteFriendliness, 0) / Math.max(regionCompanies.length * 2, 1))
    ) / 2);
    const industriesList = [...new Set(regionCompanies.map(company => company.industry))].slice(0, 3);
    return `
      <article class="heat-card">
        <span>${region}</span>
        <strong>${score}/100</strong>
        <p><strong>Industries:</strong> ${industriesList.join(", ") || "Emerging tech"}</p>
        <p><strong>Cities:</strong> ${regionCities.slice(0, 3).map(city => city.name).join(", ") || "Distributed"}</p>
        <p><strong>Student access:</strong> ${score >= 84 ? "High" : "Moderate"} / <strong>Remote:</strong> ${score >= 80 ? "Strong" : "Selective"}</p>
      </article>
    `;
  }).join("");
}

function buildPathway() {
  const role = els.pathwayRole.value || roles[0];
  const tier = els.pathwayTier.value || tiers[0];
  const level = els.pathwayLevel.value || "Beginner";
  const region = els.pathwayRegion?.value || selectedCity.region;
  const target = companies.find(company => company.tier === tier && company.region === region && company.bestRoles.includes(role))
    || companies.find(company => company.tier === tier && company.bestRoles.includes(role))
    || getBestMatch().company;
  const match = calculateMatch(target);
  const steps = [
    ["Stage 1: Skill Foundation", `Learn ${match.nextSkill} at a ${level.toLowerCase()} pace.`, "3-5 days", "Skill notes"],
    ["Stage 2: Signal Upgrade", `Create visible evidence using ${target.requiredSkills.slice(0, 3).join(", ")}.`, "2 days", "Skill proof"],
    ["Stage 3: Proof-of-Work Project", `Build ${target.portfolioProject}.`, "7-10 days", "Live project"],
    ["Stage 4: Portfolio Story", `Write a case study with problem, users, screenshots, and impact.`, "2 days", "Case study"],
    ["Stage 5: Target Company List", `Target ${target.name} and similar ${target.industry} companies in ${region}.`, "1 day", "Company list"],
    ["Stage 6: Recruiter Pitch", "Write a 30-second intro and two tailored outreach messages.", "1 day", "Pitch"],
    ["Stage 7: Application Sprint", `Apply with project links and keywords for ${role}.`, "5 days", "Applications"],
    ["Stage 8: Interview Readiness", `Practice explaining your project as a ${role} candidate.`, "3 days", "Interview story"]
  ];
  els.pathwayOutput.innerHTML = steps.map(step => `
    <article class="pathway-step"><span>${step[0]}</span><p>${step[1]}</p><p><strong>Time:</strong> ${step[2]} / <strong>Output:</strong> ${step[3]}</p></article>
  `).join("");
}

function renderConstellation() {
  if (!els.constellationOutput) return;
  const role = els.constellationRole.value || selectedRole;
  const tier = els.constellationTier.value || selectedCompany.tier;
  const region = els.constellationRegion.value || selectedCity.region;
  const dream = els.constellationCompany?.value;
  const target = companies.find(company => company.name === dream)
    || companies.find(company => company.tier === tier && company.region === region && company.bestRoles.includes(role))
    || companies.find(company => company.region === region && company.bestRoles.includes(role))
    || getBestMatch().company;
  const city = cityData.find(item => item.region === region && item.industries.includes(target.industry)) || selectedCity;
  const match = calculateMatch(target);
  const nodes = [
    ["Skill Origin", getUserSkills().slice(0, 3).join(", ") || "Starter skill graph", match.percent, "Anchor your story in visible skills."],
    ["Next Skill", match.nextSkill, 78, "Close the most obvious gap."],
    ["Best City", city.name, city.score, `Use ${city.region} market signals.`],
    ["Target Companies", target.name, target.studentFitScore, `Prioritize ${target.industry} teams.`],
    ["Portfolio Project", target.portfolioProject, proofOfWorkScore(target, match).score, "Build proof recruiters can inspect."],
    ["Recruiter Pitch", `Connect project to ${target.industry}`, 84, "Ask one smart question."],
    ["30-Day Plan", `Apply from ${city.name} signal path`, 88, "Turn the plan into weekly output."]
  ];
  els.constellationOutput.innerHTML = `
    <div class="constellation-path">
      ${nodes.map(node => `<button type="button" class="constellation-node" data-node-report="${encodeForData(`${node[0]}: ${node[1]}\nScore: ${node[2]}\nAction: ${node[3]}`)}"><span>${node[0]}</span><strong>${node[1]}</strong><p>Score ${node[2]} / ${node[3]}</p></button>`).join("")}
    </div>
  `;
  els.constellationOutput.querySelectorAll("[data-node-report]").forEach(button => {
    button.addEventListener("click", event => {
      const detail = decodeForData(event.currentTarget.dataset.nodeReport);
      openModal(`
        <div class="modal-body">
          ${reportHeader({
            eyebrow: "Career Constellation Report",
            title: event.currentTarget.querySelector("span")?.textContent || "Career Signal",
            summary: detail,
            badges: [role, region, target.name],
            scores: [["Signal", match.percent], ["City", city.score]]
          })}
          <section class="modal-section">
            <h3>Recommended action</h3>
            <p>${event.currentTarget.querySelector("p")?.textContent || "Use this signal as the next step in your career path."}</p>
            <button class="ghost-button" data-modal-copy="${encodeForData(detail)}">Copy Signal Detail</button>
          </section>
        </div>
      `);
    });
  });
}

function renderSnapshot() {
  const best = getBestMatch();
  const bestCity = [...cityData].sort((a, b) => b.score - a.score)[0];
  const skills = getUserSkills();
  const proof = proofOfWorkScore(best.company, best);
  const handshake = `OpportunityAtlas AI is a living AI career observatory that helps students turn skills into company targets, city signals, proof-of-work projects, recruiter pitches, and career pathways using sample market intelligence data.`;
  const linkedin = `I built OpportunityAtlas AI, a living career observatory that maps student skills to global companies, cities, project ideas, and recruiter-ready career strategy. It uses sample market intelligence data to demonstrate how AI-assisted career exploration could work.`;
  const caseStudy = `OpportunityAtlas AI began with a simple question: what if students could see career opportunity as signals instead of scrolling job listings? I designed and built an interactive atlas that connects skills, cities, companies, proof-of-work projects, and recruiter positioning.`;
  els.snapshotOutput.innerHTML = `
    <article class="snapshot-inner">
      <h3>Future Candidate Snapshot</h3>
      <p><strong>Brand:</strong> See where your future is hiding.</p>
      <p><strong>Best company match:</strong> ${best.company.name} (${best.percent}%)</p>
      <p><strong>Best city:</strong> ${bestCity.name}</p>
      <p><strong>Target role:</strong> ${best.company.bestRoles[0]}</p>
      <p><strong>Strongest skills:</strong> ${skills.slice(0, 5).join(", ") || best.matches.join(", ") || "Add skills to personalize"}</p>
      <p><strong>Biggest skill gap:</strong> ${best.nextSkill}</p>
      <p><strong>Recommended project:</strong> ${best.company.portfolioProject}</p>
      <p><strong>Proof-of-work score:</strong> ${proof.score}/100</p>
      <p><strong>Recruiter pitch:</strong> Student ${best.company.bestRoles[0]} candidate building ${best.company.industry} projects with ${best.company.requiredSkills.slice(0, 3).join(", ")}.</p>
      <p><strong>30-day plan:</strong> upgrade resume keywords, build the project, publish it, apply to target companies, and send networking messages.</p>
      <button class="ghost-button" data-snapshot-copy>Copy Snapshot</button>
      <button class="ghost-button" data-snapshot-handshake="${encodeForData(handshake)}">Copy Handshake Description</button>
      <button class="ghost-button" data-snapshot-linkedin="${encodeForData(linkedin)}">Copy LinkedIn Post</button>
      <button class="ghost-button" data-snapshot-case="${encodeForData(caseStudy)}">Copy Case Study Intro</button>
      <button class="secondary-button" data-snapshot-download>Download Snapshot</button>
    </article>
  `;
  els.snapshotOutput.querySelector("[data-snapshot-copy]").addEventListener("click", event => {
    copyText(els.snapshotOutput.innerText).then(() => {
      event.currentTarget.textContent = "Copied";
      event.currentTarget.classList.add("copy-success");
    });
  });
  els.snapshotOutput.querySelector("[data-snapshot-handshake]").addEventListener("click", event => {
    copyText(decodeForData(event.currentTarget.dataset.snapshotHandshake)).then(() => event.currentTarget.textContent = "Copied");
  });
  els.snapshotOutput.querySelector("[data-snapshot-linkedin]").addEventListener("click", event => {
    copyText(decodeForData(event.currentTarget.dataset.snapshotLinkedin)).then(() => event.currentTarget.textContent = "Copied");
  });
  els.snapshotOutput.querySelector("[data-snapshot-case]").addEventListener("click", event => {
    copyText(decodeForData(event.currentTarget.dataset.snapshotCase)).then(() => event.currentTarget.textContent = "Copied");
  });
  els.snapshotOutput.querySelector("[data-snapshot-download]").addEventListener("click", downloadSnapshot);
  els.snapshotOutput.classList.add("is-visible");
}

function downloadSnapshot() {
  const card = els.snapshotOutput.querySelector(".snapshot-inner");
  if (!card || typeof html2canvas === "undefined") {
    copyText(els.snapshotOutput.innerText);
    return;
  }
  html2canvas(card, { backgroundColor: "#07111f", scale: 2 }).then(canvas => {
    const link = document.createElement("a");
    link.download = "opportunityatlas-snapshot.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
}

function niceSkillsByIndustry(industry) {
  const map = {
    AI: ["Model evaluation", "Vector search", "Responsible AI"],
    Software: ["Testing", "Performance", "System design"],
    "UX Design": ["Journey mapping", "Design critique", "Usability testing"],
    FinTech: ["Risk thinking", "Data privacy", "Financial literacy"],
    Gaming: ["Game telemetry", "Motion UI", "Player research"],
    Cloud: ["Observability", "Cost analysis", "DevOps"],
    Cybersecurity: ["Threat modeling", "Incident response", "Compliance"],
    "E-commerce": ["Conversion analytics", "A/B testing", "Merchandising"],
    Healthcare: ["Consent flows", "Clinical workflows", "Accessibility"],
    Education: ["Learning analytics", "Instructional design", "Student success"],
    Government: ["Service design", "Plain language", "Procurement awareness"],
    Media: ["Content strategy", "Creator analytics", "Moderation"],
    "Retail Tech": ["Inventory systems", "Customer analytics", "POS workflows"],
    Consulting: ["Stakeholder mapping", "Presentation design", "Process modeling"],
    "Design Tools": ["Plugin concepts", "Collaboration UX", "Design tokens"],
    SaaS: ["Activation metrics", "Onboarding", "Customer success"],
    Telecommunications: ["Network basics", "Reliability", "Support workflows"],
    "Creative Agencies": ["Brand systems", "SEO", "Client communication"],
    Nonprofit: ["Impact measurement", "Grant reporting", "Community research"]
  };
  return map[industry] || ["Communication", "Documentation", "Portfolio storytelling"];
}

function analyzeFit() {
  localStorage.setItem("oaUserSkills", els.skillsInput.value);
  document.body.classList.add("is-scanning");
  els.matchResults.innerHTML = `
    <div class="scan-state">
      <strong id="scanLabel">Reading skill graph...</strong>
      <p>Mapping your skills across companies, cities, proof-of-work paths, and recruiter signals.</p>
      <div class="scan-bar"><i></i></div>
    </div>
  `;
  const scanLabels = ["Reading skill graph...", "Mapping company signals...", "Finding hidden fit...", "Detecting skill gaps...", "Building proof-of-work path...", "Generating recruiter pitch...", "Creating candidate snapshot..."];
  let scanIndex = 0;
  const scanTimer = setInterval(() => {
    const label = document.getElementById("scanLabel");
    if (!label) return clearInterval(scanTimer);
    scanIndex += 1;
    label.textContent = scanLabels[scanIndex % scanLabels.length];
  }, 170);
  setTimeout(completeAnalyzeFit, prefersReducedMotion() ? 40 : 1800);
}

function completeAnalyzeFit() {
  currentMatches = companies
    .map(company => ({ company, ...calculateMatch(company) }))
    .sort((a, b) => b.percent - a.percent || difficultyScore(b.company.hiringDifficulty) - difficultyScore(a.company.hiringDifficulty))
    .slice(0, 10);
  document.body.classList.remove("is-scanning");

  selectedCompany = currentMatches[0].company;
  selectedRole = selectedCompany.bestRoles[0];
  const strongestRegion = bestRegionFromMatches(currentMatches);
  const nextSkill = currentMatches[0].nextSkill;
  const gaps = [...new Set(currentMatches.flatMap(match => match.gaps))].slice(0, 5);

  els.matchResults.innerHTML = `
    <div class="match-list">
      <div class="match-item">
        <div>
          <strong>Best region: ${strongestRegion}</strong>
          <small>Next skill to learn: ${nextSkill} / Skill gaps: ${gaps.join(", ") || "Portfolio polish"}</small>
        </div>
        <strong><span class="score-count" data-score="${currentMatches[0].percent}">0</span>%</strong>
      </div>
      ${currentMatches.map(match => `
        <div class="match-item">
          <div>
            <strong>${match.company.name}</strong>
            <small>${match.company.industry} / ${match.company.region} / Gap: ${match.gaps.slice(0, 2).join(", ") || "Portfolio polish"}</small>
          </div>
          <strong><span class="score-count" data-score="${match.percent}">0</span>%</strong>
        </div>
      `).join("")}
    </div>
  `;
  animateScoreCounts(els.matchResults);
  renderCompanies();
  renderLadder();
  renderStrategy();
  updateRadar();
  renderOpportunityRadar();
  renderCompanyPassport();
  renderProofLab();
}

function bestRegionFromMatches(matches) {
  const counts = {};
  matches.forEach(match => counts[match.company.region] = (counts[match.company.region] || 0) + 1);
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "North America";
}

function cityComparison(city) {
  return `
    <article class="comparison-item">
      <h3>${city.name}</h3>
      <dl>
        <dt>Opportunity</dt><dd>${city.score}</dd>
        <dt>Student fit</dt><dd>${city.studentAccessibility}</dd>
        <dt>Salary</dt><dd>${city.salary}</dd>
        <dt>Remote</dt><dd>${city.remoteFriendliness}</dd>
      </dl>
      <p>${city.project}</p>
      <small>Best first step: Build a project for ${city.industries[0]} roles.</small>
    </article>
  `;
}

function companyComparison(company) {
  const match = calculateMatch(company);
  return `
    <article class="comparison-item">
      <h3>${company.name}</h3>
      <dl>
        <dt>Opportunity</dt><dd>${match.percent}%</dd>
        <dt>Difficulty</dt><dd>${company.hiringDifficulty}</dd>
        <dt>Student fit</dt><dd>${company.studentFitScore}</dd>
        <dt>Salary</dt><dd>${company.salaryRange}</dd>
        <dt>Remote</dt><dd>${company.remoteFriendliness}</dd>
      </dl>
      <p>${company.portfolioProject}</p>
      <small>Skills: ${company.requiredSkills.slice(0, 4).join(", ")}</small>
    </article>
  `;
}

function renderStrategy() {
  const match = calculateMatch(selectedCompany);
  const userSkills = getUserSkills();
  const currentFit = match.percent >= 80 ? "strong" : match.percent >= 62 ? "promising" : "early but workable";
  selectedRole = selectedCompany.bestRoles.includes(els.roleFilter.value) ? els.roleFilter.value : selectedCompany.bestRoles[0];

  els.strategyOutput.innerHTML = `
    <div class="strategy-cards">
      <article><h3>Best target role</h3><p>${selectedRole} at ${selectedCompany.name} in ${selectedCity.name}</p></article>
      <article><h3>Fit level</h3><p>${currentFit} fit / ${match.percent}% match from ${userSkills.length ? userSkills.join(", ") : "starter skills"}</p></article>
      <article><h3>Missing skills</h3><p>${match.gaps.slice(0, 4).join(", ") || "Interview storytelling and portfolio polish"}</p></article>
      <article><h3>Next best skill</h3><p>${match.nextSkill}</p></article>
      <article><h3>Portfolio project</h3><p>${selectedCompany.portfolioProject}</p></article>
      <article><h3>Resume keywords</h3><p>${selectedCompany.resumeKeywords.join(", ")}</p></article>
    </div>
    <p><strong>Planning note:</strong> Network with a concise product observation, show the project, and validate live role requirements before applying.</p>
  `;
}

function saveCompany(name, button) {
  if (!savedCompanies.includes(name)) savedCompanies.push(name);
  localStorage.setItem("oaSavedCompanies", JSON.stringify(savedCompanies));
  if (button) {
    button.classList.add("copy-success");
    button.closest(".company-card, .saved-card, .modal-section")?.classList.add("is-saved-pulse");
    setTimeout(() => button.classList.remove("copy-success"), 900);
  }
  renderCompanies();
  renderSavedCompanies();
  renderCompanyPassport();
}

function removeCompanyFromPassport(name) {
  savedCompanies = savedCompanies.filter(companyName => companyName !== name);
  localStorage.setItem("oaSavedCompanies", JSON.stringify(savedCompanies));
  renderCompanies();
  renderSavedCompanies();
  renderCompanyPassport();
}

function clearSaved() {
  savedCompanies = [];
  favoriteCities = [];
  localStorage.removeItem("oaSavedCompanies");
  localStorage.removeItem("oaFavoriteCities");
  renderCompanies();
  renderSavedCompanies();
  renderCompanyPassport();
  renderCity(selectedCity);
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function initMotion() {
  if (!prefersReducedMotion()) initSpotlight();
  initScrollReveal();
  revealCompanyCards();
}

function initSpotlight() {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  let raf = 0;
  document.body.style.setProperty("--spotlight-opacity", "1");
  window.addEventListener("pointermove", event => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      document.body.style.setProperty("--spotlight-x", `${event.clientX}px`);
      document.body.style.setProperty("--spotlight-y", `${event.clientY}px`);
      raf = 0;
    });
  }, { passive: true });
}

function initScrollReveal() {
  const items = document.querySelectorAll(".panel, .company-section, .reports-section, .charts-grid, .advanced-grid, .split-section, .strategy-grid, .product-grid");
  items.forEach(item => item.classList.add("reveal-item"));
  if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
    items.forEach(item => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  items.forEach(item => observer.observe(item));
}

function revealCompanyCards() {
  const cards = [...document.querySelectorAll(".company-card")];
  cards.forEach((card, index) => {
    card.classList.add("reveal-item");
    setTimeout(() => card.classList.add("is-visible"), prefersReducedMotion() ? 0 : Math.min(index * 28, 420));
  });
}

function animateScoreCounts(root = document) {
  if (prefersReducedMotion()) {
    root.querySelectorAll("[data-score]").forEach(item => item.textContent = item.dataset.score);
    return;
  }
  root.querySelectorAll("[data-score]").forEach(item => {
    const end = Number(item.dataset.score) || 0;
    const start = performance.now();
    const duration = 720;
    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      item.textContent = Math.round(end * eased);
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
}

const commandActions = [
  ["Run Signal Scan", "#matchEngine", () => els.analyzeButton.click()],
  ["Explore Living Atlas", "#globalMap"],
  ["Open Company Signal Library", "#companies"],
  ["Build Career Constellation", "#constellations", renderConstellation],
  ["Generate Recruiter Lens", "#proofLab", renderRecruiterPitch],
  ["Open Company Passport", "#companyPassport"],
  ["Generate Future Candidate Snapshot", "#snapshot", renderSnapshot],
  ["Open Proof-of-Work Lab", "#proofLab", renderProofLab],
  ["View Business Model", "#pricing"],
  ["Copy Handshake Submission", "#builtLikeProduct", () => copyText("OpportunityAtlas AI is a living AI career observatory that helps students discover companies, cities, skill gaps, proof-of-work projects, recruiter pitches, and career pathways using sample market intelligence data.")]
];

function initCommandPalette() {
  if (!els.commandPalette) return;
  renderCommandList("");
  els.commandSearch.addEventListener("input", () => renderCommandList(els.commandSearch.value));
  els.commandSearch.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      const first = els.commandList.querySelector("[data-command]");
      if (first) runCommand(first.dataset.command);
    }
  });
  els.commandPalette.addEventListener("click", event => {
    if (event.target === els.commandPalette) closeCommandPalette();
  });
}

function openCommandPalette() {
  if (!els.commandPalette) return;
  els.commandPalette.classList.add("is-open");
  els.commandPalette.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  els.commandSearch.value = "";
  renderCommandList("");
  setTimeout(() => els.commandSearch.focus(), 40);
}

function closeCommandPalette() {
  if (!els.commandPalette || !els.commandPalette.classList.contains("is-open")) return;
  els.commandPalette.classList.remove("is-open");
  els.commandPalette.setAttribute("aria-hidden", "true");
  if (!els.detailModal.classList.contains("is-open")) document.body.classList.remove("modal-open");
}

function renderCommandList(query) {
  if (!els.commandList) return;
  const normalized = query.trim().toLowerCase();
  const actions = commandActions.filter(action => action[0].toLowerCase().includes(normalized));
  els.commandList.innerHTML = actions.map((action, index) => `
    <button class="command-item ${index === 0 ? "is-active" : ""}" type="button" data-command="${action[0]}">
      <span>${action[0]}</span>
      <small>Enter</small>
    </button>
  `).join("") || '<p class="empty-state">No matching command.</p>';
  els.commandList.querySelectorAll("[data-command]").forEach(button => {
    button.addEventListener("click", () => runCommand(button.dataset.command));
  });
}

function runCommand(name) {
  const action = commandActions.find(item => item[0] === name);
  if (!action) return;
  closeCommandPalette();
  const target = document.querySelector(action[1]);
  if (target) target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  if (action[2]) setTimeout(action[2], prefersReducedMotion() ? 0 : 300);
}

function animateNumber(element, nextValue) {
  const start = Number(element.textContent) || 0;
  const duration = 420;
  const started = performance.now();
  function frame(now) {
    const progress = Math.min((now - started) / duration, 1);
    element.textContent = Math.round(start + (nextValue - start) * (1 - Math.pow(1 - progress, 3)));
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

init();
