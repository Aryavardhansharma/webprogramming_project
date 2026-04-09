// All data sourced from vit.ac.in

export const overview = {
  founded: "1984",
  type: "Private Deemed University",
  founder: "Dr. G. Viswanathan",
  location: "Vellore, Tamil Nadu – 632014",
  campus: "372 Acres",
  students: "35,000+",
  faculty: "4,500+",
  builtUpArea: "62 Lakh sq. ft.",
  eminence: "Institution of Eminence — Govt. of India",
  naac: "A++ | CGPA 3.66",
};

// Source: vit.ac.in/ranking-and-recognition (2025)
export const rankings = [
  { body: "NIRF Overall 2025",        rank: "#21",     category: "India Overall",    color: "#f0a500" },
  { body: "NIRF University 2025",     rank: "#14",     category: "University",       color: "#f0a500" },
  { body: "NIRF Engineering 2025",    rank: "#16",     category: "Engineering",      color: "#f0a500" },
  { body: "NIRF Research 2025",       rank: "#14",     category: "Research",         color: "#f0a500" },
  { body: "QS World 2026",            rank: "791–800", category: "Global",           color: "#4e9af1" },
  { body: "QS Engg & Technology",     rank: "#142",    category: "QS Subject",       color: "#4e9af1" },
  { body: "QS CS & Info Systems",     rank: "#110",    category: "QS Subject",       color: "#4e9af1" },
  { body: "QS Data Science & AI",     rank: "51–100",  category: "QS Subject",       color: "#4e9af1" },
  { body: "QS Sustainability 2025",   rank: "#396",    category: "Sustainability",   color: "#43e97b" },
  { body: "Shanghai ARWU 2024",       rank: "501–600", category: "Global",           color: "#a78bfa" },
];

export const accreditations = [
  { name: "NAAC",  grade: "A++",          desc: "CGPA 3.66 / 4.00 — 4 consecutive cycles" },
  { name: "ABET",  grade: "Accredited",   desc: "14 B.Tech programs — 2nd cycle" },
  { name: "NBA",   grade: "Accredited",   desc: "Multiple engineering programmes" },
  { name: "AACSB", grade: "Business",     desc: "VIT Business School (2021)" },
  { name: "ACBSP", grade: "Business",     desc: "VIT Business School (USA, 2017)" },
  { name: "UGC",   grade: "Graded Autonomy", desc: "Highest autonomy status granted 2018" },
];

export const stats = [
  { value: "71",      unit: "UG Programs",    label: "Undergraduate" },
  { value: "58",      unit: "PG Programs",    label: "Postgraduate" },
  { value: "15",      unit: "Integrated",     label: "Int. Programs" },
  { value: "14,044",  unit: "Offers",         label: "Total Placements" },
  { value: "868",     unit: "Companies",      label: "Recruited from VIT" },
  { value: "90+",     unit: "Faculty",        label: "Top 2% Scientists (Stanford)" },
];

// Exact B.Tech programs at Vellore Campus (source: vit.ac.in)
export const btechPrograms = [
  "Biotechnology",
  "Chemical Engineering",
  "Civil Engineering",
  "Civil Engineering (in Collaboration with L&T)",
  "Computer Science and Engineering",
  "CSE (Artificial Intelligence and Machine Learning)",
  "CSE (Artificial Intelligence and Data Engineering)",
  "CSE (Bioinformatics)",
  "CSE and Business Systems (in collaboration with TCS)",
  "CSE (Cyber Security)",
  "CSE (Data Science)",
  "Electrical and Electronics Engineering",
  "Electronics and Computer Engineering",
  "Electronics and Communication Engineering",
  "Electronics and Instrumentation Engineering",
  "Electronics Engineering (VLSI Design and Technology)",
  "Health Sciences and Technology",
  "Information Technology",
  "Mechanical Engineering",
];

export const schools = [
  {
    name: "School of Computer Science & Engineering",
    icon: "💻",
    programs: [
      "CSE", "CSE (AI & ML)", "CSE (AI and Data Engineering)",
      "CSE (Bioinformatics)", "CSE (Cyber Security)", "CSE (Data Science)",
      "CSE & Business Systems (TCS)", "Information Technology",
    ],
  },
  {
    name: "School of Electronics Engineering",
    icon: "⚡",
    programs: [
      "Electrical and Electronics Engineering",
      "Electronics and Computer Engineering",
      "Electronics and Communication Engineering",
      "Electronics and Instrumentation Engineering",
      "Electronics Engineering (VLSI Design and Technology)",
    ],
  },
  {
    name: "School of Mechanical Engineering",
    icon: "⚙️",
    programs: ["Mechanical Engineering"],
  },
  {
    name: "School of Civil & Chemical Engineering",
    icon: "🏗️",
    programs: [
      "Civil Engineering",
      "Civil Engineering (L&T Collaboration)",
      "Chemical Engineering",
    ],
  },
  {
    name: "School of Biosciences & Technology",
    icon: "🧬",
    programs: ["Biotechnology", "Health Sciences and Technology"],
  },
  {
    name: "VIT Business School",
    icon: "📊",
    programs: ["MBA", "BBA", "B.Com (Hons)", "MBA (Business Analytics)", "MBA (Finance)", "MBA (Marketing)"],
  },
];

export const pgPrograms = [
  { name: "M.Tech",  count: "20+ specializations" },
  { name: "MBA",     count: "Multiple tracks incl. Business Analytics" },
  { name: "MCA",     count: "2 tracks" },
  { name: "M.Sc",    count: "Multiple disciplines" },
  { name: "M.Des",   count: "Design & Innovation" },
  { name: "Ph.D.",   count: "All engineering, science & management disciplines" },
];

// Real photos directly from vit.ac.in
export const facilities = [
  {
    name: "Academic Campus",
    icon: "🏛️",
    image: "https://vit.ac.in/wp-content/uploads/2023/08/campus-Amenities-1.jpg",
    desc: "VIT Vellore sprawls across 372 acres with 62 lakh sq. ft. of built-up space. State-of-the-art academic blocks, auditoriums, and digital classrooms.",
    highlights: ["372 Acres", "62 Lakh sq. ft.", "Digital Classrooms", "Multiple Auditoriums"],
  },
  {
    name: "Central Library",
    icon: "📚",
    image: "https://vit.ac.in/wp-content/uploads/2023/08/campus-Amenities-5.jpg",
    desc: "Anna Centenary Library spans 7,770 sq. m. across 6 floors with 1 lakh+ books, e-journals, IEEE/ACM digital libraries, and 24/7 digital access.",
    highlights: ["1 Lakh+ Books", "IEEE/ACM Access", "6 Floors", "24/7 Digital"],
  },
  {
    name: "Student Hostels",
    icon: "🏠",
    image: "https://vit.ac.in/wp-content/uploads/2023/08/campus-Amenities-10.jpg",
    desc: "24 hostel blocks housing 21,936 students — 18 for boys, 6 for girls. High-speed Wi-Fi, gym, 44 laundry washes/year, AC rooms available.",
    highlights: ["24 Blocks", "21,936 Students", "Wi-Fi + Gym", "AC Rooms"],
  },
  {
    name: "Sports Complex",
    icon: "🏆",
    image: "https://vit.ac.in/wp-content/uploads/2023/08/campus-Amenities-20.jpg",
    desc: "20+ acres dedicated to sports. Cricket, football, basketball, swimming pool, indoor badminton, table tennis, and a full-scale gym.",
    highlights: ["20+ Acres", "Olympic Pool", "20+ Sports", "Indoor Arena"],
  },
  {
    name: "Research Labs",
    icon: "🔬",
    image: "https://vit.ac.in/wp-content/uploads/2023/08/campus-Amenities-30.jpg",
    desc: "300+ laboratories equipped for engineering, deep tech, AI/ML, biotech, and materials research. Funded by DST, DBT, ISRO, CSIR, and more.",
    highlights: ["300+ Labs", "ISRO Funded", "Deep Tech Focus", "AI/ML Centers"],
  },
  {
    name: "Food Courts",
    icon: "🍽️",
    image: "https://vit.ac.in/wp-content/uploads/2023/08/campus-Amenities-40.jpg",
    desc: "Multiple food courts and canteens serving veg and non-veg cuisine. Hygienic, affordable, and open from early morning to late night.",
    highlights: ["Multi-cuisine", "Affordable", "Hygienic", "Open Late"],
  },
];

// Actual placements data from vit.ac.in
export const placements = {
  totalOffers: "14,044",
  dreamOffers: "3,499",
  superDreamOffers: "3,003",
  regularOffers: "6,982",
  marqueeOffers: "560",
  internships: "4,051",
  companies: "868",
  highestCTC: "₹1 Crore",
  limcaRecord: "12th consecutive year",
  topRecruiters: [
    "TCS", "Infosys", "Wipro", "Cognizant", "Accenture",
    "Amazon", "Microsoft", "Oracle", "Deloitte", "IBM",
    "HCL", "Capgemini", "L&T", "Hexaware", "Mphasis",
    "Samsung", "Zoho", "Freshworks", "Bosch", "Siemens",
  ],
  achievements: [
    "14,044 overall placement offers in most recent batch",
    "868 companies recruited — Limca Book of Records (12th year)",
    "1820 students placed at Cognizant in a single year — Limca Book Record",
    "238 Wipro Dream offers in one batch — Limca Book Record",
    "Highest CTC: ₹1 Crore per annum",
  ],
};

// Accurate VITEEE data from viteee.vit.ac.in
export const viteee = {
  fullName: "VIT Engineering Entrance Examination",
  examDates: "28 April – 3 May 2026",
  applicationDeadline: "12 April 2026",
  resultDate: "2nd Week of May 2026",
  counsellingDate: "2nd Week of May 2026",
  applicationFee: "₹1,350",
  internationalFee: "USD 90 equivalent",
  duration: "2 Hours 30 Minutes",
  totalQuestions: 125,
  marking: "+4 correct / −1 wrong / 0 unanswered",
  streams: [
    {
      name: "MPCEA (Engineering/Tech)",
      sections: [
        { name: "Mathematics", questions: 40 },
        { name: "Physics", questions: 35 },
        { name: "Chemistry", questions: 35 },
        { name: "Aptitude", questions: 10 },
        { name: "English", questions: 5 },
      ],
    },
    {
      name: "BPCEA (Biology/Biotech)",
      sections: [
        { name: "Biology", questions: 40 },
        { name: "Physics", questions: 35 },
        { name: "Chemistry", questions: 35 },
        { name: "Aptitude", questions: 10 },
        { name: "English", questions: 5 },
      ],
    },
  ],
  eligibility: [
    "Date of birth on or after 1 July 2004",
    "Passed or appearing for Class 12 / equivalent in 2026",
    "Minimum 60% aggregate in Physics, Chemistry & Maths/Biology",
    "Minimum 50% individually in Mathematics or Biology",
    "Indian nationals, NRI, OCI, or PIO holders eligible",
  ],
  campuses: ["VIT Vellore", "VIT Chennai", "VIT AP (Amaravati)", "VIT Bhopal"],
};

// Real notable alumni from vit.ac.in
export const alumni = [
  {
    name: "Grishma Kalepu",
    role: "Computer Engineer — Flight Data Systems, NASA",
    degree: "B.Tech Electronics & Instrumentation (2018–2022)",
    achievement: "Works on Flight Data Systems at NASA, Florida — one of VIT's most celebrated recent alumni.",
    img: "https://i.pravatar.cc/150?img=47",
  },
  {
    name: "Abhishek Gupta",
    role: "CEO & Co-Founder, MOVEL AI — Singapore",
    degree: "B.Tech Electronics & Instrumentation (2006–2010)",
    achievement: "Founded MOVEL AI in Singapore, a cutting-edge robotics navigation startup.",
    img: "https://i.pravatar.cc/150?img=14",
  },
  {
    name: "Shruti Badhwar",
    role: "VP of Data Science, Embody VR — San Francisco",
    degree: "B.Tech Electrical & Electronics (2003–2007)",
    achievement: "Leading data science at an immersive VR company in Silicon Valley.",
    img: "https://i.pravatar.cc/150?img=45",
  },
  {
    name: "Anant Baijal",
    role: "Research Engineer, Samsung Electronics HQ — South Korea",
    degree: "B.Tech Electrical & Electronics (2008–2012)",
    achievement: "Conducts advanced hardware research at Samsung's global headquarters in Korea.",
    img: "https://i.pravatar.cc/150?img=11",
  },
];

// Real VIT photo gallery from vit.ac.in
export const galleryPhotos = [
  { src: "https://vit.ac.in/wp-content/uploads/2023/11/004A8006_0-copy-768x512.webp",     caption: "VIT Vellore Campus" },
  { src: "https://vit.ac.in/wp-content/uploads/2023/11/DSC5054_0-copy-768x444.webp",       caption: "Academic Life at VIT" },
  { src: "https://vit.ac.in/wp-content/uploads/2023/11/004A8352-copy-768x479.webp",         caption: "VIT Campus Grounds" },
  { src: "https://vit.ac.in/wp-content/uploads/2023/11/004A8833-copy-768x461.webp",         caption: "VIT Students" },
  { src: "https://vit.ac.in/wp-content/uploads/2023/11/004A9111_0-copy-768x455.webp",       caption: "Campus Architecture" },
  { src: "https://vit.ac.in/wp-content/uploads/2023/11/004A9297-copy-2-768x473.webp",       caption: "VIT Vellore" },
  { src: "https://vit.ac.in/wp-content/uploads/2023/11/004A9828_0-copy-768x464.webp",       caption: "VIT Campus View" },
  { src: "https://vit.ac.in/wp-content/uploads/2023/12/004A0311_1-copy-768x404.webp",       caption: "VIT Events" },
  { src: "https://vit.ac.in/wp-content/uploads/2023/12/004A3144-copy-768x451.webp",         caption: "Student Activities" },
  { src: "https://vit.ac.in/wp-content/uploads/2024/01/1st-copy-768x464.webp",              caption: "VIT Vellore 2024" },
  { src: "https://vit.ac.in/wp-content/uploads/2024/01/004A8129-copy-768x440.webp",         caption: "Campus Infrastructure" },
  { src: "https://vit.ac.in/wp-content/uploads/2024/10/6W9A5027-768x512.webp",              caption: "VIT Convocation" },
  { src: "https://vit.ac.in/wp-content/uploads/2024/11/6W9A6525-copy-768x444.webp",         caption: "VIT Campus Life" },
  { src: "https://vit.ac.in/wp-content/uploads/2024/12/1H2A7288-768x415.webp",              caption: "VIT Vellore 2024" },
  { src: "https://vit.ac.in/wp-content/uploads/2024/12/1H2A2088-768x512.webp",              caption: "VIT Academic Block" },
  { src: "https://vit.ac.in/wp-content/uploads/2026/02/2-768x457.webp",                     caption: "VIT Vellore 2026" },
];

export const videos = [
  {
    title: "VIT Vellore Campus Tour",
    desc: "Explore the sprawling 372-acre VIT Vellore campus",
    thumb: "https://vit.ac.in/wp-content/uploads/2023/11/004A8006_0-copy-768x512.webp",
    ytLink: "https://www.youtube.com/results?search_query=VIT+Vellore+campus+tour+official",
  },
  {
    title: "VITEEE 2026 Guide",
    desc: "Complete guide to VITEEE exam pattern and preparation strategy",
    thumb: "https://vit.ac.in/wp-content/uploads/2023/12/004A3144-copy-768x451.webp",
    ytLink: "https://www.youtube.com/results?search_query=VITEEE+2026+exam+pattern",
  },
  {
    title: "Placements & Campus Life",
    desc: "Student life, clubs, fests, and placement stories at VIT",
    thumb: "https://vit.ac.in/wp-content/uploads/2024/01/1st-copy-768x464.webp",
    ytLink: "https://www.youtube.com/results?search_query=VIT+Vellore+placements+campus+life",
  },
  {
    title: "Riviera & Gravitas Fests",
    desc: "South India's biggest cultural and technical student festivals",
    thumb: "https://vit.ac.in/wp-content/uploads/2024/10/6W9A5027-768x512.webp",
    ytLink: "https://www.youtube.com/results?search_query=VIT+Vellore+Riviera+Gravitas",
  },
];

export const research = [
  {
    icon: "🤖",
    area: "Artificial Intelligence",
    desc: "QS ranks VIT in global top 100 for Data Science & AI. Active research in healthcare AI, NLP, autonomous systems, and generative AI.",
  },
  {
    icon: "🧬",
    area: "Biotechnology & Health",
    desc: "Collaborative research with CMC Vellore — India's top hospital. AI-driven diagnostics, genomics, and Health Sciences & Technology B.Tech program.",
  },
  {
    icon: "🚀",
    area: "Space & Defence",
    desc: "Research partnerships with ISRO and DRDO. Consultancy services worth ₹2.2 million+ to Defence R&D Lab. Aerospace engineering research.",
  },
  {
    icon: "💡",
    area: "Deep Tech & Startups",
    desc: "Rs 100 million in 50 sponsored research projects. PhD research incubated into startups via Deep Tech Program with Chancellor's Fellowship.",
  },
];

// Key milestones (source: vit.ac.in/vit-milestones)
export const milestones = [
  { year: "1984", event: "Founded as Vellore Engineering College by Dr. G. Viswanathan" },
  { year: "1998", event: "NBA accreditation — first engineering college in Tamil Nadu" },
  { year: "1999", event: "First engineering college in India with ISO 9002 certification" },
  { year: "2001", event: "Granted Deemed University status; renamed Vellore Institute of Technology" },
  { year: "2003", event: "NAAC Cycle 1 accreditation; VITEEE entrance exam launched" },
  { year: "2009", event: "Fully Flexible Credit System (FFCS) introduced — first in India" },
  { year: "2013", event: "ABET accreditation for 14 B.Tech programs (2nd cycle)" },
  { year: "2019", event: "Granted Institution of Eminence status by Govt. of India; ARIIA Rank 1" },
  { year: "2021", event: "NAAC A++ re-accreditation with CGPA 3.66; AACSB for Business School" },
  { year: "2025", event: "NIRF #21 Overall, #14 University & Research; 90 faculty in global top 2% scientists" },
];
