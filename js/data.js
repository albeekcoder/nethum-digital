/* Nethum Digital · content data (bilingual).
   Edit here to change the specializations, services and FAQ without touching markup.
   Anything not confirmed for the company stays out: no invented numbers, clients or claims. */

window.NETHUM = {
  categories: [
    { id: "web",    ar: "تطوير الويب والبرمجة",            en: "Web & Software Development", icon: "code" },
    { id: "ai",     ar: "الذكاء الاصطناعي وعلوم البيانات",  en: "AI & Data Science",          icon: "sparkles" },
    { id: "eng",    ar: "الهندسة والتخصصات التقنية",        en: "Engineering & Technical",     icon: "cpu" },
    { id: "design", ar: "التصميم والإبداع الرقمي",          en: "Design & Digital Creative",   icon: "pen" },
    { id: "quality",ar: "حل المشكلات والجودة",              en: "Problem Solving & Quality",   icon: "check" },
    { id: "roles",  ar: "المسميات الوظيفية والتخصصات المهنية", en: "Roles & Professional Tracks", icon: "layers" }
  ],

  services: [
    {
      icon: "globe",
      ar: "تطوير مواقع وتطبيقات ويب",
      en: "Websites & web applications",
      arDesc: "مواقع تعريفية سريعة ومتجاوبة، ولوحات تحكم وتطبيقات ويب مبنية على واجهات حديثة، جاهزة للنشر على استضافة ثابتة أو سحابية.",
      enDesc: "Fast, responsive marketing sites plus dashboards and web apps built on modern front ends, ready for static or cloud hosting."
    },
    {
      icon: "sparkles",
      ar: "حلول الذكاء الاصطناعي والأتمتة",
      en: "AI solutions & automation",
      arDesc: "روبوتات محادثة، مساعدات تعتمد على النماذج اللغوية، أنظمة RAG، وأتمتة المهام المتكررة داخل سير عمل المؤسسة.",
      enDesc: "Chatbots, LLM-powered assistants, RAG systems and automation of repetitive workflows inside the organisation."
    },
    {
      icon: "pen",
      ar: "تصميم واجهات وتجربة المستخدم",
      en: "UI/UX & brand identity",
      arDesc: "هوية بصرية، أنظمة تصميم، إطارات أولية ونماذج تفاعلية تُبنى قبل كتابة الكود، مع التزام كامل باتجاه RTL واللغة العربية.",
      enDesc: "Visual identity, design systems, wireframes and prototypes built before code, with first-class Arabic and RTL support."
    },
    {
      icon: "cpu",
      ar: "أنظمة ولوحات تحكم",
      en: "Systems & dashboards",
      arDesc: "واجهات إدارة بيانات، تقارير، وأنظمة داخلية تربط الأقسام ببعضها عبر واجهات برمجية موثّقة.",
      enDesc: "Data management interfaces, reporting and internal systems connected through documented APIs."
    },
    {
      icon: "game",
      ar: "ألعاب وتجارب تفاعلية",
      en: "Games & interactive experiences",
      arDesc: "ألعاب متصفح وتجارب تفاعلية للويب، مع الاهتمام بالأداء على الهواتف والأجهزة المتوسطة.",
      enDesc: "Browser games and interactive web experiences, tuned for performance on phones and mid-range devices."
    },
    {
      icon: "shield",
      ar: "استشارات تقنية ومراجعة كود",
      en: "Technical consulting & code review",
      arDesc: "مراجعة بنية المشروع، تحسين الأداء والأمان، وخطط نقل تدريجي للأنظمة القائمة دون توقف الخدمة.",
      enDesc: "Architecture review, performance and security improvements, and staged migration plans that keep existing systems running."
    }
  ],

  specs: [
    { ar: "HTML5 / CSS3", en: "HTML5 / CSS3", cat: "web" },
    { ar: "JavaScript / TypeScript", en: "JavaScript / TypeScript", cat: "web" },
    { ar: "React.js", en: "React.js", cat: "web" },
    { ar: "Vue.js", en: "Vue.js", cat: "web" },
    { ar: "Next.js", en: "Next.js", cat: "web" },
    { ar: "Tailwind CSS", en: "Tailwind CSS", cat: "web" },
    { ar: "Sass / Less", en: "Sass / Less", cat: "web" },
    { ar: "Node.js", en: "Node.js", cat: "web" },
    { ar: "Python", en: "Python", cat: "web" },
    { ar: "FastAPI / Flask / Django", en: "FastAPI / Flask / Django", cat: "web" },
    { ar: "PHP", en: "PHP", cat: "web" },
    { ar: "REST API", en: "REST API", cat: "web" },
    { ar: "GraphQL", en: "GraphQL", cat: "web" },
    { ar: "PostgreSQL", en: "PostgreSQL", cat: "web" },
    { ar: "MySQL", en: "MySQL", cat: "web" },
    { ar: "MongoDB", en: "MongoDB", cat: "web" },
    { ar: "Redis", en: "Redis", cat: "web" },
    { ar: "Git / GitHub / GitLab", en: "Git / GitHub / GitLab", cat: "web" },
    { ar: "Docker", en: "Docker", cat: "web" },
    { ar: "CI/CD", en: "CI/CD", cat: "web" },
    { ar: "AWS / Vercel", en: "AWS / Vercel", cat: "web" },
    { ar: "Linux", en: "Linux", cat: "web" },
    { ar: "SSH / SFTP", en: "SSH / SFTP", cat: "web" },
    { ar: "تطوير تطبيقات الويب", en: "Web app development", cat: "web" },
    { ar: "تطوير الألعاب الإلكترونية", en: "Game development", cat: "web" },

    { ar: "الذكاء الاصطناعي", en: "Artificial intelligence", cat: "ai" },
    { ar: "تعلّم الآلة", en: "Machine learning", cat: "ai" },
    { ar: "التعلّم العميق", en: "Deep learning", cat: "ai" },
    { ar: "معالجة اللغة الطبيعية", en: "Natural language processing", cat: "ai" },
    { ar: "النماذج اللغوية الكبيرة", en: "Large language models", cat: "ai" },
    { ar: "هندسة الأوامر", en: "Prompt engineering", cat: "ai" },
    { ar: "أنظمة RAG", en: "RAG systems", cat: "ai" },
    { ar: "قواعد البيانات المتجهية", en: "Vector databases", cat: "ai" },
    { ar: "وكلاء الذكاء الاصطناعي", en: "AI agents", cat: "ai" },
    { ar: "الأتمتة بالذكاء الاصطناعي", en: "AI automation", cat: "ai" },
    { ar: "روبوتات المحادثة", en: "Chatbots", cat: "ai" },
    { ar: "GitHub Copilot", en: "GitHub Copilot", cat: "ai" },
    { ar: "Claude AI", en: "Claude AI", cat: "ai" },
    { ar: "دمج ChatGPT", en: "ChatGPT integration", cat: "ai" },
    { ar: "توليد الفيديو بالذكاء الاصطناعي", en: "AI video generation", cat: "ai" },
    { ar: "هندسة البيانات", en: "Data engineering", cat: "ai" },
    { ar: "خطوط ETL", en: "ETL pipelines", cat: "ai" },
    { ar: "تحليل البيانات", en: "Data analytics", cat: "ai" },
    { ar: "علم البيانات", en: "Data science", cat: "ai" },

    { ar: "الهندسة الكهربائية", en: "Electrical engineering", cat: "eng" },
    { ar: "هندسة الطاقة", en: "Power engineering", cat: "eng" },
    { ar: "هندسة الأتمتة", en: "Automation engineering", cat: "eng" },
    { ar: "الإلكترونيات", en: "Electronics", cat: "eng" },
    { ar: "الهندسة الميكانيكية", en: "Mechanical engineering", cat: "eng" },
    { ar: "هندسة السيارات", en: "Automotive engineering", cat: "eng" },
    { ar: "التبريد والتكييف", en: "HVAC engineering", cat: "eng" },
    { ar: "الميكاترونكس", en: "Mechatronics", cat: "eng" },
    { ar: "الهندسة المدنية", en: "Civil engineering", cat: "eng" },
    { ar: "هندسة البناء", en: "Construction engineering", cat: "eng" },
    { ar: "المساحة والجيوماتكس", en: "Surveying & geomatics", cat: "eng" },
    { ar: "تخطيط الطرق", en: "Road planning", cat: "eng" },
    { ar: "الهندسة المعمارية", en: "Architecture", cat: "eng" },
    { ar: "التصميم الحضري", en: "Urban design", cat: "eng" },
    { ar: "هندسة الحاسوب", en: "Computer engineering", cat: "eng" },
    { ar: "الأنظمة المدمجة", en: "Embedded systems", cat: "eng" },
    { ar: "إنترنت الأشياء IoT", en: "Internet of Things (IoT)", cat: "eng" },
    { ar: "هندسة الطاقة المتجددة", en: "Renewable energy engineering", cat: "eng" },
    { ar: "الطاقة الشمسية", en: "Solar energy", cat: "eng" },
    { ar: "طاقة الرياح", en: "Wind energy", cat: "eng" },
    { ar: "تخزين الطاقة", en: "Energy storage", cat: "eng" },
    { ar: "الهندسة الطبية الحيوية", en: "Biomedical engineering", cat: "eng" },
    { ar: "الأجهزة الطبية", en: "Medical devices", cat: "eng" },

    { ar: "التصميم الجرافيكي", en: "Graphic design", cat: "design" },
    { ar: "تصميم الشعارات", en: "Logo design", cat: "design" },
    { ar: "الهوية البصرية", en: "Brand identity", cat: "design" },
    { ar: "تصميم واجهات المستخدم", en: "UI design", cat: "design" },
    { ar: "تصميم تجربة المستخدم", en: "UX design", cat: "design" },
    { ar: "الإطارات الأولية", en: "Wireframing", cat: "design" },
    { ar: "النماذج التفاعلية", en: "Prototyping", cat: "design" },
    { ar: "أنظمة التصميم", en: "Design systems", cat: "design" },
    { ar: "موشن جرافيك", en: "Motion graphics", cat: "design" },
    { ar: "رسوم متحركة ثنائية الأبعاد", en: "2D animation", cat: "design" },
    { ar: "رسوم متحركة ثلاثية الأبعاد", en: "3D animation", cat: "design" },
    { ar: "المؤثرات البصرية", en: "Visual effects", cat: "design" },
    { ar: "Photoshop", en: "Photoshop", cat: "design" },
    { ar: "Premiere Pro", en: "Premiere Pro", cat: "design" },
    { ar: "مونتاج الفيديو", en: "Video editing", cat: "design" },
    { ar: "تصميم الصوت", en: "Audio design", cat: "design" },
    { ar: "تصميم المحتوى الرقمي", en: "Digital content design", cat: "design" },

    { ar: "التفكير الحسابي", en: "Computational thinking", cat: "quality" },
    { ar: "تصميم الخوارزميات", en: "Algorithm design", cat: "quality" },
    { ar: "خرائط التدفق", en: "Flowcharts", cat: "quality" },
    { ar: "تصحيح الأخطاء", en: "Debugging", cat: "quality" },
    { ar: "اختبار البرمجيات", en: "Software testing", cat: "quality" },
    { ar: "اختبارات الوحدة", en: "Unit testing", cat: "quality" },
    { ar: "اختبارات التكامل", en: "Integration testing", cat: "quality" },
    { ar: "تحليل السبب الجذري", en: "Root cause analysis", cat: "quality" },
    { ar: "التفكير التصميمي", en: "Design thinking", cat: "quality" },
    { ar: "Agile", en: "Agile", cat: "quality" },
    { ar: "Scrum", en: "Scrum", cat: "quality" },
    { ar: "استشارات تقنية", en: "Technical consulting", cat: "quality" },
    { ar: "التحول الرقمي", en: "Digital transformation", cat: "quality" },
    { ar: "حل المشكلات التقنية", en: "Technical problem solving", cat: "quality" },

    { ar: "مطور واجهات أمامية", en: "Frontend developer", cat: "roles" },
    { ar: "مطور خلفية", en: "Backend developer", cat: "roles" },
    { ar: "مطور متكامل", en: "Full stack developer", cat: "roles" },
    { ar: "مهندس برمجيات", en: "Software engineer", cat: "roles" },
    { ar: "مهندس DevOps", en: "DevOps engineer", cat: "roles" },
    { ar: "مهندس أمن سيبراني", en: "Cybersecurity engineer", cat: "roles" },
    { ar: "مهندس بيانات", en: "Data engineer", cat: "roles" },
    { ar: "مهندس ذكاء اصطناعي", en: "AI engineer", cat: "roles" },
    { ar: "مهندس تعلّم آلة", en: "Machine learning engineer", cat: "roles" },
    { ar: "عالم بيانات", en: "Data scientist", cat: "roles" },
    { ar: "مصمم UI/UX", en: "UI/UX designer", cat: "roles" },
    { ar: "مدير منتج", en: "Product manager", cat: "roles" },
    { ar: "مستشار ذكاء اصطناعي", en: "AI consultant", cat: "roles" },
    { ar: "استراتيجي ذكاء اصطناعي", en: "AI strategist", cat: "roles" },
    { ar: "مهندس سحابة", en: "Cloud engineer", cat: "roles" },
    { ar: "مطور ألعاب", en: "Game developer", cat: "roles" },
    { ar: "مطور تطبيقات جوال", en: "Mobile app developer", cat: "roles" },
    { ar: "مهندس أنظمة", en: "Systems engineer", cat: "roles" },
    { ar: "مهندس شبكات", en: "Network engineer", cat: "roles" },
    { ar: "معمار برمجيات", en: "Software architect", cat: "roles" },
    { ar: "مهندس ضمان جودة", en: "QA engineer", cat: "roles" },
    { ar: "مدير مشروع تقني", en: "Technical project manager", cat: "roles" }
  ],

  technologies: [
    { groupAr: "الواجهات", groupEn: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "Tailwind CSS", "Sass"] },
    { groupAr: "الخوادم وقواعد البيانات", groupEn: "Backend & data", items: ["Node.js", "Python", "PHP", "Laravel", "FastAPI", "Django", "PostgreSQL", "MySQL", "MongoDB", "Redis", "REST", "GraphQL"] },
    { groupAr: "الذكاء الاصطناعي", groupEn: "AI", items: ["OpenAI", "Claude", "LangChain", "RAG", "Vector DB", "AI Agents", "Prompt engineering"] },
    { groupAr: "التشغيل والنشر", groupEn: "DevOps & hosting", items: ["Git", "GitHub", "Docker", "CI/CD", "Linux", "AWS", "Vercel", "GitHub Pages"] },
    { groupAr: "التصميم", groupEn: "Design", items: ["Figma", "Adobe Photoshop", "Premiere Pro", "Motion graphics", "Design systems"] }
  ],

  process: [
    { ar: "الاكتشاف والنطاق", en: "Discovery & scope", arDesc: "جلسة قصيرة لتحديد الهدف، الجمهور، والمحتوى المطلوب، ثم نطاق مكتوب ومتفق عليه قبل أي تصميم.", enDesc: "A short session to pin down the goal, audience and content, then a written scope agreed before any design starts." },
    { ar: "التصميم والهيكل", en: "Design & structure", arDesc: "خريطة صفحات، إطارات أولية، ثم واجهة كاملة بالعربية والإنجليزية قابلة للتعديل.", enDesc: "A page map, wireframes, then a complete Arabic and English interface you can edit." },
    { ar: "البناء والاختبار", en: "Build & test", arDesc: "تنفيذ الواجهة والوظائف، اختبار على الهاتف والكمبيوتر، فحص الروابط والأداء قبل التسليم.", enDesc: "Front-end and features built, tested on phone and desktop, links and performance checked before handover." },
    { ar: "النشر والتسليم", en: "Deploy & handover", arDesc: "النشر على الاستضافة المتفق عليها، ثم تسليم المستودع ودليل استخدام مكتوب.", enDesc: "Deploy to the agreed host, then hand over the repository and a written user guide." }
  ],

  faq: [
    {
      ar: "كيف أطلب مشروعًا؟",
      en: "How do I request a project?",
      arA: "أرسل رسالة واتساب عبر الزر في الموقع مع وصف مختصر للفكرة والميزانية والموعد المطلوب، ونرد بخطة ونطاق واضح قبل البدء.",
      enA: "Send a WhatsApp message from the button on the site with a short description, budget range and target date. We reply with a clear plan and scope before starting."
    },
    {
      ar: "هل تعملون بالعربية والإنجليزية؟",
      en: "Do you work in Arabic and English?",
      arA: "نعم، الموقع والمحتوى والواجهات تُبنى بالعربية مع دعم كامل لاتجاه RTL، وبالإنجليزية كلغة ثانية، ويمكن إضافة لغات أخرى لاحقًا.",
      enA: "Yes. Sites and interfaces are built in Arabic with full RTL support and English as a second language, and more languages can be added later."
    },
    {
      ar: "هل أحتاج استضافة مدفوعة؟",
      en: "Do I need paid hosting?",
      arA: "لا. يمكن نشر المواقع الثابتة مجانًا على GitHub Pages أو استضافة ثابتة مشابهة، ويمكن ربط دومين مخصص عند الحاجة.",
      enA: "No. Static sites can be published free on GitHub Pages or a similar static host, and a custom domain can be connected when needed."
    },
    {
      ar: "هل أملك الكود بعد التسليم؟",
      en: "Do I own the code after delivery?",
      arA: "نعم، يُسلَّم الكود كاملًا في مستودع GitHub باسمك، مع دليل استخدام يشرح التعديل والنشر.",
      enA: "Yes. The full code is handed over in a GitHub repository under your account, with a user guide covering edits and deployment."
    },
    {
      ar: "ما الذي لا تقدمونه؟",
      en: "What do you not offer?",
      arA: "القائمة في صفحة التخصصات هي نطاق عمل محتمل وليست وعدًا بتوفر كل خدمة الآن. نحدد في كل مشروع ما ننفذه فعليًا قبل البدء.",
      enA: "The list on the specializations page is a possible scope of work, not a claim that every service is offered today. Each project's actual scope is agreed before it starts."
    }
  ],

  /* Portfolio starts empty on purpose: no invented projects or clients.
     Add real entries here: { ar, en, arDesc, enDesc, cat, url } */
  portfolio: []
};
