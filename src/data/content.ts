import type { SiteContent } from "@/types";

export const content: SiteContent = {
  name: "Aniket Parihar",
  title: "Senior Product Manager",
  tagline: "Senior Product Manager who ships.",
  location: "Berlin, Germany",
  email: "writetoaniketparihar@gmail.com",
  linkedin: "https://www.linkedin.com/in/writetoaniketparihar/",
  summary:
    "Ex-founder and Senior PM with 10+ years in tech. Shipped 8+ products from scratch, including 4 AI-powered tools, impacting 45M+ users across eCommerce, fintech, and B2B SaaS. Hands-on builder who prototypes and ships AI products end-to-end.",
  heroHeadline: ["Senior Product", "Manager.", "Who ships."],

  metrics: [
    {
      value: 45,
      suffix: "M+",
      label: "Users Impacted",
      description: "Across Zalando (30M+ DAUs) and Paytm (100M+ users)",
    },
    {
      value: 2.5,
      prefix: "€",
      suffix: "M+",
      label: "Revenue Driven",
      description: "Direct revenue uplift across CMS and marketplace products",
    },
    {
      value: 160,
      prefix: "$",
      suffix: "K+",
      label: "Costs Saved",
      description: "Saved founders by invalidating concepts before build",
    },
    {
      value: 10,
      suffix: "+",
      label: "Years in Tech",
      description: "8+ years in Product Management across 3 continents",
    },
    {
      value: 8,
      suffix: "+",
      label: "Products Shipped",
      description: "Including 4 AI-powered tools built end-to-end",
    },
    {
      value: 150,
      suffix: "+",
      label: "PMs Mentored",
      description: "Aspiring PMs coached via CareerFoundry and Fiverr",
    },
  ],

  experience: [
    {
      role: "Fractional Senior Product Manager",
      company: "Multiple Startups",
      location: "Berlin",
      period: "2023 — Present",
      description:
        "Product strategy and validation for seed-stage founders and B2B SaaS companies across Europe.",
      type: "fractional",
      bullets: [
        "Owned product strategy and roadmap as sole PM at Placker, a B2B project management platform with 1,000+ paying teams.",
        "Improved user activation at Placker from 16% to 22% (37% lift) by leading discovery (funnel analysis, user interviews) and redesigning the onboarding experience to surface collaborative value faster.",
        "Identified the #1 customer pain point at Placker (20% of inbound) through data analysis and shipped an automated report scheduler, reducing manual reporting by 15-30 min/week for power users.",
        "Saved founders $160K+ in development costs by invalidating 2 startup concepts before build and scoping 1 to successful initial launch across gaming, edtech, and marketplace.",
      ],
    },
    {
      role: "Product Manager",
      company: "Zalando SE",
      location: "Berlin",
      period: "2017 — 2022",
      description:
        "Europe's leading online fashion marketplace. €14.6B+ GMV, 50M+ customers.",
      type: "enterprise",
      bullets: [
        "Owned content management systems for 300+ internal users and 200+ partners, driving €2.5M revenue uplift for 30M+ DAUs, with 15+ engineers, designers, and data analysts.",
        "Drove €1.5M revenue uplift by leading the strategy, roadmap, and execution of an internal CMS for 300+ photographers, retouchers, and copywriters, doubling daily article output.",
        "Generated €1M in revenue by defining the partner content strategy and launching a partner-facing CMS, reducing merchant onboarding from 2 days to 1 day for 200+ merchants.",
        "Shipped an ML-based image tagging model with engineering, achieving 85% accuracy in automatically classifying product images across 2,000+ SKUs.",
        "Reduced image-related return rate by 25% (4% to 3%) by running an A/B test on high-definition product images, improving product accuracy without affecting page load speed.",
      ],
    },
    {
      role: "Associate Product Manager",
      company: "Paytm",
      location: "India",
      period: "2015 — 2017",
      description:
        "India's leading fintech and digital payments platform. 100M+ users, $5B GMV, 5M+ merchants.",
      type: "enterprise",
      bullets: [
        "Owned merchant acquisition and consumer growth on the Paytm marketplace and payments platform, collaborating with 15+ engineering and business teams.",
        "Increased brand sales by 10% by launching dedicated brand stores for 100+ brands, improving visibility and discoverability on the marketplace.",
        "Led the first pilot of Paytm wallet (Apple and Android) integration across 20 Café Coffee Day outlets, driving 10K+ monthly transactions.",
      ],
    },
    {
      role: "Co-Founder",
      company: "Creative Tinsel Pvt. Ltd.",
      location: "India",
      period: "2013 — 2015",
      description:
        "Bootstrapped eCommerce for upcycled gifts. INR 0.5M monthly revenue, 1,000 orders/month.",
      type: "founder",
      bullets: [
        "Built and scaled the platform from scratch, hiring and managing a 4-person team (3 engineers, 1 designer).",
        "Led product, operations, sales, and customer service across the full business lifecycle, driving ~5,000 daily visits and 1,000 monthly sales within 6 months.",
        "Onboarded 50+ artisans, building the full supply chain from sourcing to last-mile delivery.",
      ],
    },
  ],

  portfolio: [
    {
      title: "Zero-to-One Content Platform",
      company: "Zalando SE",
      description: "Built a content management system from scratch for 300 internal users that enabled content production for 45 million daily active users.",
      highlights: ["€2M revenue uplift", "2 days to 12 hours", "1.5x more articles"],
      detail: {
        context: "Zalando's strategy was to double articles on the platform. The existing CMS was a 10-year-old legacy tool used by 300 photographers, retouchers, and copywriters producing content for 45M daily active users.",
        problem: "Monolithic desktop app -buggy, slow, new features took weeks. Could not scale to support the 2x articles target. Users had built workarounds for basic tasks.",
        approach: "\u2022 Wrote a strategy paper on long-term content creation\n\u2022 Aligned stakeholders on one north star: time to go online\n\u2022 Shadowed all three user groups to map pain points\n\u2022 Prioritized and co-created solutions with engineering and design\n\u2022 Rolled out incrementally: photographers first, then retouchers, then copywriters",
        impact: "\u2022 Time to go online: 2 days down to 12 hours\n\u2022 1.5x more articles in year two, on track for 2x target\n\u2022 €2M in additional revenue generated",
      },
    },
    {
      title: "Reducing Image-Related Returns",
      company: "Zalando SE",
      description: "Led a cross-team A/B test across three high-value categories to improve product image quality on Zalando's product detail pages, boosting conversion without impacting page load speed.",
      highlights: ["+18% zoom interactions", "+0.5pp add-to-cart", "1.5% conversion uplift"],
      detail: {
        context: "In 2022, recurring signals across user studies, session data, and return reports revealed that 3-5% of all returns cited \"product looked different from images.\" Session replays showed users zooming multiple times on photos and dropping off without adding to cart, especially in footwear and premium apparel. The root cause was not photography — it was image delivery. Zalando's PDPs served standard-resolution JPEGs optimized for 1x displays that appeared soft or grainy on modern retina and 4K screens.",
        problem: "Simply increasing resolution would have made pages slower, hurting load speed and user experience. We needed to improve perceived image quality and visual trust on PDPs without increasing page load time or data payload — closing the gap between how products looked online and in person.",
        approach: "Led an A/B test across three high-value categories: footwear, premium apparel, and accessories. Coordinated three teams: PDP team (front-end rendering), global database team (image pipeline), and Zalando Fashion Studio (source assets).\n\nUsed WebP, a modern compression format delivering high-resolution images at significantly smaller file sizes than JPEG.\n\n\u2022 Control: standard-resolution JPEG images (existing experience)\n\u2022 Test: 2x-density WebP images served via image CDN with lazy loading and responsive resizing\n\u2022 Ran across desktop and mobile web for two weeks",
        impact: "\u2022 Zoom interactions: +18%\n\u2022 Add-to-cart rate: +0.5 percentage points\n\u2022 Conversion rate: 4.00% → 4.06% (1.5% relative uplift)\n\u2022 LCP (load speed): unchanged at 2.7 seconds\n\u2022 \"Product looked different\" returns: ~10-15% directional reduction",
      },
    },
    {
      title: "Placker Onboarding",
      company: "Placker",
      description: "Redesigned the activation funnel for a B2B project management platform with 1,000+ paying customers, turning solo users into collaborators.",
      highlights: ["25% to 36% activation", "60% drop-off fixed", "One-click invite flow"],
      detail: {
        context: "Joined Placker as the sole PM on an interim basis. Placker is a B2B project management tool (similar to Trello, more features) with 1,000+ paying customers.",
        problem: "Activation rate was 25%, below the 40% industry benchmark. Funnel audit revealed a 60% drop-off between task creation and inviting team members. Users never started the invite -it was hidden in a menu, and they didn't see the collaborative value. Most churned as solo users.",
        approach: "Three changes shipped and A/B tested over 2-3 weeks:\n\n\u2022 Moved \"Add Members\" from a hidden menu onto the board workspace\n\u2022 Added a contextual nudge after first task creation\n\u2022 Replaced multi-step email invite with a one-click invite link\n\nTracked task-to-invite conversion (primary), activation rate, teammates invited, time-to-invite, and D7/D14 retention. Guardrails on task/board creation rates.",
        impact: "Activation improved from 25% to 36% (44% lift). Task-to-invite drop-off significantly reduced. Users who invited a teammate showed 3x higher D14 retention. Zero negative impact on guardrail metrics.",
      },
    },
    {
      title: "Offline Wallet Payments Pilot",
      company: "Paytm",
      description: "Led the first-ever offline integration of Paytm's mobile wallet across Cafe Coffee Day outlets, bridging digital payments with physical retail.",
      highlights: ["10K+ monthly transactions", "20 outlets live", "First offline pilot"],
      detail: {
        context: "Paytm was India's largest digital wallet with 100M+ users, but usage was almost entirely online (recharges, bill payments, eCommerce). The company's next growth lever was offline payments -getting people to pay with their phone at physical stores.",
        problem: "\u2022 No existing infrastructure for offline wallet payments at scale\n\u2022 Merchants had no POS integration with Paytm\n\u2022 Customers had never used a mobile wallet at a physical counter\n\u2022 Trust barrier: both merchants and consumers were skeptical about replacing cash\n\u2022 Needed a proof of concept before committing to a nationwide rollout",
        approach: "\u2022 Selected Cafe Coffee Day as the pilot partner -high footfall, tech-savvy customer base, national brand\n\u2022 Worked with engineering to build wallet integration for both Apple and Android apps\n\u2022 Coordinated with CCD operations to train baristas on accepting wallet payments\n\u2022 Designed the payment flow to be under 10 seconds: scan, confirm, done\n\u2022 Rolled out across 20 outlets in a phased launch, monitoring transaction success rates and customer complaints daily",
        impact: "\u2022 10K+ monthly transactions within the first quarter\n\u2022 Proved the offline payments model, paving the way for Paytm's broader merchant rollout\n\u2022 Transaction success rate above 95% after initial bug fixes\n\u2022 Customer feedback led to UX improvements adopted in the main wallet app",
      },
    },
    {
      title: "Product Strategy & Validation",
      company: "Multiple Startups",
      description: "Product discovery, validation, and roadmap strategy for seed-stage founders across gaming, edtech, and marketplace domains.",
      highlights: ["$160K+ costs saved", "3 concepts validated", "3-week sprints"],
      detail: {
        context: "Fractional PM for multiple seed-stage founders across gaming, edtech, and marketplace domains. Each needed rapid validation before committing engineering resources.",
        problem: "Founders were building on assumptions, not evidence. No structured discovery, no validation framework. High risk of burning runway on the wrong product.",
        approach: "Ran 3-week validation sprints per concept:\n\n\u2022 User interviews, competitive analysis, and market sizing\n\u2022 Rapid prototypes to test core assumptions\n\u2022 Clear go/no-go recommendation with evidence\n\nInvalidated 2 concepts before build, scoped 1 to successful launch.",
        impact: "\u2022 $160K+ in development costs saved\n\u2022 2 bad ideas killed early, 1 scoped to launch\n\u2022 Founders redirected resources to validated opportunities",
      },
    },
  ],

  aiProducts: [
    {
      name: "Claude Spend",
      description:
        "An analytics tool that gives Claude Code users full visibility into their token usage, costs, and session activity through a clean web dashboard.",
      stat: "100+",
      statLabel: "users",
      tech: ["Node.js", "Claude Code"],
      link: "https://github.com/writetoaniketparihar-collab/claude-spend",
    },
    {
      name: "Finance for Product Managers",
      description:
        "A learning tool for product managers to understand finance through real-world product scenarios and decision frameworks.",
      stat: "50+",
      statLabel: "PMs using it",
      tech: ["Claude Code", "AI/LLMs"],
      link: "https://financeforpms.com/",
    },
    {
      name: "Aryabhata",
      description:
        "A Claude Code workflow that helps PMs make better product decisions using structured thinking frameworks and AI-assisted analysis.",
      stat: "10+",
      statLabel: "PMs using it",
      tech: ["Claude Code", "Prompt Engineering"],
    },
  ],

  skills: [
    {
      category: "Product",
      icon: "◈",
      skills: [
        "Product Strategy",
        "Roadmap Planning",
        "0-to-1 Development",
        "Prioritization",
        "Go-to-Market",
        "PMF",
      ],
    },
    {
      category: "Discovery",
      icon: "◎",
      skills: [
        "Customer Interviews",
        "Journey Mapping",
        "Usability Testing",
        "Competitive Analysis",
        "A/B Experimentation",
      ],
    },
    {
      category: "Analytics",
      icon: "◉",
      skills: [
        "KPI Definition",
        "Funnel Optimization",
        "Churn Analysis",
        "SQL",
        "Data Analysis",
      ],
    },
    {
      category: "Tools",
      icon: "◆",
      skills: ["JIRA", "Miro", "Notion", "Google Analytics"],
    },
    {
      category: "AI & Build",
      icon: "◇",
      skills: [
        "LLMs",
        "Prompt Engineering",
        "Context Engineering",
        "Claude Code",
        "N8N",
        "Lovable",
      ],
    },
  ],

  mentorship: [
    { stat: "150+", label: "PMs mentored via CareerFoundry" },
    { stat: "50+", label: "Articles published on LogRocket", link: "https://blog.logrocket.com/author/aniketparihar/" },
    { stat: "50+", label: "PM resumes reviewed on Fiverr" },
    { stat: "4", label: "AI products built and shipped" },
  ],

  education: [
    {
      degree: "Bachelor of Engineering, Computer Science",
      school: "Gujarat University",
      years: "2005 — 2009",
    },
    {
      degree: "German Language Certification (B1)",
      school: "Telc Certified",
      years: "2025",
      note: "Learned from A1 to B1 in Berlin",
    },
  ],
};
