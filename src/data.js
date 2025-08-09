export const PROFILE = {
  name: "Puneet Tandon",
  title: "Software Development Engineer III",
  tagline: "7+ years building scalable, fault‑tolerant systems across Compliance, Payments, and Marketing.",
  location: "Bengaluru, India",
  email: "puneettandon.pro@gmail.com",
  phone: "+91 90349 10416",
  linkedin: "https://www.linkedin.com/in/puneet-tandon/",
  github: "https://github.com/puneettandon/",
  resume: "Resume-Puneet-Tandon-SDE3-7yrs.pdf"
};

export const SKILLS = [
  "Java","Spring Boot","Kafka","AWS","MongoDB","Elasticsearch","Redis","Microservices","System Design",
  "GraphQL","DynamoDB","Kinesis","Quartz","Hazelcast","Lucene","Docker","Kubernetes"
];

export const EXPERIENCE = [
  {
    role: "Software Development Engineer III",
    company: "Smarsh",
    period: "Jan 2023 – Jun 2025",
    bullets: [
      "Orchestrated a supervision service processing millions of communications daily",
      "Executed Kafka bulk writes with fault-tolerant retries; reduced queue execution time from 12 → 3 hours",
      "Engineered a Lucene-based query framework + precise highlighting for docs up to 50MB",
      "Architected disposition microservice; cut storage costs by ~30%",
      "Developed Echo Cancellation; reduced manual review by ~20%"
    ]
  },
  {
    role: "Software Development Engineer II",
    company: "CJ Affiliate",
    period: "Dec 2020 – Jan 2023",
    bullets: [
      "Designed high-throughput GraphQL Product Mutation API (<=5s latency)",
      "Built export pipeline for 100k+ products using Quartz Job scheduling",
      "Automated deployments via AWS CloudFormation; ensured 100% consistency",
      "Used Lambda, DynamoDB, Kinesis for scalable ingestion"
    ]
  },
  {
    role: "Software Development Engineer I",
    company: "Conduent",
    period: "Sep 2017 – Dec 2020",
    bullets: [
      "Developed RESTful APIs for Way2Go with Spring Boot; PCI DSS/ISO 8583 compliant",
      "Built Angular 2 frontends; contributed across full SDLC"
    ]
  }
];

export const PROJECTS = [
  {
    name: "Animal Welfare Tracker (Hackathon)",
    summary: "Built in 48 hours — track rescue cases, adoption, donation; report stray sightings with map-based intake.",
    stack: ["React","Spring Boot","MongoDB","AWS"],
    link: "https://github.com/puneettandon/animal-welfare-tracker/"
  },
  {
    name: "Disposition Microservice",
    summary: "Automates identification and deletion of expired/eligible records with auditability and safe rollout. ~30% storage cost reduction.",
    stack: ["Java","Spring Boot","MongoDB","OpenSearch/Elasticsearch","Kafka","AWS"],
    link: "#"
  },
  {
    name: "Bulk Close for Deduplicated Docs",
    summary: "Batch close thousands of deduped documents with idempotent operations, progress tracking, and failure retries.",
    stack: ["Java","Spring Boot","Kafka","MongoDB","Redis"],
    link: "#"
  },
  {
    name: "Supervision Filter + Dedup & Bulk Kafka Write",
    summary: "High-throughput supervision pipeline: filter, dedup cache, and Kafka bulk producer; cut queue time ~12h → ~3h.",
    stack: ["Kafka","Spring Boot","MongoDB","Redis","OpenSearch"],
    link: "#"
  },
  {
    name: "Lucene Hit‑Highlighting Engine",
    summary: "Custom AST → SpanNear/regex queries, per-request in-memory index; 200ms–3s highlighting on 50MB docs.",
    stack: ["Java","Lucene","OpenSearch/Elasticsearch"],
    link: "#"
  },
  {
    name: "GraphQL Product Mutation API",
    summary: "Near-real-time advertiser catalog mutations with reliable exports and IaC-first deployment.",
    stack: ["Java","Spring Boot","GraphQL","AWS","Quartz"],
    link: "#"
  }
];

// Articles metadata (content files in /src/articles/content/*.md imported as raw)
import a1 from './articles/content/why-bulk-kafka-write-cut-queue-time.md?raw';
import a2 from './articles/content/lucene-highlighting-internals.md?raw';

export const ARTICLES = [
  {
    slug: "why-bulk-kafka-write-cut-queue-time",
    title: "Why Bulk Kafka Write Cut My Queue Execution Time by ~70%",
    date: "2025-08-09",
    tags: ["Kafka","Throughput","Idempotency","Backpressure"],
    summary: "A practical breakdown of batching, linger.ms, acks, retries, and idempotent producers in a real supervision pipeline.",
    content: a1
  },
  {
    slug: "lucene-highlighting-internals",
    title: "Deep Dive: Lucene Highlighting with SpanNear & Regex",
    date: "2025-08-08",
    tags: ["Lucene","Elasticsearch","Search"],
    summary: "How an AST translates into Span queries, and why per-request in-memory indexing made our highlighting precise and fast.",
    content: a2
  }
];
