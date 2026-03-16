export const stats = [
  { value: 3, suffix: "+", label: "Years Experience" },
  { value: 10, suffix: "M+", label: "Records Processed" },
  { value: 20, suffix: "+", label: "Pipelines Built" },
  { value: 10, suffix: "+", label: "Dashboards Delivered" },
];

export const skills = [
  { category: "Programming", color: "#00d4ff", items: ["Python", "SQL", "PySpark"] },
  { category: "Data & Analytics", color: "#7c3aed", items: ["Power BI", "Tableau", "Advanced Excel", "Data Storytelling", "KPI Dashboarding"] },
  { category: "Cloud & Data Engineering", color: "#06ffa5", items: ["Azure Data Factory", "Azure Data Lake Gen2", "Snowflake", "Databricks", "dbt"] },
  { category: "Data Architecture", color: "#f59e0b", items: ["ETL / ELT Pipelines", "Data Warehousing", "Data Modeling"] },
  { category: "Databases", color: "#ec4899", items: ["PostgreSQL", "MS SQL Server", "MySQL"] },
];

export const experience = [
  {
    company: "InsOps Inc.",
    role: "Data Analyst",
    location: "Chicago, IL",
    duration: "Feb 2025 – Present",
    current: true,
    bullets: [
      "Analyzed and mapped over 40 years of legacy insurance data covering 10M+ records.",
      "Developed SQL queries and Python scripts to validate 2.5M active records across risk objects.",
      "Resolved 95% of data discrepancies prior to enterprise cloud migration.",
      "Defined data cleansing, deduplication, and PII masking rules with cross-functional teams.",
      "Created data dictionaries and mapping docs improving BI onboarding efficiency by 30%.",
    ],
  },
  {
    company: "University of Maryland — AREC",
    role: "Research Assistant",
    location: "College Park, MD",
    duration: "Aug 2023 – Dec 2024",
    current: false,
    bullets: [
      "Analyzed agricultural datasets with 100,000+ data points using Python.",
      "Modeled cost structures and production efficiency for research insights.",
      "Developed Tableau and Excel dashboards automating 10+ weekly reports.",
      "Improved decision-making efficiency by 25% for research stakeholders.",
    ],
  },
  {
    company: "Cognizant Technology Solutions",
    role: "Business Intelligence Engineer",
    location: "Chennai, India",
    duration: "Jan 2021 – Jun 2023",
    current: false,
    bullets: [
      "Analyzed 5M+ healthcare and insurance claim records.",
      "Built enterprise data warehouse models for executive Power BI dashboards.",
      "Developed reusable SQL data marts and optimized ELT pipelines by 30%.",
      "Achieved 99.8% reporting accuracy through rigorous data quality checks.",
    ],
  },
];

export const projects = [
  {
    title: "Spatiotemporal Data Modeling",
    description: "Python pipelines to extract and process high-frequency flight telemetry data. Parsed 500K+ spatial and time-series data points for behavioral analysis.",
    highlights: ["500K+ data points", "40% latency reduction", "Spatial analysis"],
    tech: ["Python", "Data Modeling", "Telemetry Processing"],
    color: "#00d4ff",
    icon: "🛰️",
  },
  {
    title: "E-Commerce Analytics Pipeline",
    description: "Airflow DAGs for daily ingestion pipelines. dbt transformation models converting raw JSON into analytics-ready warehouse tables.",
    highlights: ["90% error reduction", "Daily automation", "Full test coverage"],
    tech: ["dbt", "Apache Airflow", "Snowflake", "Docker", "Python"],
    color: "#7c3aed",
    icon: "🛒",
  },
];

export const education = [
  { school: "University of Maryland", degree: "M.S. in Business Analytics", gpa: "3.76", award: "Terrapin Scholar", graduated: "Dec 2024", flag: "🇺🇸" },
  { school: "Anna University", degree: "B.E. in Mechanical Engineering", gpa: null, award: null, graduated: "May 2021", flag: "🇮🇳" },
];
