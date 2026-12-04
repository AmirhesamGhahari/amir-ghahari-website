/**
 * Single source of truth for everything personal on the site.
 * Edit this file to update the home page, experience, about, resume, contact page and SEO tags.
 *
 * Rule of thumb: numbers come from the CV or the project repos. Everything else is described, not quantified.
 */

export const profile = {
  name: 'Amirhesam Ghahari',
  shortName: 'Amir',
  headline: 'Data Engineering Team Lead',
  headline2: 'Data Solutions Engineer',
  location: 'Toronto, Canada',
  site: 'https://amir-ghahari.ca',

  // The email is assembled in the browser (see Base.astro) so it is not sitting in the HTML for scrapers.
  email: 'ahesam.ghahari@gmail.com',
  linkedin: 'https://www.linkedin.com/in/amirhesam-ghahari/',
  github: 'https://github.com/AmirhesamGhahari',
  // Paste a Calendly / Cal.com / Google Appointments URL here to turn on the "Book a call" buttons.
  booking: '',
  // Phone is intentionally NOT published on the site.

  tagline:
    'I design and run cloud-native data platforms on AWS — batch and real-time — and lead the engineers who build them.',

  summary:
    'Senior data engineer turned team lead with 7+ years across healthcare, research and analytics. I sit between the backend teams that produce data and the analysts and clinicians who depend on it — turning messy sources into governed, fast, trustworthy platforms.',

  // Career start used to keep "years of experience" correct without editing the site every year.
  careerStart: new Date('2019-09-01'),
};

export const yearsOfExperience = () => {
  const ms = Date.now() - profile.careerStart.getTime();
  return Math.floor(ms / (365.25 * 24 * 3600 * 1000));
};

export const impact = [
  { value: '95%', label: 'lower data latency', detail: 'Replaced legacy ETL with AWS DMS + Kinesis + Lambda streaming' },
  { value: '60%', label: 'faster analytics reporting', detail: 'Layered lake/warehouse on Lambda, Athena, RDS and Glue' },
  { value: '50%', label: 'better data accessibility', detail: 'dbt + Airflow dimensional / star-schema models' },
  { value: '4×', label: 'AWS certified', detail: 'Data Engineer, Solutions Architect, Developer and AI engineering' },
];

/** What I bring to a data organisation — the "capabilities" view recruiters and hiring managers scan for. */
export type Capability = { title: string; body: string; tags: string[] };

export const capabilities: Capability[] = [
  {
    title: 'Data platform architecture',
    body: 'Lakes, lakehouses and warehouses with clear layers (raw → curated → serving), so one governed foundation replaces a pile of point-to-point extracts.',
    tags: ['S3', 'Glue', 'Athena', 'Redshift', 'Lake Formation'],
  },
  {
    title: 'Real-time & event-driven pipelines',
    body: 'Change-data-capture and event streams that cut latency and keep working when parts fail — built on managed AWS services rather than servers to babysit.',
    tags: ['DMS', 'Kinesis', 'Lambda', 'SQS / SNS', 'EventBridge'],
  },
  {
    title: 'Modelling & transformation',
    body: 'Dimensional and star-schema models with tested, version-controlled SQL, orchestrated end to end — models analysts can use without a guide.',
    tags: ['dbt', 'Airflow', 'Star schema', 'SCD2'],
  },
  {
    title: 'Data quality & governance',
    body: 'Automated tests, data contracts, access controls and monitoring that make the numbers trustworthy and keep sensitive healthcare data compliant.',
    tags: ['dbt tests', 'Contracts', 'IAM', 'CloudWatch'],
  },
  {
    title: 'Cost & performance engineering',
    body: 'Rightsizing, query tuning and storage design so a platform gets cheaper and faster as it grows instead of the other way round.',
    tags: ['Cost Explorer', 'Rightsizing', 'SQL tuning', 'Partitioning'],
  },
  {
    title: 'Migration & modernisation',
    body: 'Moving legacy pipelines (batch ETL, Ruby scripts) onto maintainable Python and streaming architectures without losing trust in the data.',
    tags: ['Python', 'Ruby → Python', 'Batch → streaming'],
  },
  {
    title: 'DevOps for data',
    body: 'Infrastructure as code, containers and CI/CD for pipelines — and the same discipline for BI content, such as Metabase versioned in Git.',
    tags: ['Terraform', 'CloudFormation', 'Docker', 'Kubernetes', 'CI/CD', 'Git'],
  },
  {
    title: 'Technical leadership',
    body: 'Architecture standards, thoughtful code review, mentoring and a clear line between engineering trade-offs and business priorities.',
    tags: ['Code review', 'Mentoring', 'Roadmaps', 'Stakeholders'],
  },
];

/** The engineering principles I apply on every platform. */
export const principles = [
  { title: 'Idempotent by default', body: 'Every job can be re-run safely — backfills and retries are routine, not incidents.' },
  { title: 'Model for the reader', body: 'Design tables around business questions, not source-system quirks.' },
  { title: 'Contracts before code', body: 'Agree the shape of the data with producers first; changes then become reviews, not surprises.' },
  { title: 'Observable or not shipped', body: 'Freshness, volume and quality checks with alerts that reach a person who can act.' },
  { title: 'Cost is a feature', body: 'Right-size, partition and expire data deliberately; measure cost per workload.' },
  { title: 'Boring on-call', body: 'Managed services, small blast radius and runbooks — so nights and weekends stay quiet.' },
];

export type Highlight = { value: string; label: string };

export type Role = {
  org: string;
  title: string;
  period: string;
  location: string;
  summary: string;
  /** Headline numbers from the CV for this role. */
  highlights: Highlight[];
  bullets: string[];
  /** Responsibilities / scope that are true of the role but not tied to a number. */
  scope?: string[];
  stack: string[];
  current?: boolean;
};

export const experience: Role[] = [
  {
    org: 'TELUS Health',
    title: 'Senior Data Engineer',
    period: 'Apr 2022 – Present',
    location: 'Toronto, Canada',
    current: true,
    summary:
      'Lead the architecture, delivery and optimisation of enterprise-scale, cloud-native data platforms behind healthcare analytics and reporting.',
    highlights: [
      { value: '95%', label: 'lower data latency' },
      { value: '60%', label: 'faster analytics reporting' },
      { value: '50%', label: 'better data accessibility' },
      { value: '20%', label: 'faster BI queries' },
    ],
    bullets: [
      'Architected dimensional and star-schema models with dbt, Python and Airflow, improving data accessibility for analytics and reporting teams by 50%.',
      'Revamped legacy ETL into real-time processing with AWS DMS, Kinesis and Lambda, cutting data latency by 95%.',
      'Established multi-layered data architectures on Lambda, Athena, RDS and Glue — 60% faster analytics reporting and stronger governance and compliance.',
      'Designed and shipped event-based, real-time pipelines across many data domains, using the same reusable patterns for ingestion, retries and monitoring.',
      'Migrated legacy Ruby data pipelines to Python as part of the wider ETL modernisation, so they are testable, containerised and deployed through CI/CD.',
      'Reviewed AWS usage and rightsized data infrastructure to reduce cost without hurting reliability or performance.',
      'Put Metabase content under version control with Git sync, so dashboards and questions are reviewed and promoted like code.',
      'Automated ETL and releases with Git workflows, Docker, Kubernetes and CI/CD, reducing manual intervention and improving reliability.',
      'Optimised SQL behind Power BI and Tableau, reducing query execution times by 20% and speeding up dashboard refreshes.',
      'Run code reviews, resolve data-integrity issues and collaborate across engineering, analytics and clinical stakeholders to land creative, maintainable solutions.',
    ],
    scope: [
      'Technical direction for data pipelines, models and platform standards',
      'Code review and mentoring across the data engineering team',
      'Partnering with analytics, product and clinical stakeholders on priorities and trade-offs',
      'Operational ownership: monitoring, incident follow-up and data-quality fixes',
    ],
    stack: ['AWS Glue', 'Kinesis', 'Lambda', 'DMS', 'Athena', 'Redshift', 'RDS', 'dbt', 'Airflow', 'Python', 'Docker', 'Kubernetes', 'Metabase', 'Power BI', 'Tableau'],
  },
  {
    org: 'Data Sciences Inc.',
    title: 'Data Engineer',
    period: 'Dec 2020 – Apr 2022',
    location: 'Toronto, Canada',
    summary:
      'Built the pipelines behind large-scale political and social analytics for national and provincial campaigns, including the Liberal Party of Canada and Ontario Liberal Party.',
    highlights: [
      { value: '30%', label: 'faster data cleaning & processing' },
      { value: '40%', label: 'less manual effort' },
    ],
    bullets: [
      'Processed SQL and NoSQL datasets in the warehouse, improving cleaning and processing times by 30% under data-governance policies.',
      'Wrote custom Python automation that cut manual effort by 40% and accelerated data migrations.',
      'Designed cost-efficient cloud pipelines on Lambda, Redshift, Step Functions and EventBridge.',
      'Modernised ETL into near-real-time integration so stakeholders got reporting faster.',
      'Worked with researchers to keep data systems aligned with project objectives, accuracy and analytical standards.',
    ],
    scope: [
      'Data pipelines for time-sensitive national and provincial campaign analytics',
      'Working under strict data-governance and privacy policies',
    ],
    stack: ['Python', 'SQL', 'Redshift', 'Lambda', 'Step Functions', 'EventBridge', 'NoSQL'],
  },
  {
    org: 'Dahdaleh Institute for Global Health Research',
    title: 'Health Project Data Engineer',
    period: 'Sep 2019 – Sep 2020',
    location: 'Toronto, Canada',
    summary:
      'Launched a decision-support system that models the health impacts of climate change for research and policy.',
    highlights: [{ value: '50%', label: 'faster processing after ETL redesign' }],
    bullets: [
      'Combined scenario modelling and predictive analytics to assess the effect of global warming on health outcomes.',
      'Managed large, heterogeneous datasets in a MongoDB-backed store for scalable storage and integration.',
      'Cleaned and explored data with Python (Pandas, NumPy, Matplotlib) to feed advanced analysis.',
      'Re-engineered database structures and ETL pipelines, improving processing performance by 50%.',
    ],
    scope: ['Research data engineering for a university global-health institute'],
    stack: ['Python', 'Pandas', 'NumPy', 'MongoDB', 'ETL'],
  },
];

export const education = [
  { degree: 'BSc, Computer Science', school: 'York University', place: 'Toronto, Canada', period: '2018 – 2020' },
  { degree: 'MSc, Systems Engineering', school: 'Amirkabir University of Technology', place: 'Tehran, Iran', period: '2013 – 2016' },
  { degree: 'BSc, Industrial Engineering', school: 'Amirkabir University of Technology', place: 'Tehran, Iran', period: '2009 – 2013' },
];

export type Certification = {
  name: string;
  issuer: string;
  level: string;
  /** "earned" = held today. "roadmap" = planned next; shown separately and never presented as earned. */
  status: 'earned' | 'roadmap';
  why?: string;
};

export const certifications: Certification[] = [
  { name: 'AWS Certified Data Engineer', issuer: 'Amazon Web Services', level: 'Associate', status: 'earned', why: 'Ingestion, transformation, storage and governance on AWS' },
  { name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', level: 'Associate', status: 'earned', why: 'Designing secure, resilient, cost-aware architectures' },
  { name: 'AWS Certified Developer', issuer: 'Amazon Web Services', level: 'Associate', status: 'earned', why: 'Building and deploying cloud-native applications and pipelines' },
  { name: 'AWS AI Engineering Certification', issuer: 'Amazon Web Services', level: 'Certification', status: 'earned', why: 'Applying AI/ML services within data platforms' },
  { name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', level: 'Professional', status: 'roadmap', why: 'Multi-account, large-scale and migration architecture' },
  { name: 'dbt Analytics Engineering Certification', issuer: 'dbt Labs', level: 'Certification', status: 'roadmap', why: 'Formalising a core day-to-day tool' },
  { name: 'HashiCorp Certified: Terraform Associate', issuer: 'HashiCorp', level: 'Associate', status: 'roadmap', why: 'Infrastructure as code beyond CloudFormation' },
  { name: 'Certified Kubernetes Administrator (CKA)', issuer: 'CNCF', level: 'Professional', status: 'roadmap', why: 'Running data workloads on Kubernetes' },
  { name: 'Databricks Certified Data Engineer', issuer: 'Databricks', level: 'Associate', status: 'roadmap', why: 'Lakehouse and Spark-based platforms' },
];

export const earnedCertifications = certifications.filter((c) => c.status === 'earned');
export const roadmapCertifications = certifications.filter((c) => c.status === 'roadmap');

export type SkillGroup = { group: string; blurb: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    group: 'Languages',
    blurb: 'Python and SQL first; others when the job needs them.',
    items: ['Python', 'SQL', 'Ruby (legacy migration)', 'JavaScript', 'TypeScript', 'Java'],
  },
  {
    group: 'Orchestration & transformation',
    blurb: 'Versioned, tested, observable transformations.',
    items: ['dbt', 'Apache Airflow', 'Apache Spark', 'Hadoop', 'AWS Step Functions', 'EventBridge'],
  },
  {
    group: 'Streaming & ingestion',
    blurb: 'Batch, micro-batch, CDC and event-driven ingestion.',
    items: ['Kinesis Data Streams', 'Kinesis Firehose', 'Apache Kafka', 'AWS DMS (CDC)', 'AWS Glue', 'SQS / SNS'],
  },
  {
    group: 'Storage & warehousing',
    blurb: 'Lakes, lakehouses and warehouses with a clear modelling story.',
    items: ['Amazon S3', 'Redshift', 'Athena', 'Aurora / RDS', 'PostgreSQL', 'MySQL', 'MongoDB', 'DynamoDB', 'OpenSearch', 'Lake Formation'],
  },
  {
    group: 'Data modelling',
    blurb: 'Models that analysts can use without a guide.',
    items: ['Dimensional modelling', 'Star schema', 'Snowflake schema', 'SCD2 / CDC history', 'Data contracts'],
  },
  {
    group: 'Cloud & platform',
    blurb: 'Infrastructure as code, containers and CI/CD.',
    items: ['AWS (4× certified)', 'CloudFormation', 'Terraform', 'Docker', 'Kubernetes', 'ECS Fargate', 'EC2', 'API Gateway', 'CloudFront', 'Route 53', 'IAM', 'CloudWatch', 'Jenkins', 'CodePipeline', 'Git / GitHub'],
  },
  {
    group: 'BI & analytics',
    blurb: 'Closing the loop with the people who read the numbers.',
    items: ['Power BI', 'Tableau', 'QuickSight', 'Metabase (Git-synced)', 'KPI & dashboard design'],
  },
  {
    group: 'APIs & applied AI',
    blurb: 'Serving data products and adding ML/LLM steps to pipelines.',
    items: ['FastAPI', 'SQLAlchemy', 'Alembic', 'Pydantic', 'Gemini classification', 'SageMaker', 'Rekognition', 'scikit-learn'],
  },
  {
    group: 'Practices & disciplines',
    blurb: 'The habits that make platforms dependable.',
    items: ['Data quality testing', 'Observability & alerting', 'Data governance', 'Cost optimisation (FinOps)', 'SQL performance tuning', 'Least-privilege security', 'Incremental loads & backfills', 'Migration & modernisation', 'Code review', 'Technical leadership'],
  },
];

export const leadership = [
  {
    title: 'Architecture & standards',
    body: 'Set the modelling conventions, layering rules and review checklist so every pipeline looks familiar to the next engineer who opens it.',
  },
  {
    title: 'Code review & mentoring',
    body: 'Reviews are where teams learn. I review for correctness, data integrity and operability — and explain the "why" behind every comment.',
  },
  {
    title: 'Bridge to the business',
    body: 'I translate between backend teams that emit data and analysts, researchers and clinicians who consume it, so priorities and trade-offs are explicit.',
  },
  {
    title: 'Reliability by default',
    body: 'Idempotent jobs, automated deployments, monitoring and alerting — so the on-call experience is boring and the data stays trusted.',
  },
];

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/experience/', label: 'Experience' },
  { href: '/projects/', label: 'Projects' },
  { href: '/notes/', label: 'Notes' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];
