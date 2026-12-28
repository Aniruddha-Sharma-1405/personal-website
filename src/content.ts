export type Role = {
  title: string;
  org: string;
  when: string;
  bullets: string[];
  stack: string;
};

export type WorkItem = {
  id: string;
  title: string;
  summary: string;
  tags: string[];
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type EducationItem = {
  title: string;
  org: string;
  when: string;
};

export type ContactField = {
  id: string;
  label: string;
  value: string;
  href?: string;
};

export const content = {
  meta: {
    siteTitle: "Aniruddha Sharma — Software Engineer",
    description:
      "Experienced Software Engineer at Amdocs. Java and Spring Boot billing services at 50M+ transactions a month, under 100ms P99.",
    footerNote: "Software Engineer · Pune, MH"
  },
  person: {
    name: "Aniruddha Sharma",
    firstName: "Aniruddha",
    lastName: "Sharma",
    role: "Experienced Software Engineer",
    eyebrow: "Experienced Software Engineer · Amdocs · Pune",
    location: "Pune, MH"
  },
  hero: {
    headline: "I ship billing systems that stay fast at telecom scale.",
    lede:
      "Java and Spring Boot engineer with 3+ years at Amdocs. I design the services, the Kafka pipelines, and the Kubernetes delivery behind production billing.",
    proof: [
      { value: "50M+", label: "Transactions a month" },
      { value: "<100ms", label: "P99 latency" },
      { value: "30 → 5", label: "Minutes to deploy" },
      { value: "3+", label: "Years in production" }
    ]
  },
  about: {
    kicker: "01 — Profile",
    heading: "An engineer who",
    headingAccent: "ships",
    paragraphs: [
      "I build the billing path other teams depend on. At Amdocs that means Spring Boot microservices, a Couchbase schema written for high throughput, and Kafka workflows that move 100K+ events a day.",
      "The work is measured in production. Core services handle 50M+ transactions a month under 100ms P99. Deployments that once took 30 minutes now take 5, with 20+ zero-downtime releases a day. I also write the low-level designs, sit in architecture reviews, and mentor the engineers who will own the next change."
    ],
    stats: [
      { value: "50M+", label: "Monthly billing transactions" },
      { value: "<100ms", label: "P99 on core services" },
      { value: "60%", label: "Less time writing SQL" },
      { value: "8+", label: "Features shipped with my squad" }
    ],
    cardKicker: "Currently",
    cardTitle: "Experienced Software Engineer",
    cardOrg: "Amdocs, Pune",
    cardPoints: [
      "Java and Spring Boot services",
      "Kafka, Couchbase, and Kubernetes",
      "Design reviews and mentoring"
    ]
  },
  experience: {
    kicker: "03 — Career",
    heading: "What I have",
    headingAccent: "owned",
    intro: "Two roles at Amdocs, from building the core billing services to leading design, delivery, and the engineers around them.",
    items: [
      {
        title: "Experienced Software Engineer",
        org: "Amdocs, Pune, MH",
        when: "July 2025 – Present",
        bullets: [
          "Led the refactor of the core billing microservices, removing duplicated logic and applying SOLID so later features shipped with fewer production defects.",
          "Wrote low-level designs for 4+ features and joined high-level design reviews with solution architects on systems handling 1M+ daily transactions.",
          "Mentored 2 junior engineers through code reviews and technical guidance.",
          "Shipped a production LangGraph agent that turns natural-language questions into SQL++. It serves 10K+ queries a day at 92% accuracy, keeps multi-turn memory, and cut manual SQL writing time by 60%."
        ],
        stack: "Java, Spring Boot, Kafka, Couchbase, Kubernetes, Argo CD, Python, LangGraph, AWS AgentCore"
      },
      {
        title: "Software Engineer",
        org: "Amdocs, Pune, MH",
        when: "Aug 2023 – July 2025",
        bullets: [
          "Architected Spring Boot microservices that handle 50M+ monthly billing transactions at under 100ms P99, and designed the Couchbase schema those operations run on.",
          "Built the Kafka event pipeline that carries billing workflows at 100K+ events a day.",
          "Established CI/CD with Jenkins, Docker, Kubernetes, and Helm, cutting deployment time from 30 minutes to 5 minutes and running 20+ zero-downtime deployments a day.",
          "Led a 4-engineer squad that shipped 8+ billing features, with project tracking and daily standups."
        ],
        stack: "Java, Spring Boot, Kafka, Couchbase, React, Kubernetes, Docker, Maven, Nexus, Helm"
      }
    ] satisfies Role[]
  },
  work: {
    kicker: "04 — Work",
    heading: "Proof from",
    headingAccent: "production",
    intro: "Four pieces of work that had to stay correct under load. Each one is drawn from the Amdocs billing platform.",
    items: [
      {
        id: "billing-microservices",
        title: "Billing microservices",
        summary:
          "The services behind monthly billing. Spring Boot microservices carry 50M+ transactions a month at under 100ms P99, on a Couchbase schema designed for that throughput.",
        tags: ["Spring Boot", "Couchbase", "Microservices"]
      },
      {
        id: "kafka-pipeline",
        title: "Kafka billing pipeline",
        summary:
          "The event path for billing workflows. Kafka moves 100K+ events a day so the services can process work as it arrives, without coupling every step to a single request.",
        tags: ["Kafka", "Java", "Event-driven"]
      },
      {
        id: "langgraph-agent",
        title: "LangGraph SQL agent",
        summary:
          "A production assistant for billing data. It turns a natural-language question into SQL++, serves 10K+ queries a day at 92% accuracy, and cut manual SQL writing time by 60%.",
        tags: ["LangGraph", "Python", "SQL++"]
      },
      {
        id: "delivery-pipeline",
        title: "Kubernetes delivery",
        summary:
          "The path from commit to production. Jenkins, Docker, Kubernetes, and Helm cut deployment time from 30 minutes to 5, and the team runs 20+ zero-downtime deployments a day.",
        tags: ["Jenkins", "Docker", "Kubernetes", "Helm"]
      }
    ] satisfies WorkItem[]
  },
  skills: {
    kicker: "02 — Expertise",
    heading: "The stack I",
    headingAccent: "use",
    intro: "Select a skill to see the roles and production work that use it.",
    groups: [
      { label: "Languages", items: ["Java", "Python", "JavaScript", "React"] },
      { label: "Backend", items: ["Spring Boot", "LangGraph", "AWS AgentCore"] },
      { label: "Messaging", items: ["Kafka"] },
      { label: "Databases", items: ["Couchbase"] },
      { label: "DevOps", items: ["Kubernetes", "Docker", "Jenkins", "Argo CD", "Helm", "Maven", "Nexus"] },
      { label: "System design", items: ["Microservices", "Event-driven architecture", "Distributed systems"] }
    ] satisfies SkillGroup[]
  },
  education: {
    kicker: "05 — Education",
    heading: "Where the",
    headingAccent: "foundation is",
    items: [
      {
        title: "B.Tech, Computer Science and Engineering",
        org: "Vellore Institute of Technology, Vellore",
        when: "June 2019 – Apr 2023"
      }
    ] satisfies EducationItem[]
  },
  achievements: {
    kicker: "06 — Recognition",
    heading: "Built under",
    headingAccent: "pressure",
    items: [
      "Runner-up, Amdocs India AWS Days Hackathon 2024, for an AWS microservices build.",
      "Winner, Kotak REIGN Hackathon 2023, for an AI banking chatbot.",
      "Top 30 finalist, Deloitte CyberKshetra Hackathon 2023."
    ]
  },
  contact: {
    kicker: "07 — Contact",
    heading: "Let’s talk about",
    headingAccent: "the work.",
    intro: "Based in Pune. If you need an engineer who has already shipped billing systems at this scale, write to me.",
    fields: [
      {
        id: "email",
        label: "Email",
        value: "aniruddha.sharma.official@gmail.com",
        href: "mailto:aniruddha.sharma.official@gmail.com"
      },
      {
        id: "phone",
        label: "Phone",
        value: "(+91) 9361036450",
        href: "tel:+919361036450"
      },
      {
        id: "location",
        label: "Location",
        value: "Pune, MH"
      },
      {
        id: "github",
        label: "GitHub",
        value: "github.com/Aniruddha-Sharma-1405",
        href: "https://github.com/Aniruddha-Sharma-1405"
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        value: "linkedin.com/in/aniruddha-sharma-85525a1a1",
        href: "https://linkedin.com/in/aniruddha-sharma-85525a1a1"
      }
    ] satisfies ContactField[]
  },
  resume: {
    filename: "resume.pdf",
    downloadLabel: "Download resume",
    heading: "The full record",
    note: "Download the resume for the same roles, metrics, and stack in one PDF."
  },
  nav: [
    { href: "#about", label: "Profile" },
    { href: "#skills", label: "Stack" },
    { href: "#experience", label: "Experience" },
    { href: "#work", label: "Work" },
    { href: "#achievements", label: "Awards" },
    { href: "#contact", label: "Contact" }
  ]
} as const;

export const resumeHref = `${import.meta.env.BASE_URL}${content.resume.filename}`;

export function searchText(parts: Array<string | undefined>): string {
  return parts.filter(Boolean).join(" ").toLowerCase();
}

export function mentionsSkill(haystack: string, skill: string): boolean {
  const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").toLowerCase();
  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(haystack);
}
