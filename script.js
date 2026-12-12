'use strict';

const projects = [
  { category: 'web', tag: 'Web / Sustainability / Community', title: 'EcoParv Platform', image: 'https://github.com/user-attachments/assets/9949890d-1ac2-400c-9bd0-a2112650b99b', alt: 'EcoParv Platform', description: 'A sustainability-driven platform to renew, reuse, and donate essentials, connecting NGOs, volunteers, and donors with real-time dashboards.', features: ['Donation portal with Firebase Authentication', 'Volunteer & NGO connect via dynamic registration', 'Eco-friendly product suggestions from Google Sheets', 'Impact dashboard showing CO₂ saved & people helped'], tech: ['HTML', 'CSS', 'JavaScript', 'Firebase API', 'Google Sheets', 'Google Forms'], demo: 'https://eco-parv.vercel.app/', demoLabel: 'Live Demo', github: 'https://github.com/gayatridot/Eco-Parv' },
  {
    category: 'ai',
    tag: 'AI / Full-Stack / LegalTech',
    title: 'LexiGuard',
    image: 'https://github.com/user-attachments/assets/acfbea66-6794-43dc-b3d4-b4f53ba4e5e4',
    alt: 'LexiGuard AI Legal Document Analyzer',
    description: 'AI legal document analyzer that flags contract risks and simplifies complex clauses in real time.',
    features: [
      'Automated contract risk detection & flagging',
      'Real-time simplification of complex legal clauses',
      'Context-aware analysis powered by Gemini API & RAG'
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Gemini API', 'RAG'],
    demo: 'https://legal-ai-assistant-and-access.vercel.app/',
    demoLabel: 'Live Demo',
    github: 'https://github.com/gayatridot/Legal-AI-assistant-and-access'
  },
   {
    category: 'web',
    tag: 'Full-Stack / WebAssembly / Media',
    title: 'OptiHub3',
    image: 'https://github.com/user-attachments/assets/30533311-272d-4105-a168-24584123de8f',
    alt: 'OptiHub3 Browser Media Toolkit',
    description: 'Browser-based audio and video compression and merging toolkit running 100% client-side with zero server latency.',
    features: [
      '100% client-side audio & video compression',
      'Zero server latency using WebAssembly',
      'Seamless multi-file media merging in the browser'
    ],
    tech: ['HTML','CSS','Piper', 'FFmpeg.wasm', 'WebAssembly'],
    demo: 'https://opti-hub3.vercel.app/',
    demoLabel: 'Live Demo',
    github: 'https://github.com/gayatridot/OptiHub3'
  },
   { category: 'android', tag: 'Android / Kotlin / ML', title: 'Human Emotions Analyzer', image: 'assets/project-emotions.png', alt: 'Human Emotions Analyzer', description: 'An Android application that uses machine learning to detect emotional states from voice and text inputs.', features: ['Real-time voice sentiment analysis', 'Text-based emotion scoring', 'Kotlin-first clean architecture'], tech: ['Kotlin', 'NLP API', 'Android Studio'], demo: 'https://www.linkedin.com/posts/gayatri-ghogare-b86948330_emotionsense-real-time-emotion-scoring-activity-7436373978979475456-97zq?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFNu7JYBym-82SehqZkuATdw8gtkShMRLkY', demoLabel: 'View Demo', github: 'https://github.com/gayatridot/HumanEmotions' },
  { category: 'android', tag: 'Android / API', title: 'Recipe Genie', image: 'assets/recipeapp.jpeg', alt: 'Recipe Genie', description: 'Android app using TheMealDB API to suggest recipes based on ingredients the user has on hand.', features: ['Dynamic API data fetching', 'Ingredient-based filtering logic', 'Smooth transition animations'], tech: ['Kotlin', 'Retrofit', 'TheMealDB API'], demo: 'https://www.linkedin.com/posts/gayatri-ghogare-b86948330_androiddevelopment-apiintegration-recyclerview-activity-7422984662119104512-SCcC?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFNu7JYBym-82SehqZkuATdw8gtkShMRLkY', demoLabel: 'View Demo', github: 'https://github.com/gayatridot/RecipieGenie' },
  { category: 'android', tag: 'Android / Productivity', title: 'Study Suite', image: 'https://files.catbox.moe/p4pjew.jpeg', alt: 'Study App', description: 'Led team to 3rd Place @ GDG TechSprint with this quiz, notes & task planner app.', features: ['Firebase-synced todo list', 'Interactive quiz engine', 'Progress tracking dashboard'], tech: ['Kotlin', 'Firebase', 'XML Layouts'], demo: 'https://drive.google.com/file/d/1VkMVqXpv0riodtzRByZFA4hn9MD5dvag/view?usp=sharing', demoLabel: 'Watch Demo', github: 'https://github.com/gayatridot/StudyApp' },
  { category: 'android', tag: 'Android / Productivity', title: 'To-Do List App v1.0', image: 'https://files.catbox.moe/i1yalb.JPG', alt: 'To-Do List App', description: 'A simple and elegant application to organize tasks, set reminders, and manage your schedule with ease.', features: ['Task sorting by priority & time', 'Smart Reminders & Notifications', 'Chatbot assistant integration (Beta)'], tech: ['Kotlin', 'XML', 'Room DB', 'Jetpack Components Notifications', 'AlarmManager'], demo: '#', demoLabel: 'Watch Demo', github: 'https://github.com/gayatridot/To-Do-List' },
  { category: 'web', tag: 'Web / Firebase / AI', title: 'VenueShield AI', image: 'assets/project-venueshield.png', alt: 'VenueShield AI', description: 'A full-stack crisis management platform designed for large venue safety and emergency response orchestration.', features: ['Real-time emergency override system', 'Firebase Auth & Firestore integration', 'Deployed on Google Cloud Run for high availability'], tech: ['JavaScript', 'Firebase', 'Cloud Functions'], demo: 'https://smart-venue-navigator-842080432300.us-central1.run.app/', demoLabel: 'Live Demo', github: 'https://github.com/gayatridot/VenueShield-AI-Crisis-Response' },
  { category: 'ai', tag: 'AI / Election / Web', title: 'MatData Assistant', image: 'assets/project-matdata.png', alt: 'MatData Assistant', description: 'AI-powered guidance assistant helping first-time Indian voters navigate the registration and voting process.', features: ['Natural Language Processing (NLP) integration', 'Location-based polling station discovery', 'Interactive documentation generator'], tech: ['AI Models', 'Google Maps API', 'Google Cloud Run'], demo: 'https://matdaata-assistant-359744423304.us-central1.run.app/', demoLabel: 'Live Demo', github: 'https://github.com/gayatridot/Matdata' },
  { category: 'ai', tag: 'Cloud / AI / Full-Stack', title: 'AWS AI for Bharat Workshop', image: 'https://files.catbox.moe/iedi0g.PNG', alt: 'AWS AI for Bharat', description: 'Building scalable, cloud-enabled applications using AWS Amplify and integrating AWS Rekognition & Polly for AI capabilities as a part of Workshop.', features: ['Full-stack temporary deployment with AWS Amplify', 'AI-powered Image processing', 'Scalable cloud architecture integration'], tech: ['AWS Amplify', 'Rekognition', 'Polly', 'JavaScript'], demo: 'https://files.catbox.moe/w3cdf3.JPG', demoLabel: 'View Result', github: 'https://github.com/gayatridot/Image-Editing-App', overlay: 'Workshop Experience' },
  { category: 'ai', tag: 'Docker / AI / Echo Testing', title: 'MyEnv Test Environment', placeholder: '›_', description: 'A lightweight Docker-based environment for echo testing, Hugging Face Spaces deployment, and API usage demonstrations.', features: ['Automated Docker container management', 'Hugging Face Spaces deployment', 'Clean API usage patterns for developers'], tech: ['Docker', 'Python', 'Hugging Face', 'API'], demo: 'https://huggingface.co/spaces/Gayatri-Ghogare123/my-cool-env', demoLabel: 'Live Space', github: 'https://github.com/gayatridot/support-env' },
  { category: 'web', tag: 'Frontend / UI/UX / Health', title: 'Yoga & Wellness Studio', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop', alt: 'Yoga & Wellness Studio', description: 'A premium frontend yoga website featuring class schedules, trainer profiles, and interactive pose guides for a digital platform.', features: ['Responsive multi-page architecture', 'Interactive Pose & Trainer guides', 'Semantic HTML5 & Modern CSS3'], tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'], demo: 'https://gayatridot.github.io/Yoga-Website/', demoLabel: 'Live Demo', github: 'https://github.com/gayatridot/Yoga-Website/' },
  {
    category: 'ai',
    tag: 'AI / Frontend / EventTech',
    title: 'Celebration & Event Planner',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop',
    alt: 'Celebration & Event Planner AI Platform',
    description: 'AI-powered event organization platform and multilingual invitation card generator built for PromptWars Challenge 5.',
    features: [
      'AI-assisted event planning and organization workflows',
      'Multilingual custom invitation card generator',
      'Responsive UI built with React and Tailwind CSS'
    ],
    tech: ['React', 'Tailwind CSS', 'Gemini AI'],
    demo: 'https://celebration-event-planner-azure.vercel.app/',
    demoLabel: 'Live Demo',
    github: 'https://github.com/gayatridot/Celebration-Event-Planner'
  }

];

const skillGroups = [
  { title: 'Frontend Ecosystem', items: ['React','TypeScript','Node.js','Tailwind CSS','JavaScript (ES6+)', 'HTML5 & CSS3', 'Responsive Design', 'REST APIs'] },
  { title: 'Mobile Development', items: ['Kotlin', 'Java', 'Android Studio', 'Jetpack Compose', 'Firebase SDK', 'MVVM Architecture', 'Push Notifications'] },
  { title: 'AI & Data Science', items: ['Python','Automation', 'Prompt Engineering', 'Generative AI', 'MongoDB / MySQL'] },
  { title: 'Cloud & DevOps', items: ['Google Cloud (GCP)', 'Google Cloud Run', 'Git & GitHub', 'Docker', 'Firebase', 'Vercel'] }
];

const certs = [
  { title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg', logoAlt: 'Oracle', user: 'Gayatri Ghogare', org: 'Oracle University | Oracle Certified', dataTitle: 'Oracle Certified AI Foundations Associate', dataOrg: 'Oracle University', date: 'September 2025', desc: 'Certified in Oracle Cloud Infrastructure (OCI) AI services, including machine learning fundamentals, natural language processing, and computer vision models.', tag: 'Cloud & AI', id: 'OCI-AI-2025-001', img: 'https://files.catbox.moe/42jftf.jpg', verify: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=A53038529CC2A6F45729B7E3B3886C2EA3F1A22E74533F8EE67AF61CFA6DCB22' },
  { title: 'Android Developer Virtual Internship', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg', logoAlt: 'Google', user: 'Gayatri Arun Ghogare', org: 'Google for Developers | EduSkills', dataTitle: 'Android Developer Virtual Internship', dataOrg: 'Google for Developers | EduSkills', date: 'Dec 2025', desc: 'Completed an intensive internship focused on modern Android development, including Jetpack Compose, MVVM architecture, and high-performance mobile UI patterns.', tag: 'Mobile Development', id: '7a96b11531935a8d9e9a9030df384f48', img: 'https://files.catbox.moe/jz796x.PNG', verify: 'https://www.linkedin.com/in/gayatri-ghogare-b86948330/' },
  {
    title: 'GirlScript Summer of Code 2026 (Global Rank #115)',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLbqEh6zASG-wLgUP0AfxdMFPaAE6lvMMIOqNSOUgolQ&s=10',
    logoAlt: 'GirlScript Summer of Code',
    user: 'Gayatri Ghogare',
    org: 'GirlScript Foundation | 75+ Merged PRs',
    dataTitle: 'GirlScript Summer of Code 2026 (Global Rank #115)',
    dataOrg: 'GirlScript Foundation',
    date: 'October 2026',
    desc: 'Achieved Global Rank #115 out of 47,900+ participants, merging 75+ pull requests and earning 15 badges across production open-source web and AI repositories.',
    tag: 'Open Source',
    id: 'GSSOC-2026-115',
    img: 'blob:https://gssoc.girlscript.org/49d97dcd-f242-4d13-98a1-cffd4f812f3f', 
    verify: 'https://gssoc.girlscript.org/profile/7b3663f7-5be3-4b3b-9833-db1c1ad49181'
  },
  {
    title: '3rd Place — TechSprint GDG Open Innovation Hackathon',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSIxlxDzAz7vxKS0XAYkCEPDW6cKet2WSQ1jCHASzZuA&s',
    logoAlt: 'Google Developer Groups',
    user: 'Gayatri Ghogare',
    org: 'Google Developer Groups (GDG) | SNJB\'s COE',
    dataTitle: '3rd Place — TechSprint GDG Open Innovation Hackathon',
    dataOrg: 'Google Developer Groups (GDG)',
    date: 'July 2025',
    desc: 'Led Team Visionary Creators to secure 3rd Place by architecting and pitching StudySuite, a full-featured Kotlin and Firebase Android productivity application.',
    tag: 'Hackathon Winner',
    id: 'GDG-TECHSPRINT-03',
    img: 'https://github.com/user-attachments/assets/30a8039d-d364-4f1d-b011-00b48b27326a', 
    verify: 'https://lnkd.in/p/dXiWcVZR'
  },
  { title: 'Building an Image Editing Serverless Application', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg', logoAlt: 'AWS', user: 'Gayatri Ghogare', org: 'AWS | AI for Bharat | Workshop 3', dataTitle: 'Building an Image Editing Serverless Application', dataOrg: 'AWS | AI for Bharat', date: 'December 2025', desc: 'Developed a full-stack serverless application on AWS featuring AI-powered image editing, cloud-native storage, and scalable backend orchestration.', tag: 'Cloud Development', id: '2025H2S11AB-W300049', img: 'https://files.catbox.moe/x7uuzk.jpg', verify: 'https://www.linkedin.com/in/gayatri-ghogare-b86948330/' },
  { title: 'MongoDB Skill: CRUD Operations', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/MongoDB_Logo.svg', logoAlt: 'MongoDB', user: 'Gayatri Ghogare', org: 'MongoDB, Inc.', issued: 'Issued: 04/04/2026', dataTitle: 'MongoDB Skill: CRUD Operations', dataOrg: 'MongoDB, Inc.', date: 'April 2026', desc: 'Earned a Proof of Completion badge for mastering Create, Read, Update, and Delete (CRUD) operations in MongoDB.', tag: 'Database', id: 'da8081-db68-47b2-a3bb-c2ce9e5776f0', img: 'https://media.licdn.com/dms/image/v2/D5622AQFLqY4lnw9_fg/feedshare-shrink_800/B56Z1x_ZCFJgAc-/0/1775733936489?e=1784160000&v=beta&t=1GCFJ70VprEp8qMAachDJFNkfzn5oHuBdiTc4qxH7rg', verify: 'https://www.credly.com/badges/ba08081-db68-47b2-a3bb-c2ce9e5776f0' },
  { title: 'Java (Basic) Skill Certification', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png', logoAlt: 'HackerRank', user: 'Gayatri Ghogare', org: 'HackerRank Certification Test', dataTitle: 'Java (Basic) Skill Certification', dataOrg: 'HackerRank', date: 'November 2025', desc: 'Validated deep understanding of Java fundamentals, object-oriented programming, and complex algorithmic problem-solving through rigorous assessment.', tag: 'Programming', id: 'F6C3FAACBDO', img: 'https://files.catbox.moe/xohs4d.png', verify: 'https://www.linkedin.com/in/gayatri-ghogare-b86948330/' },
  { title: 'AI-ML Virtual Internship (Grade A)', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg', logoAlt: 'Google for Developers', user: 'Gayatri Arun Ghogare', org: 'EduSkills | Supported by Google for Developers', issued: 'Issued: 01/06/2026', dataTitle: 'AI-ML Virtual Internship', dataOrg: 'EduSkills | Google for Developers', date: 'June 2026', desc: 'Successfully completed an 8-week intensive program covering TensorFlow neural networks, object detection, product image search, and image classification models with a Grade A evaluation.', tag: 'AI & ML', id: '4c099902005e37030e9a', img: 'https://media.licdn.com/dms/image/v2/D5622AQECgq9hpIjmSg/feedshare-image-high-res/B56Z6dTXYAHUAU-/0/1780755560147?e=1784160000&v=beta&t=AFueRTaYpgN63AUZHrqeJ0xRTEi0LY-_QgwZ-SW9Gys', verify: 'https://certificate.eduskillsfoundation.org/verify/4c099902005e37030e9a/4c099902005e37030e9a' },
 {
    title: '1st Rank — Department of Civil Engineering',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStxc9iNFvOHfVHBH41O8KS-y8DVX_3cfU9rKFyMU85FBhlYtB51AQabQ&s=10', 
    logoAlt: 'Department of Civil Engineering',
    user: 'Gayatri Ghogare',
    org: 'Department of Civil Engineering | SNJB\'s COE',
    dataTitle: '1st Rank — Department of Civil Engineering',
    dataOrg: 'SNJB\'s Late Sau. Kantabai Bhavarlalji Jain College of Engineering',
    date: '2025', 
    desc: 'Secured 1st Rank in the Department of Civil Engineering for outstanding academic performance, technical proficiency, and consistent excellence across core structural and engineering coursework.',
    tag: 'Academic Excellence',
    id: 'CIVIL-RANK-01',
    img: 'https://github-production-user-asset-6210df.s3.amazonaws.com/221440901/739513588-01c6eb4e-d630-4253-81b9-cbd9ecdffa37.jpeg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAVCODYLSA53PQK4ZA%2F20261212%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261212T082021Z&X-Amz-Expires=300&X-Amz-Signature=7e45e40361f76dc6a0b7a5f13a9e3094456d6cae6a0b3fd422441967b8adc6ae&X-Amz-SignedHeaders=host&response-content-type=image%2Fjpeg', 
    verify: 'https://github.com/user-attachments/assets/01c6eb4e-d630-4253-81b9-cbd9ecdffa37' 
  },
  { title: 'Gen AI Exchange Hackathon 2025', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg', logoAlt: 'Google Cloud', user: 'Gayatri Ghogare', org: 'Google Cloud & Hack2Skill', issued: 'Issued: 14/01/2026', dataTitle: 'Gen AI Exchange Hackathon 2025', dataOrg: 'Google Cloud & Hack2Skill', date: 'January 2026', desc: 'Earned a Certificate of Participation for contributing a prototype for the "Personalized Career and Skills Advisor" and advancing expertise in AI innovation aligned with India’s Viksit Bharat initiative.', tag: 'Generative AI', id: '2025H2S08GH-P1000399', img: 'https://media.licdn.com/dms/image/v2/D4D22AQHJP4aDosT4kA/feedshare-shrink_1280/B4DZvj6fRSKUAc-/0/1769055319303?e=1784160000&v=beta&t=4DtH0u-8Ukv6Mc4hJdnBh272gesbRyL2hZjVAXoXCNA', verify: 'https://www.linkedin.com/posts/gayatri-ghogare-b86948330_genai-hackathon-googlecloud-activity-7419955827555577856-8qWI/' },
  { title: 'Prompt Engineering for Career Awareness', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg', logoAlt: 'IBM', user: 'Gayatri Arun Ghogare', org: 'CSRBOX | IBM SkillsBuild', dataTitle: 'Prompt Engineering for Career Awareness', dataOrg: 'CSRBOX | IBM SkillsBuild', date: 'March 2026', desc: 'Mastered advanced prompt engineering techniques, LLM interaction patterns, and applying generative AI to accelerate career development and software productivity.', tag: 'Artificial Intelligence', id: 'Spring-Cert-2026', img: 'https://files.catbox.moe/4jkyud.jpg', verify: 'https://www.linkedin.com/in/gayatri-ghogare-b86948330/' },
  { title: 'Green Skills and Artificial Intelligence', logo: 'https://files.catbox.moe/olkaiv.png', logoAlt: 'Edunet Foundation', user: 'Gayatri Ghogare', org: 'Edunet Foundation | Shell | AICTE', dataTitle: 'Green Skills and Artificial Intelligence', dataOrg: 'Edunet Foundation | Shell | AICTE', date: 'February 2026', desc: 'Mastered the intersection of sustainability and AI, focusing on green technologies, carbon footprint optimization, and building intelligent solutions for environmental challenges.', tag: 'AI & Sustainability', id: 'S4F25_205137', img: 'https://files.catbox.moe/afzr8a.jfif', verify: 'https://www.linkedin.com/in/gayatri-ghogare-b86948330/' }
];

const resumes = [
  { title: 'Frontend Developer', text: 'Optimized for web development and UI/UX design roles.', href: 'https://rx.cv/ghogareg474/frontend-web-dev' },
  { title: 'Android Developer', text: 'Focused on Kotlin, Firebase, and mobile architecture.', href: 'assets/android develop2.pdf' },
  { title: 'AI / Software Engineer', text: 'Highlighting AI integrations and backend logic skills.', href: 'assets/ai.pdf' }
];

const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]));
const render = () => {
  document.querySelector('#skills-grid').innerHTML = skillGroups.map(group => `<article class="skill-category"><h3>${escapeHtml(group.title)}</h3><div class="skill-items">${group.items.map(item => `<span class="skill-item">${escapeHtml(item)}</span>`).join('')}</div></article>`).join('');
  document.querySelector('#projects-container').innerHTML = projects.map((project, index) => `
    <article class="project-card" data-category="${project.category}" data-index="${index}">
      <div class="project-thumb">${project.placeholder ? `<div class="project-thumb-placeholder">${project.placeholder}</div>` : `<img src="${project.image}" alt="${escapeHtml(project.alt)}" loading="lazy" decoding="async">${project.overlay ? `<div class="thumb-overlay"><span>${project.overlay}</span></div>` : ''}`}</div>
      <div class="project-content"><span class="project-tag">${escapeHtml(project.tag)}</span><h3>${escapeHtml(project.title)}</h3><p class="project-description">${escapeHtml(project.description)}</p>
      <ul class="project-features">${project.features.map(feature => `<li>${escapeHtml(feature)}</li>`).join('')}</ul>
      <div class="project-tech">${project.tech.map(tech => `<span class="tech-pill">${escapeHtml(tech)}</span>`).join('')}</div>
      <div class="project-links"><a href="${project.demo}" class="btn btn-primary" target="_blank" rel="noopener">${project.demoLabel}</a><a href="${project.github}" class="btn btn-outline" target="_blank" rel="noopener" aria-label="${escapeHtml(project.title)} on GitHub">GH</a></div></div>
    </article>`).join('');
  document.querySelector('#certs-grid').innerHTML = certs.map((cert, index) => `<article class="cert-card" data-index="${index}" tabindex="0" role="button" aria-haspopup="dialog"><div class="cert-logo"><img src="${cert.logo}" alt="${escapeHtml(cert.logoAlt)}" loading="lazy" decoding="async"></div><h3>${escapeHtml(cert.title)}</h3><div class="cert-user-info"><p class="cert-user-name">${escapeHtml(cert.user)}</p><p class="cert-org">${escapeHtml(cert.org)}</p>${cert.issued ? `<p class="cert-date">${escapeHtml(cert.issued)}</p>` : ''}</div></article>`).join('');
  document.querySelector('#resume-grid').innerHTML = resumes.map(resume => `<article class="resume-download-card"><h3>${escapeHtml(resume.title)}</h3><p>${escapeHtml(resume.text)}</p><a href="${resume.href}" target="_blank" rel="noopener" class="btn btn-outline">Download Resume</a></article>`).join('');
};

const initTheme = () => {
  const toggle = document.querySelector('#theme-toggle');
  const sync = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  };
  toggle.addEventListener('click', () => {
    const dark = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('theme', dark ? 'dark' : 'light');
    sync();
  });
  sync();
};

const initNav = () => {
  const toggle = document.querySelector('#nav-toggle');
  const links = document.querySelector('#nav-links');
  const close = () => { toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open navigation menu'); links.classList.remove('open'); };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu'); links.classList.toggle('open', open);
  });
  links.addEventListener('click', event => { if (event.target.closest('a')) close(); });
};

const setupReveal = (selector, buttonId, initialCount, batchSize) => {
  const items = [...document.querySelectorAll(selector)];
  const button = document.querySelector(`#${buttonId}`);
  let visible = initialCount;
  const render = () => {
    items.forEach((item, index) => item.classList.toggle('hidden', index >= visible));
    const allVisible = visible >= items.length;
    button.textContent = allVisible ? 'View Less' : 'Load More';
    button.setAttribute('aria-expanded', String(allVisible));
    button.style.display = items.length > initialCount ? 'inline-flex' : 'none';
  };
  button.addEventListener('click', () => { visible = visible >= items.length ? initialCount : Math.min(visible + batchSize, items.length); render(); });
  render();
};

const initProjects = () => {
  const container = document.querySelector('#projects-container');
  const filters = document.querySelector('#project-filters');
  const loadMore = document.querySelector('#load-more');
  const INITIAL = 3, BATCH = 3; // Displays 3 cards initially, loads 3 more per click
  let currentFilter = 'all', visibleCount = INITIAL;

  const renderFilter = () => {
    const cards = [...container.querySelectorAll('.project-card')];
    const matches = cards.filter(c => currentFilter === 'all' || c.dataset.category === currentFilter);
    cards.forEach(c => c.classList.add('hidden'));
    matches.forEach((c, i) => c.classList.toggle('hidden', currentFilter === 'all' && i >= visibleCount));

    const showBtn = currentFilter === 'all' && matches.length > INITIAL;
    loadMore.style.display = showBtn ? 'inline-flex' : 'none';
    if (showBtn) {
      const allShown = visibleCount >= matches.length;
      loadMore.textContent = allShown ? 'View Less' : 'Load More';
      loadMore.setAttribute('aria-expanded', String(allShown));
    }
  };

  filters.addEventListener('click', e => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    currentFilter = btn.dataset.filter;
    visibleCount = INITIAL;
    filters.querySelectorAll('.filter-tab').forEach(t => {
      const active = t === btn;
      t.classList.toggle('active', active);
      t.setAttribute('aria-pressed', String(active));
    });
    renderFilter();
  });

  loadMore.addEventListener('click', () => {
    const total = container.querySelectorAll('.project-card').length;
    visibleCount = visibleCount >= total ? INITIAL : Math.min(visibleCount + BATCH, total);
    renderFilter();
  });

  renderFilter();
};

const initCertModal = () => {
  const modal = document.querySelector('#certModal');
  const grid = document.querySelector('#certs-grid');
  let opener = null;
  const close = () => { modal.classList.remove('active'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; opener?.focus(); };
  const open = card => {
    opener = card;
    const cert = certs[Number(card.dataset.index)];
    document.querySelector('#modalTitle').textContent = cert.dataTitle;
    document.querySelector('#modalOrg').textContent = cert.dataOrg;
    document.querySelector('#modalDate').textContent = cert.date;
    document.querySelector('#modalDesc').textContent = cert.desc;
    document.querySelector('#modalTag').textContent = cert.tag;
    document.querySelector('#modalId').textContent = cert.id;
    document.querySelector('#modalImg').src = cert.img;
    document.querySelector('#modalVerify').href = cert.verify || '#';
    modal.classList.add('active'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; document.querySelector('#closeModal').focus();
  };
  grid.addEventListener('click', event => { const card = event.target.closest('.cert-card'); if (card) open(card); });
  grid.addEventListener('keydown', event => { const card = event.target.closest('.cert-card'); if (card && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); open(card); } });
  document.querySelector('#closeModal').addEventListener('click', close);
  modal.addEventListener('click', event => { if (event.target === modal) close(); });
};

const initScroll = () => {
  let pending = false;
  window.addEventListener('scroll', () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      const top = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      document.querySelector('#scroll-progress').style.width = `${height ? top / height * 100 : 0}%`;
      document.querySelector('#navbar').classList.toggle('scrolled', top > 50);
      pending = false;
    });
  }, { passive: true });
};

const initSectionObserver = () => {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) document.querySelectorAll('.nav-links a').forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
  }), { rootMargin: '-35% 0px -55%', threshold: 0 });
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
};

const initTyping = () => {
  const element = document.querySelector('#typing-text');
  const phrases = ['Frontend Developer', 'Android Developer', 'AI Enthusiast', 'Problem Solver'];
  if (!element || matchMedia('(prefers-reduced-motion: reduce)').matches) { element.textContent = phrases[0]; return; }
  let phrase = 0, char = 0, deleting = false;
  const type = () => {
    const text = phrases[phrase];
    char += deleting ? -1 : 1;
    element.textContent = text.slice(0, char);
    let delay = deleting ? 45 : 90;
    if (!deleting && char === text.length) { deleting = true; delay = 1800; }
    else if (deleting && char === 0) { deleting = false; phrase = (phrase + 1) % phrases.length; delay = 450; }
    setTimeout(type, delay);
  };
  type();
};

const initReveal = () => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const targets = document.querySelectorAll('.section-header,.skill-category,.project-card,.exp-card,.cert-card,.resume-download-card,.focus-item');
  targets.forEach(target => target.style.opacity = '0');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 500, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }); observer.unobserve(entry.target); }
  }), { threshold: .12 });
  targets.forEach(target => observer.observe(target));
};

const initForm = () => {
  const form = document.querySelector('#contact-form');
  const status = document.querySelector('#form-status');
  form.addEventListener('submit', event => {
    if (!form.checkValidity()) { event.preventDefault(); status.textContent = 'Please complete all required fields.'; form.reportValidity(); return; }
    status.textContent = 'Sending...';
  });
};

document.addEventListener('DOMContentLoaded', () => {
  render();
  initTheme(); initNav(); initProjects(); initCertModal(); initScroll(); initSectionObserver(); initTyping(); initReveal(); initForm();
  setupReveal('#certs-grid .cert-card', 'load-more-certs', 4, 4);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (document.querySelector('#certModal').classList.contains('active')) { document.querySelector('#closeModal').click(); }
    const toggle = document.querySelector('#nav-toggle'), links = document.querySelector('#nav-links');
    if (links.classList.contains('open')) { toggle.click(); toggle.focus(); }
  });
});
