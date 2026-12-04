/**
 * Single source of truth for everything personal on the site.
 * Edit this file to update the home page, experience, resume, contact page and SEO tags.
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
  { value: '80%', label: 'lower data latency', detail: 'Replaced legacy ETL with AWS DMS + Kinesis + Lambda streaming' },
  { value: '40%', label: 'faster analytics reporting', detail: 'Layered lake/warehouse on Lambda, Athena, RDS and Glue' },
  { value: '50%', label: 'better data accessibility', detail: 'dbt + Airflow dimensional / star-schema models' },
  { value: '2×', label: 'AWS certified', detail: 'Solutions Architect and Data Engineer — Associate' },
];

export type Role = {
  org: string;
  title: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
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
    bullets: [
      'Architected dimensional and star-schema models with dbt, Python and Airflow, improving data accessibility for analytics and reporting teams by 50%.',
      'Revamped legacy ETL into real-time processing with AWS DMS, Kinesis and Lambda, cutting data latency by 80%.',
      'Established multi-layered data architectures on Lambda, Athena, RDS and Glue — 40% faster analytics reporting and stronger governance and compliance.',
      'Automated ETL and releases with Git workflows, Docker, Kubernetes and CI/CD, reducing manual intervention and improving reliability.',
      'Optimised SQL behind Power BI and Tableau, reducing query execution times by 20% and speeding up dashboard refreshes.',
      'Run code reviews, resolve data-integrity issues and collaborate across engineering, analytics and clinical stakeholders to land creative, maintainable solutions.',
    ],
    stack: ['AWS Glue', 'Kinesis', 'Lambda', 'DMS', 'Athena', 'Redshift', 'dbt', 'Airflow', 'Docker', 'Kubernetes', 'Power BI', 'Tableau'],
  },
  {
    org: 'Data Sciences Inc.',
    title: 'Data Engineer',
    period: 'Dec 2020 – Apr 2022',
    location: 'Toronto, Canada',
    summary:
      'Built the pipelines behind large-scale political and social analytics for national and provincial campaigns, including the Liberal Party of Canada and Ontario Liberal Party.',
    bullets: [
      'Processed SQL and NoSQL datasets in the warehouse, improving cleaning and processing times by 30% under data-governance policies.',
      'Wrote custom Python automation that cut manual effort by 40% and accelerated data migrations.',
      'Designed cost-efficient cloud pipelines on Lambda, Redshift, Step Functions and EventBridge.',
      'Modernised ETL into near-real-time integration so stakeholders got reporting faster.',
      'Worked with researchers to keep data systems aligned with project objectives, accuracy and analytical standards.',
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
    bullets: [
      'Combined scenario modelling and predictive analytics to assess the effect of global warming on health outcomes.',
      'Managed large, heterogeneous datasets in a MongoDB-backed store for scalable storage and integration.',
      'Cleaned and explored data with Python (Pandas, NumPy, Matplotlib) to feed advanced analysis.',
      'Re-engineered database structures and ETL pipelines, improving processing performance by 50%.',
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'MongoDB', 'ETL'],
  },
];

export const education = [
  { degree: 'BSc, Computer Science', school: 'York University', place: 'Toronto, Canada', period: '2018 – 2020' },
  { degree: 'MSc, Systems Engineering', school: 'Amirkabir University of Technology', place: 'Tehran, Iran', period: '2013 – 2016' },
  { degree: 'BSc, Industrial Engineering', school: 'Amirkabir University of Technology', place: 'Tehran, Iran', period: '2009 – 2013' },
];

export const certifications = [
  { name: 'AWS Certified Solutions Architect', level: 'Associate' },
  { name: 'AWS Certified Data Engineer', level: 'Associate' },
];

export type SkillGroup = { group: string; blurb: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    group: 'Languages',
    blurb: 'Python and SQL first; JavaScript/TypeScript and Java when the job needs them.',
    items: ['Python', 'SQL', 'JavaScript', 'TypeScript', 'Java'],
  },
  {
    group: 'Orchestration & transformation',
    blurb: 'Versioned, tested, observable transformations.',
    items: ['dbt', 'Apache Airflow', 'Apache Spark', 'Hadoop', 'AWS Step Functions', 'EventBridge'],
  },
  {
    group: 'Streaming & ingestion',
    blurb: 'Batch, micro-batch and event-driven ingestion.',
    items: ['Kinesis Data Streams', 'Kinesis Firehose', 'Apache Kafka', 'AWS DMS', 'AWS Glue', 'SQS / SNS'],
  },
  {
    group: 'Storage & warehousing',
    blurb: 'Lakes, lakehouses and warehouses with a clear modelling story.',
    items: ['Amazon S3', 'Redshift', 'Athena', 'Aurora / RDS', 'PostgreSQL', 'MySQL', 'MongoDB', 'DynamoDB', 'Lake Formation'],
  },
  {
    group: 'Data modelling',
    blurb: 'Models that analysts can use without a guide.',
    items: ['Dimensional modelling', 'Star schema', 'Snowflake schema', 'SCD2 / CDC history', 'Data contracts'],
  },
  {
    group: 'Cloud & platform',
    blurb: 'Infrastructure as code, containers and CI/CD.',
    items: ['AWS (SA + Data Eng.)', 'CloudFormation', 'Terraform', 'Docker', 'Kubernetes', 'ECS Fargate', 'API Gateway', 'CloudFront', 'Route 53', 'Jenkins', 'CodePipeline', 'Git / GitHub'],
  },
  {
    group: 'BI & analytics',
    blurb: 'Closing the loop with the people who read the numbers.',
    items: ['Power BI', 'Tableau', 'QuickSight', 'Metabase', 'KPI & dashboard design'],
  },
  {
    group: 'APIs & applied AI',
    blurb: 'Serving data products and adding ML/LLM steps to pipelines.',
    items: ['FastAPI', 'SQLAlchemy', 'Alembic', 'Pydantic', 'Gemini classification', 'SageMaker', 'scikit-learn'],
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
