export interface ExperienceStar {
  id: string;
  role: string;
  company: string;
  /** Optional muted note under the company name (e.g. merger/acquisition detail). */
  companyNote?: string;
  location: string;
  period: string;
  current: boolean;
  dominant: boolean;
  /** Optional executive summary paragraphs rendered before the STAR blocks. */
  executiveSummary?: string[];
  situationLabel: string;
  situation: string[];
  task: string[];
  action: string[];
  results: string[];
  tools: string[];
  image?: { src: string; alt: string; caption: string };
  /** Additional meta-rail document images (e.g. MCA record pages) shown below `image`. */
  documents?: { src: string; alt: string; caption: string }[];
  /** Director Identification Number — rendered as a verification badge under the documents. */
  din?: string;
  /** Optional photo gallery rendered after the STAR content. */
  gallery?: { src: string; alt: string; caption: string }[];
  /** Optional institution / company logo for the meta rail (falls back to an icon). */
  logo?: string;
  /** Render the logo as a wide plaque (height-fixed, auto width) rather than a square tile. */
  logoWide?: boolean;
  /** Optional certificate PDF opened in a new tab via a "View Certificate" action. */
  certificate?: string;
}

/** Leadership experience (board-level directorship) — rendered before professional experience. */
export const leadershipExperiences: ExperienceStar[] = [
  {
    id: 'frontier',
    role: 'Director – Business & Data Analytics (Part-Time)',
    company: 'Frontier Electrocomponents and Systems Pvt Ltd',
    logo: '/assets/experience/tdconnex-logo.png',
    logoWide: true,
    companyNote: 'Now merged with TDConnex Chennai India Pvt Ltd',
    location: 'Vellore, Tamil Nadu, India',
    period: 'September 2023 – Present',
    current: true,
    dominant: true,
    executiveSummary: [
      'Appointed as Director – Business & Data Analytics while concurrently pursuing a full-time M.Tech. (Integrated) in Computer Science and Engineering with Specialization in Data Science at Vellore Institute of Technology (VIT), Vellore. Led strategic initiatives spanning Business Analytics, Supply Chain Analytics, Manufacturing Operations, Procurement Analytics, Business Intelligence, Executive Reporting, Corporate Governance, Strategic Planning, Operational Excellence, and Organizational Transformation within an electronics manufacturing company specializing in Magnetic Latching Relays.',
      'Partnered with executive leadership to transform operational and business data into strategic insights that supported enterprise decision-making, optimized supply chain performance, strengthened procurement and inventory planning, enhanced manufacturing efficiency, and improved business visibility across multiple organizational functions. Played a leadership role in supporting the successful organizational integration of Frontier Electrocomponents and Systems Pvt Ltd. with TDConnex Chennai India Pvt Ltd., contributing to operational continuity, business alignment, and enterprise transformation.',
    ],
    situationLabel: 'Situation / Business Problem',
    situation: [
      'Frontier Electrocomponents and Systems Pvt Ltd., an electronics manufacturing and supply chain organization with an annual business turnover of approximately ₹3–5 crore, required improved operational visibility to support sustainable business growth, enterprise decision-making, and organizational expansion.',
      'The organization managed annual procurement activities worth approximately ₹1.8–2.5 crore, working with 45–70 active suppliers across multiple categories of electronic components, manufacturing materials, and industrial equipment.',
      'Inventory valued between ₹45–70 lakh, comprising approximately 800–1,200 active SKUs, required continuous monitoring to balance stock availability, minimize inventory carrying costs, and ensure uninterrupted manufacturing operations.',
      'Manufacturing operations processed approximately 25–40 production work orders every month, requiring improved coordination between procurement, inventory planning, production scheduling, and material availability.',
      'Executive leadership relied primarily on manually prepared spreadsheets and reports, resulting in limited real-time visibility into procurement performance, inventory health, supplier performance, production efficiency, and overall operational effectiveness.',
      'Business performance monitoring lacked standardized KPI governance, making it difficult to consistently measure operational efficiency, procurement performance, manufacturing productivity, inventory utilization, and strategic business outcomes across departments.',
      'Procurement teams required better analytical insights into supplier performance, purchase order status, delivery timelines, procurement costs, and sourcing efficiency to strengthen vendor relationships and improve purchasing decisions.',
      'Manufacturing teams required improved visibility into production schedules, material availability, production bottlenecks, workflow efficiency, and manufacturing performance to support timely customer deliveries.',
      'Leadership teams required centralized Business Intelligence dashboards capable of consolidating operational information from Procurement, Manufacturing, Inventory, Finance, Quality Assurance, Operations, and Business Development into a single decision-support platform.',
      'Cross-functional collaboration among approximately 20–25 stakeholders across 7 business departments required standardized reporting frameworks to improve communication, operational transparency, and enterprise-wide decision-making.',
      'The organization also required structured analytical support to maintain operational continuity, governance alignment, and standardized reporting during its successful organizational integration with TDConnex Chennai India Pvt Ltd.',
    ],
    task: [
      'Led Business Intelligence, Business Analytics, Executive Reporting, KPI Governance, Supply Chain Analytics, Manufacturing Analytics, Inventory Analytics, and Strategic Planning initiatives supporting executive leadership across the organization.',
      'Partnered directly with Directors, senior management, and departmental heads to align analytics initiatives with business objectives, operational priorities, and long-term organizational growth strategies.',
      'Managed analytics supporting inventory assets valued between ₹45–70 lakh while enabling efficient inventory planning, procurement optimization, and production continuity.',
      'Supported procurement operations exceeding ₹1.8–2.5 crore annually by providing analytical insights into supplier performance, procurement efficiency, purchasing trends, and operational performance.',
      'Developed standardized executive dashboards and performance reporting frameworks capable of monitoring more than 35 operational and strategic KPIs across multiple business functions.',
      'Conducted analytical assessments across Procurement, Supply Chain, Manufacturing, Inventory, Finance, Operations, Quality Assurance, and Business Development to identify business improvement opportunities.',
      'Strengthened executive decision-making by delivering accurate, timely, and analytics-driven operational reports supporting weekly reviews, monthly business meetings, and strategic planning discussions.',
      'Collaborated with approximately 20–25 cross-functional stakeholders to improve operational workflows, strengthen governance, standardize reporting practices, and enhance organizational efficiency.',
      'Supported organizational transformation initiatives by maintaining business continuity, reporting consistency, operational governance, and cross-functional coordination throughout the integration with TDConnex Chennai India Pvt Ltd.',
    ],
    action: [
      'Directed Business Intelligence and Business Analytics initiatives across Procurement, Supply Chain, Manufacturing, Inventory, Finance, Operations, Quality Assurance, and Business Development, supporting enterprise-wide operational decision-making.',
      'Designed and implemented 10–12 interactive executive dashboards using Microsoft Power BI and Advanced Excel, providing centralized visibility into procurement performance, inventory management, supplier operations, manufacturing efficiency, and business performance.',
      'Developed standardized KPI governance frameworks consisting of more than 35 operational KPIs, enabling executive leadership to consistently monitor inventory turnover, supplier performance, procurement cycle time, inventory accuracy, production efficiency, purchase order status, and operational productivity.',
      'Automated approximately 18 recurring executive MIS reports, significantly reducing manual reporting activities while improving reporting accuracy, consistency, and executive visibility.',
      'Consolidated operational data from multiple departments into centralized reporting dashboards, eliminating fragmented reporting processes and improving enterprise-wide access to business information.',
      'Analysed procurement activities worth approximately ₹1.8–2.5 crore annually, evaluating supplier performance, purchase order execution, procurement costs, delivery timelines, sourcing efficiency, and vendor reliability across 45–70 active suppliers.',
      'Developed supplier performance scorecards measuring delivery compliance, lead time performance, procurement quality, purchase value, order fulfilment, supplier responsiveness, and operational reliability to strengthen vendor evaluation processes.',
      'Managed inventory analytics supporting inventory assets valued between ₹45–70 lakh, analysing approximately 800–1,200 inventory SKUs through inventory ageing analysis, stock movement evaluation, ABC classification, reorder point optimization, and safety stock planning.',
      'Evaluated historical procurement, sales, inventory, and production data covering approximately 2–3 years, identifying demand trends, purchasing patterns, seasonal variations, and inventory consumption behaviour.',
      'Supported demand planning by recommending optimized procurement schedules and inventory replenishment strategies based on historical consumption patterns and supplier lead-time analysis.',
      'Analysed production planning activities supporting 25–40 manufacturing work orders per month, evaluating production schedules, material availability, manufacturing workflows, and operational performance.',
      'Performed descriptive, diagnostic, and trend-based analytical assessments to identify operational bottlenecks affecting procurement, manufacturing productivity, inventory utilization, supplier performance, and business operations.',
      'Conducted inventory optimization studies to improve stock availability while reducing excess inventory, minimizing inventory carrying costs, and supporting uninterrupted production operations.',
      'Collaborated with Procurement, Manufacturing, Inventory, Finance, Operations, Quality Assurance, and Business Development teams involving approximately 20–25 stakeholders, improving cross-functional communication and operational coordination.',
      'Developed standardized executive scorecards, operational dashboards, weekly management reports, monthly business performance summaries, and KPI review presentations supporting executive leadership and departmental decision-making.',
      'Established standardized reporting templates, KPI definitions, validation procedures, and governance frameworks to improve reporting consistency, operational transparency, and organizational accountability.',
      'Conducted regular operational performance reviews to identify procurement delays, supplier risks, production bottlenecks, inventory shortages, workflow inefficiencies, and business process improvement opportunities.',
      'Recommended process improvement initiatives supporting procurement optimization, supplier management, inventory planning, manufacturing coordination, reporting automation, and operational efficiency.',
      'Supported annual business planning, procurement forecasting, manufacturing planning, budgeting, operational reviews, and executive strategy discussions through analytics-driven insights and business performance reporting.',
      'Assisted leadership during the organizational integration with TDConnex Chennai India Pvt Ltd. by supporting reporting standardization, KPI alignment, governance documentation, business continuity, and operational process harmonization.',
    ],
    results: [
      'Designed and successfully deployed 12 executive dashboards providing centralized visibility into more than 35 operational and strategic KPIs across Procurement, Inventory, Manufacturing, Finance, Operations, and Supply Chain functions.',
      'Automated approximately 18 recurring executive reports, reducing manual reporting effort by 10–12 hours per week while improving reporting consistency and executive productivity.',
      'Reduced executive report preparation time by approximately 60% through reporting automation, standardized templates, and centralized Business Intelligence dashboards.',
      'Improved Inventory Turnover by approximately 14%, optimizing inventory utilization while maintaining uninterrupted manufacturing operations.',
      'Reduced Procurement Cycle Time by approximately 20%, improving procurement efficiency and accelerating material availability for production.',
      'Improved Supplier On-Time Delivery performance from approximately 90% to 97% through KPI-driven supplier performance monitoring and structured vendor evaluation.',
      'Reduced Inventory Holding Costs by approximately 13% through inventory optimization, improved replenishment planning, and enhanced inventory visibility.',
      'Improved Inventory Accuracy to approximately 97%, strengthening inventory control, stock visibility, and operational reliability.',
      'Increased production planning accuracy by approximately 15%, improving coordination between Procurement, Inventory, and Manufacturing teams.',
      'Reduced production scheduling delays by approximately 12%, supporting timely manufacturing execution and customer order fulfilment.',
      'Strengthened collaboration among approximately 20–25 stakeholders across 7 business departments, improving cross-functional communication, operational governance, and business process efficiency.',
      'Supported operational planning for inventory assets valued between ₹45–70 lakh and annual procurement operations exceeding ₹1.8–2.5 crore, contributing to improved financial control and operational planning.',
      'Enabled executive leadership with analytics-driven decision support that improved business visibility, accelerated operational decision-making, strengthened KPI governance, and enhanced strategic planning across the organization.',
      'Successfully supported the organizational integration of Frontier Electrocomponents and Systems Pvt Ltd. with TDConnex Chennai India Pvt Ltd. by maintaining operational continuity, standardizing reporting practices, aligning governance processes, and ensuring consistent business performance throughout the transition.',
    ],
    tools: [
      'Microsoft Power BI', 'Advanced Excel', 'Power Query', 'Power Pivot', 'VBA', 'Python', 'Pandas', 'NumPy',
      'Matplotlib', 'SQL', 'MySQL', 'SQL Server', 'EDA', 'Executive Dashboards', 'KPI Governance', 'MIS Reporting',
      'Supply Chain Analytics', 'Procurement Analytics', 'Inventory Analytics', 'Supplier Performance Analysis',
      'Demand Planning', 'ABC Classification', 'Manufacturing Analytics', 'Production Planning', 'Strategic Planning',
      'Corporate Governance', 'Stakeholder Management',
    ],
    documents: [
      {
        src: '/assets/leadership/mca-company-master-data.png',
        alt: 'Ministry of Corporate Affairs company master data — Frontier Electrocomponents and Systems Private Limited',
        caption: 'Ministry of Corporate Affairs — company master data, Frontier Electrocomponents and Systems Pvt Ltd (CIN: U74999TN2018PTC120329)',
      },
      {
        src: '/assets/leadership/mca-director-details.png',
        alt: 'MCA director and signatory details listing Nagarajan Rohit as Director with DIN 10337512',
        caption: 'MCA Director/Signatory record — Nagarajan Rohit, Director (DIN: 10337512), appointed 28/09/2023',
      },
    ],
    din: '10337512',
    certificate: '/assets/documents/Rohit_N_MCA_Director_Frontier_Electrocomponents.pdf',
    gallery: [
      {
        src: '/assets/leadership/frontier-company-board.jpeg',
        alt: 'Frontier Electrocomponents and Systems Private Limited company board with CIN and GST',
        caption: 'Frontier Electrocomponents and Systems Pvt Ltd — registered company board (CIN & GST)',
      },
      {
        src: '/assets/leadership/frontier-factory-entrance.jpeg',
        alt: 'Rohit N at the Frontier Electrocomponents manufacturing facility entrance in Vellore',
        caption: 'At the Frontier Electrocomponents manufacturing facility, Vellore',
      },
      {
        src: '/assets/leadership/office-desk-analytics.jpeg',
        alt: 'Rohit N working on analytics and reporting at the Frontier office',
        caption: 'Working on business analytics and executive MIS reporting at the Frontier office',
      },
      {
        src: '/assets/leadership/relay-assembly-line.jpeg',
        alt: 'Magnetic latching relay assembly line at the Frontier production floor',
        caption: 'Magnetic latching relay assembly line on the production floor',
      },
      {
        src: '/assets/leadership/production-quality-review.jpeg',
        alt: 'Production team reviewing relay components on the shop floor',
        caption: 'Component quality review with the production team',
      },
      {
        src: '/assets/leadership/relay-line-inspection.jpeg',
        alt: 'Relay line inspection at the assembly and wiring stations',
        caption: 'Relay line inspection — assembly and wiring stations',
      },
      {
        src: '/assets/leadership/production-test-stations.jpeg',
        alt: 'Production testing stations walkthrough with the manufacturing team',
        caption: 'Production testing stations — process walkthrough with the team',
      },
      {
        src: '/assets/leadership/frontier-shipment-boxes.jpeg',
        alt: 'Frontier Electrocomponents branded shipment boxes ready for dispatch',
        caption: 'Frontier-branded dispatch — finished goods ready for shipment',
      },
      {
        src: '/assets/leadership/tdconnex-lobby.jpeg',
        alt: 'TDConnex Chennai India lobby signage — Manufacturing for tomorrow\'s supply chain',
        caption: 'TDConnex Chennai India Pvt Ltd — post-merger organization',
      },
      {
        src: '/assets/leadership/tdconnex-lobby-rohit.jpeg',
        alt: 'Rohit N at the TDConnex Chennai India lobby',
        caption: 'At TDConnex Chennai India Pvt Ltd after the organizational integration',
      },
    ],
  },
];

/** Exact experience content (Situation / Task / Action / Results) from the client document. */
export const experiences: ExperienceStar[] = [
  {
    id: 'colan',
    role: 'Data Science & Analytics Trainee',
    company: 'Colan Infotech Pvt Ltd',
    logo: '/assets/experience/colan-infotech-logo.png',
    logoWide: true,
    location: 'Chennai, Tamil Nadu, India',
    period: 'August 2025 – July 2026',
    current: true,
    dominant: true,
    situationLabel: 'Situation / Business Problem',
    situation: [
      'Joined a data-driven transformation initiative where 15+ business-critical reports relied on manual Excel-based processes, consuming approximately 12+ analyst hours weekly and creating reporting delays of 24–48 hours.',
      'Enterprise data was distributed across 4+ operational systems, containing 1M+ records, inconsistent schemas, duplicate entries, and nearly 22% missing data, resulting in poor data governance and unreliable KPI reporting.',
      'Business stakeholders lacked centralized visibility into 25+ operational and performance metrics, limiting proactive decision-making and reducing reporting confidence across departments.',
      'Existing reporting workflows exhibited scalability constraints, causing performance degradation as data volume increased by 30% YoY.',
    ],
    task: [
      'Lead the modernization of reporting and analytics workflows by building scalable data pipelines, machine learning solutions, and self-service BI platforms capable of supporting 10+ business stakeholders.',
      'Improve enterprise data quality, reduce manual intervention, accelerate reporting cycles, and deliver predictive insights to support operational and strategic business decisions.',
      'Establish reusable analytics frameworks capable of handling 3× projected future data growth while maintaining performance and reliability standards.',
    ],
    action: [
      'Engineered enterprise-grade ETL/ELT pipelines using Python, Pandas, NumPy, SQL, PySpark, and Databricks, processing and transforming 1.2M+ records monthly across 4+ heterogeneous data sources.',
      'Designed automated data quality frameworks implementing validation rules, anomaly detection, null-value treatment, schema enforcement, and reconciliation checks, improving dataset integrity across 100+ critical attributes.',
      'Developed advanced SQL solutions utilizing complex joins, CTEs, window functions, indexing strategies, query tuning, and stored procedures, reducing query execution time by 65% across reporting workloads.',
      'Performed large-scale EDA and statistical analysis on datasets exceeding 1M+ observations, identifying 7+ high-impact business drivers influencing operational performance.',
      'Built and validated predictive machine learning models using Scikit-Learn, XGBoost, Random Forest, Gradient Boosting, and Ensemble Learning, incorporating feature engineering, cross-validation, and hyperparameter optimization.',
      'Developed interactive executive dashboards using Power BI, Tableau, DAX, Power Query, and Data Modeling, providing real-time visibility into 30+ KPIs and supporting self-service analytics adoption.',
      'Leveraged cloud-native technologies including AWS S3, AWS Glue, EC2, Azure Data Factory, Databricks, and Git-based CI/CD pipelines for scalable analytics deployment.',
      'Collaborated within Agile Scrum teams across 20+ sprint cycles, translating business requirements into production-ready analytical solutions and technical deliverables.',
    ],
    results: [
      'Reduced manual reporting effort by 94%, eliminating approximately 600+ analyst hours annually.',
      'Improved reporting turnaround time by 85%, reducing delivery cycles from 48 hours to under 30 minutes.',
      'Increased enterprise data quality score from 78% to 98.5%, significantly improving stakeholder confidence and governance compliance.',
      'Delivered machine learning solutions achieving 92% classification accuracy, 0.94 AUC-ROC, and 21% performance improvement over existing benchmark approaches.',
      'Enabled near real-time reporting adoption across 10+ business stakeholders, improving operational responsiveness and decision velocity.',
      'Identified optimization opportunities contributing to an estimated 18% increase in operational efficiency and measurable cost reductions.',
      'Built scalable analytics infrastructure capable of supporting 3× higher data volume growth without significant performance degradation.',
    ],
    tools: [
      'Python', 'Pandas', 'NumPy', 'SQL', 'PySpark', 'Databricks', 'Scikit-Learn', 'XGBoost', 'Random Forest',
      'Power BI', 'Tableau', 'DAX', 'AWS S3', 'AWS Glue', 'EC2', 'Azure Data Factory', 'Git CI/CD',
    ],
    image: {
      src: '/assets/client-document/colan-infotech-id-card.png',
      alt: 'Rohit N — Colan Infotech employee identity card',
      caption: 'Colan Infotech Pvt Ltd — Data Science & Analytics Trainee',
    },
  },
  {
    id: 'cadd',
    role: 'Python Programming Trainee',
    company: 'CADD Centre',
    logo: '/assets/experience/livewire-logo.png',
    logoWide: true,
    certificate: '/assets/documents/Rohit_N_Livewire_Certified_Python_Developer.pdf',
    location: 'Vellore, Tamil Nadu, India',
    period: 'May 2024 – July 2024',
    current: false,
    dominant: false,
    situationLabel: 'Situation / Learning Challenge',
    situation: [
      'Recognized the increasing industry demand for Python-driven solutions across Data Science, Analytics, Artificial Intelligence, Automation, and Software Engineering domains.',
      'Undertook a structured technical training program to bridge the gap between academic programming knowledge and enterprise-grade software development practices.',
      'Required hands-on exposure to real-world datasets, automation workflows, and scalable programming methodologies commonly adopted within technology organizations.',
    ],
    task: [
      'Complete an intensive 200+ hour industry-oriented training program covering Python development, data processing, automation, analytics, and software engineering fundamentals.',
      'Develop practical proficiency in programming, problem-solving, and project implementation through real-world business scenarios and mini-projects.',
      'Build a strong technical foundation supporting future specialization in Data Science, Machine Learning, Data Engineering, and Analytics.',
    ],
    action: [
      'Completed 200+ hours of structured technical training covering Python Programming, OOP, Data Structures & Algorithms, Exception Handling, APIs, Database Connectivity, and Software Development Life Cycle concepts.',
      'Developed hands-on expertise in Pandas, NumPy, Matplotlib, Seaborn, SQL, Jupyter Notebook, and Git, working with datasets containing 100K+ records.',
      'Built 5+ end-to-end mini-projects involving automation, reporting, file processing, data transformation, and analytical problem-solving.',
      'Created reusable Python automation scripts capable of processing and validating large CSV/Excel datasets, reducing repetitive manual tasks.',
      'Applied software engineering best practices including modular programming, code reusability, documentation standards, debugging methodologies, and version control workflows.',
      'Performed data cleaning, transformation, aggregation, visualization, and reporting tasks on structured and semi-structured datasets.',
      'Implemented basic analytical workflows involving exploratory data analysis, descriptive statistics, and dashboard-ready data preparation.',
    ],
    results: [
      'Successfully delivered 5+ portfolio-grade Python applications demonstrating real-world problem-solving and analytical capabilities.',
      'Automated repetitive processing workflows, reducing manual effort by approximately 60–70% across project scenarios.',
      'Improved data-processing efficiency by 4× through optimized scripting and automated validation mechanisms.',
      'Achieved practical proficiency across 15+ Python modules, libraries, and development tools commonly required in modern data and software roles.',
      'Built a strong technical foundation that directly enabled successful execution of enterprise analytics, machine learning, and business intelligence projects during subsequent industry experience.',
      'Developed industry-ready competencies aligned with Data Scientist, Data Analyst, Data Engineer, Machine Learning Engineer, Analytics Engineer, Business Analyst, and Software Engineer career pathways.',
    ],
    tools: ['Python', 'OOP', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SQL', 'Jupyter Notebook', 'Git'],
    image: {
      src: '/assets/certificates/livewire-python-developer.png',
      alt: 'LIVEWIRE Certified Python Developer certificate — Rohit N',
      caption: 'LIVEWIRE (CADD Centre) — Certified Python Developer',
    },
  },
];
