const siteData = {
    personal: {
        name: "Betulay Kaba",
        role: "Founder, Andraste Labs",
        location: "Istanbul, Turkey",
        email: "betulaykaba.work@gmail.com",
        linkedin: "https://linkedin.com/in/betulay-kaba",
        github: "https://github.com/betulaykabaa",
        lede: "I build AI systems that have to prove their work: Team-AI, a platform where eight specialist agents generate full-stack applications, and Aegis, an open source validator for AI-generated code. Before that, biomedical engineering and four years in medical device quality, where nothing ships on \"it looks fine\"."
    },
    heroCard: {
        currently: "Founder, Andraste Labs",
        buildingText: "Team-AI, 8 specialist agents generating full-stack apps",
        buildingLink: "https://team-ai.andrastelabs.com",
        openSource: "Aegis, validator for AI-generated code (Apache 2.0)",
        launching: "Fall 2026"
    },
    facts: [
        { number: "5", label: "Years of experience" },
        { number: "8", label: "AI agents built" },
        { number: "5", label: "Key projects" },
        { number: "5", label: "Certifications" }
    ],
    about: {
        title: "From verified devices to verified code",
        p1: "AI builder and biomedical engineer with a career built at the intersection of technology, quality, and healthcare. My interest in AI began during university, where I worked on ML-based sleep stage classification and autonomous UAV systems.",
        p2: "During 4 years as a Quality Manager in the medical device industry, I identified critical workflow inefficiencies and began building AI-driven solutions. In October 2025 I founded Andraste Labs, where I build Team-AI, a multi-agent code generation platform, and Aegis, an open source validator for AI-generated code. Since July 2026 this is my full-time work."
    },
    experience: [
        {
            date: "Oct 2025 - Present",
            title: "Founder",
            org: "Andraste Labs",
            items: [
                "Building Team-AI: 8 specialist AI agents that plan, build, and validate full-stack applications end to end",
                "Built a continuous validation engine: cross-file interface graph, data-contract pinning, deterministic autofixes",
                "Open-sourcing the validation core as Aegis (Apache 2.0), launching Fall 2026"
            ]
        },
        {
            date: "Jan 2026 - Jul 2026",
            title: "AI Project Specialist",
            org: "Arikan Group",
            items: [
                "Deployed generative AI pipeline producing 5 studio-angle images from a single reference (Claude extracts product attributes, Gemini generates the shots), eliminating $150K/year photography costs",
                "Built n8n agents that auto-generate PDF product catalogs saving 3 person-months/year",
                "Built ERP data enrichment bot via Google Chat + BigQuery pipeline",
                "Developed AI meeting minutes bot using LangChain + Gemini",
                "Deployed Claude Vision pipeline extracting ~40 watch attributes automatically"
            ]
        },
        {
            date: "Aug 2021 - Dec 2025",
            title: "Product and Quality Manager",
            org: "Gokay Medikal",
            items: [
                "ISO 9001 internal audits, MDR regulatory compliance",
                "Medical device registration on DMO portal",
                "Product training programs and tender management"
            ]
        },
        {
            date: "2016 - 2021",
            title: "B.Sc. Biomedical Engineering",
            org: "Zonguldak Bulent Ecevit University",
            items: [
                "ML-based sleep stage classification (graduation project)",
                "Autonomous UAV systems development, TEKNOFEST 2020 contestant"
            ]
        }
    ],
    projects: [
        {
            featured: true,
            title: "Team-AI: Multi-Agent Code Generation",
            badge: "Andraste Labs",
            description: "8 specialist AI agents powered by Claude API. DAG-based parallel workflow, quality gates, and a continuous validation engine. Now the core product of Andraste Labs; the validation core is open source as Aegis.",
            tags: ["Claude API", "DAG", "Python"],
            links: [
                { text: "Try Team-AI live", url: "https://team-ai.andrastelabs.com" },
                { text: "Validation core on GitHub", url: "https://github.com/andraste-labs/aegis" }
            ]
        },
        {
            featured: false,
            title: "MediConnect: AI Healthcare Platform",
            badge: "2025",
            description: "Full-stack healthcare app: React + TypeScript + FastAPI. Patient dashboard, community with Care Circles, smartwatch sync. 40 automated tests, Docker deployment, role-based access.",
            tags: ["React", "FastAPI", "Docker"],
            links: [
                { text: "View on GitHub", url: "https://github.com/betulaykabaa/MediConnect" }
            ]
        },
        {
            featured: false,
            title: "KAYRA: Emergency Triage System",
            badge: "2025",
            description: "AI-powered patient triage scoring (ESI 1-5). Crisis detection, hospital routing, doctor panel. Flask + SQLAlchemy + WebSocket.",
            tags: ["AI", "Flask", "WebSocket"],
            links: [
                { text: "View on GitHub", url: "https://github.com/betulaykabaa/KAYRA" }
            ]
        },
        {
            featured: false,
            title: "n8n Agent Team: Workflow Automation",
            badge: "2025",
            description: "Claude Code agent that builds n8n workflows via natural language. Multi-project support with credential isolation. Private repository, built for an employer environment.",
            tags: ["Claude", "n8n", "CLI"],
            links: []
        },
        {
            featured: false,
            title: "AI/ML Learning Path",
            badge: "2025",
            description: "39 standalone Python scripts covering statistics, regression, classification, and boosting algorithms. A comprehensive hands-on AI/ML learning repository.",
            tags: ["Python", "ML", "Stats"],
            links: [
                { text: "View on GitHub", url: "https://github.com/betulaykabaa/AI" }
            ]
        }
    ],
    skills: [
        {
            title: "AI & Automation",
            tags: ["Multi-agent systems", "Claude API", "LangChain", "Generative AI", "Gemini Vision", "n8n", "LLM integration", "Prompt engineering"]
        },
        {
            title: "Data & Integration",
            tags: ["BigQuery", "ETL pipelines", "REST APIs", "WebSocket", "Redis", "PostgreSQL"]
        },
        {
            title: "Backend & Programming",
            tags: ["Python (asyncio)", "FastAPI", "JavaScript", "TypeScript", "Docker", "Railway", "CI/CD", "GitHub Actions", "C++", "MATLAB"]
        },
        {
            title: "Quality & Regulatory",
            tags: ["ISO 9001", "ISO 13485", "MDR compliance", "Internal audit"]
        }
    ],
    certifications: [
        { name: "Integrated QMS Quality Engineering", year: "2024" },
        { name: "English C1", year: "2023" },
        { name: "MDR Regulation", year: "2022" },
        { name: "ISO 9001:2015 Internal Auditor", year: "2022" },
        { name: "ISO 13485:2016 Medical Devices QMS", year: "2018" }
    ]
};