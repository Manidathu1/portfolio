export const highlights = [
  "I build banking pipelines that process over 8 million transactions a day across 12+ source systems.",
  "I migrated 15 critical pipelines to Snowflake and improved query performance by 65%.",
  "I cut batch processing time from 2½ hours to 35 minutes by tuning PL/SQL procedures and indexes.",
  "I reduced manual audit work by 40% with automated alerts for data quality issues.",
  "I built Power BI dashboards to track 20+ KPIs and helped reduce SLA breaches by 20%.",
];
export const profile = {
  name: "Manidathu Andriyala",
  role: "Data Engineer",
  company: "C5i",
  location: "Hyderabad, India",
  email: "manidathua@gmail.com",
  phone: "+91 9618594639",
  github: "https://github.com/Manidathu1",
  linkedin: "https://www.linkedin.com/in/manidathu/",
  resume: "./Manidathu-Andriyala.pdf",
  about: [
    "Whenever I see a number on a dashboard, I want to know how it got there. Which transactions went into it? What happened to the ones that didn’t make it through? Following those questions back to the source is what drew me to data engineering.",
    "Since July 2024, I’ve been building pipelines at C5i for banks in the UAE and Saudi Arabia. I enjoy figuring out how different systems fit together and finding simpler ways to move data between them.",
    "I have a habit of turning five-minute questions into hours of exploration. Lately, I’ve been digging into cloud infrastructure, distributed systems and how AI can help with data engineering. Sometimes I build something just to see how it works.",
  ],
  certifications: [{ name: "Microsoft Certified: Fabric Data Engineer Associate",
  issued: "October 2026"},{ name: "Microsoft Certified: Power BI Data Analyst Associate", issued: "December 2024"}],
  degree: "B.Tech in Computer Science",
  school: "Lovely Professional University, Jalandhar",
  years: "2020 – 2024",
};
export const work = [
  {
    title: "Data Engineer",
    company: "C5i",
    dates: "Jul 2024 – Present",
    place: "Bengaluru",
    points: [
      [
        "25+ pipelines",
        "I built incremental loads and reusable transformations in Informatica and SSIS. Source-to-target checks helped maintain 99.5% data accuracy.",
      ],
      [
        "65% faster queries",
        "I migrated 15 critical pipelines from Oracle and Teradata to Snowflake. Tuning PL/SQL procedures and indexes also cut batch time from 2½ hours to 35 minutes.",
      ],
      [
        "35% less audit prep",
        "I mapped data lineage in EDC and Axon and managed retention for over 180 assets. Automated quality alerts cut manual audit work by 40%.",
      ],
    ],
  },
  {
    title: "Data Science Intern",
    company: "upGrad Campus",
    dates: "Jan – May 2024",
    place: "Remote",
    points: [
      [
        "Weather forecasting",
        "I prepared weather observations with Pandas and NumPy, explored patterns in the data and trained gradient boosting models in Python.",
      ],
    ],
  },
];
export const cases = [
  {
    title: "Banking transactions lakehouse",
    tech: "Databricks · PySpark · Delta Lake · Unity Catalog",
    intro:
      "I built a test dataset of 2,025 transactions with duplicates, missing amounts and three date formats. The challenge was to calculate revenue while keeping every rejected row traceable.",
    url: profile.github + "/banking-transactions-lakehouse",
    steps: [
      [
        "Bronze",
        "Load transaction, customer and product CSVs into Delta unchanged. Record the source file and ingestion time so each row can be traced.",
      ],
      [
        "Silver",
        "Parse three date formats, standardise statuses and deduplicate by business key with ROW_NUMBER(). Send invalid rows to a quarantine table for review.",
      ],
      [
        "Gold",
        "Calculate daily revenue, sales by city and segment, and top products. Assertions flag nulls, duplicate keys, invalid values and implausible dates.",
      ],
    ],
  },
  {
    title: "Consumer goods sales pipeline",
    tech: "AWS S3 · Databricks · Unity Catalog",
    intro:
      "Sales, pricing, product and customer records came from separate systems. I brought them into one model for sales analysis.",
    steps: [
      [
        "Bronze",
        "Land source data in Amazon S3 and load historical records and incremental updates into Delta Lake.",
      ],
      [
        "Silver",
        "Run dependent notebooks with Databricks Workflows. PySpark standardises schemas and cleans the source records.",
      ],
      [
        "Gold",
        "Model facts and dimensions, govern access in Unity Catalog and serve the tables to AI/BI dashboards and Genie.",
      ],
    ],
  },
];
export const tools = [
  ["Ingestion", "PowerCenter, IICS, SSIS, AWS S3"],
  ["Processing", "Python, SQL, PySpark, Apache Spark, Bash"],
  [
    "Storage & modelling",
    "Snowflake, Delta Lake, Oracle, Teradata, SQL Server, SCD Types 1 & 2",
  ],
  ["Orchestration", "Databricks Workflows, Apache Airflow, Cron"],
  ["Governance", "Unity Catalog, Informatica EDC, Axon, IDQ"],
  ["Analytics", "Microsoft Fabric, Power BI, Databricks AI/BI"],
];
