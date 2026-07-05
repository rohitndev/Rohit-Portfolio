const C = '/assets/client-document/';

/** Exact Autonomous Beehives (final-year capstone) content from the client document. */
export const capstone = {
  slug: 'autonomous-beehives',
  title: 'Final Year Capstone Project: Autonomous Beehives (AI in Apiculture)',
  subtitle: 'Smart Beehive Analytics Platform',
  intro:
    'An end-to-end AI and IoT-enabled Smart Beehive Analytics Platform that monitors environmental, operational and productivity variables in real time, streaming telemetry to the cloud for remote, predictive, data-driven apiculture.',
  mobileUrl: 'https://autonomousbeehives.netlify.app/',
  grant: '₹4.5 Lakh PRISM Innovation Grant — DSIR, Ministry of Science & Technology, Government of India',

  situation: [
    'Traditional beekeeping operations rely heavily on manual hive inspections, requiring farmers to physically inspect 50–100+ beehives, resulting in significant labour costs, delayed issue detection, and operational inefficiencies.',
    'Existing smart-beehive solutions typically monitor only 3–5 basic parameters (Temperature, Humidity, Pressure) and lack advanced environmental analytics, colony activity monitoring, honey-yield intelligence, and centralized decision-support capabilities.',
    'Commercial solutions often require external weighing systems, exposed wiring, frequent battery replacement, and continuous human intervention, limiting scalability across large apiaries.',
    'Beekeepers lack quantitative visibility into bee population activity, environmental conditions, pollination impact, and hive productivity, resulting in reactive rather than data-driven decision-making.',
    'Transportation and monitoring of beehives in remote agricultural and forest environments expose workers to safety risks including wildlife encounters, difficult terrain, and night-time operations.',
    'The ecological contribution of beekeeping remains largely unmeasured despite pollination playing a critical role in agricultural productivity, biodiversity preservation, and carbon sequestration.',
  ],
  task: [
    'Design and develop an end-to-end AI and IoT-enabled Smart Beehive Analytics Platform capable of monitoring 10+ environmental, operational, and productivity variables in real time.',
    'Build a scalable cloud-connected system capable of generating, processing, and visualizing 100,000+ telemetry records annually.',
    'Enable remote monitoring, predictive decision-making, environmental intelligence, and operational optimization through mobile and cloud-based analytics.',
    'Create a sustainable and commercially scalable platform supporting 100+ distributed beehive deployments with future expansion to 1,000+ IoT endpoints.',
    'Establish a data-driven framework for Pollination-as-a-Service (PaaS), environmental monitoring, and smart agriculture applications.',
  ],
  action: [
    'Engineered a multi-layer IoT analytics architecture integrating Raspberry Pi 5, Arduino Nano, Flutter Mobile Application, ThingsPeak Cloud Platform, GPS Modules, and Edge Computing Infrastructure.',
    'Developed automated data acquisition pipelines collecting telemetry from 25+ sensor streams, including Temperature, Humidity, Atmospheric Pressure, Carbon Dioxide (CO₂), Oxygen (O₂), Carbon Monoxide (CO), Methane (CH₄), Air Quality Index (AQI), Motion Detection, Hive Weight, and Colony Activity sensors.',
    'Built a real-time environmental intelligence framework generating over 500,000+ sensor observations annually for ecosystem monitoring and trend analysis.',
    'Designed and integrated a proprietary load-cell-based monitoring system embedded directly within hive frames, enabling continuous honey-yield estimation and productivity analytics without external weighing infrastructure.',
    'Developed an infrared (IR)-sensor-based colony activity monitoring mechanism to estimate incoming and outgoing bee traffic, generating behavioural datasets for hive-health assessment and anomaly detection.',
    'Created cloud-connected dashboards and mobile analytics interfaces visualizing 25+ KPIs, historical trends, geospatial hive locations, environmental conditions, productivity metrics, and security alerts.',
    'Implemented GPS-enabled remote asset tracking and motion-based intrusion detection, enabling real-time theft prevention and operational monitoring.',
    'Designed a solar-powered autonomous architecture utilizing a 12V photovoltaic system and 5200mAh battery pack, reducing dependence on grid infrastructure and supporting continuous off-grid operations.',
    'Developed sustainability analytics capabilities for measuring pollination-related environmental impact and supporting future carbon-offset and biodiversity studies.',
    'Conceptualized a drone-assisted monitoring and transportation framework to improve operational safety, surveillance coverage, and hive logistics in remote locations.',
  ],
  results: [
    'Reduced manual hive-inspection requirements by approximately 90%, significantly improving operational efficiency and reducing field visits.',
    'Enabled centralized remote monitoring of 100+ beehives through a unified cloud-connected analytics platform.',
    'Automated collection and processing of 500,000+ environmental and operational datapoints annually, creating a high-volume IoT analytics ecosystem.',
    'Increased visibility into hive productivity, environmental conditions, and colony behavior by approximately 95% compared to traditional inspection-based approaches.',
    'Improved honey-production monitoring accuracy through continuous weight analytics and automated productivity tracking.',
    'Reduced operational monitoring effort by approximately 80% through real-time dashboards, mobile alerts, and remote analytics capabilities.',
    'Established one of the first integrated datasets combining pollination activity, environmental conditions, air-quality monitoring, hive productivity, and geospatial intelligence within a single platform.',
    'Designed a scalable architecture capable of supporting 1,000+ future connected IoT devices with minimal infrastructure modifications.',
    'Secured a prestigious ₹4.5 Lakhs innovation grant under the Promoting Innovations in Individuals, Startups and MSMEs (PRISM) Scheme from the Department of Scientific and Industrial Research (DSIR), Ministry of Science and Technology, Government of India, recognizing the project’s innovation, sustainability impact, and commercialization potential.',
    'Positioned the solution for commercialization across Smart Apiculture, Precision Farming, Environmental Analytics, Climate Technology, AgriTech, and Pollination-as-a-Service (PaaS) sectors.',
  ],

  headlineMetrics: [
    { value: '~90%', label: 'Fewer manual hive inspections' },
    { value: '500,000+', label: 'Sensor observations / year' },
    { value: '1,000+', label: 'Future IoT endpoints (scalable)' },
  ],

  techStack: [
    { group: 'Programming & Analytics', items: ['Python', 'SQL', 'Data Analytics', 'Time-Series Analytics', 'Statistical Analysis', 'KPI Monitoring', 'Data Visualization'] },
    { group: 'IoT & Embedded Systems', items: ['Raspberry Pi 5', 'Arduino Nano', 'Edge Computing', 'Sensor Fusion', 'GPS Tracking', 'Load Cells', 'Infrared (IR) Sensors', 'Motion Sensors'] },
    { group: 'Environmental Monitoring', items: ['CO₂ Sensors', 'O₂ Sensors', 'CO Sensors', 'CH₄ Sensors', 'Volatile Organic Compound Sensors', 'Temperature, Humidity & Atmospheric Pressure Sensors', 'Air Quality Index (AQI)'] },
    { group: 'Cloud & Mobile Technologies', items: ['ThingsPeak IoT Cloud Platform', 'Flutter Mobile Application', 'Cloud Dashboards', 'Real-Time Telemetry Streaming', 'Remote Monitoring Systems'] },
  ],

  architecture: { src: C + 'autonomous-beehives-system-architecture.png', alt: 'Autonomous Beehives system architecture diagram', caption: 'System architecture — sensing, edge, cloud and mobile analytics layers' },

  hardware: [
    { src: C + 'autonomous-beehives-pcb-design-screen.png', alt: 'PCB schematic design on a tablet', caption: 'PCB schematic design' },
    { src: C + 'autonomous-beehives-pcb-design-laptop.png', alt: 'PCB design on a laptop', caption: 'PCB design — EDA workstation' },
    { src: C + 'autonomous-beehives-pcb-layout.png', alt: 'PCB layout', caption: 'PCB layout' },
    { src: C + 'autonomous-beehives-assembled-sensor-board.png', alt: 'Assembled sensor board', caption: 'Assembled sensor board' },
    { src: C + 'autonomous-beehives-bee-counter-device.jpeg', alt: 'Bee counter device', caption: 'Bee-counter device' },
    { src: C + 'autonomous-beehives-bee-traffic-sensor-a.jpeg', alt: 'Infrared bee-traffic sensor', caption: 'IR bee-traffic sensor' },
    { src: C + 'autonomous-beehives-bee-traffic-sensor-b.png', alt: 'Bee-traffic sensor detail', caption: 'Bee-traffic sensor — detail' },
  ],

  /** Hero deployment shots — rendered between the grant badge and the headline metrics. */
  showcase: [
    { src: C + 'autonomous-beehives-field-team.jpeg', alt: 'Field deployment team', caption: 'Field deployment team' },
    { src: C + 'autonomous-beehives-rohit-field.jpeg', alt: 'Rohit N at the apiary field site', caption: 'On-site at the apiary' },
  ],

  field: [
    { src: C + 'autonomous-beehives-field-installation.jpeg', alt: 'Field installation of the smart hive', caption: 'Field installation' },
    { src: C + 'autonomous-beehives-drone-tree-field.jpeg', alt: 'Drone monitoring over the tree field', caption: 'Drone-assisted monitoring' },
    { src: C + 'autonomous-beehives-drone-apiary.png', alt: 'Drone view of the apiary', caption: 'Drone view — apiary' },
    { src: C + 'autonomous-beehives-drone-operator.jpeg', alt: 'Drone operator at the field', caption: 'Drone operations' },
    { src: C + 'autonomous-beehives-drone-field-overview.jpeg', alt: 'Drone field overview', caption: 'Field overview' },
  ],

  mobile: { src: C + 'autonomous-beehives-mobile-register-screen.jpeg', alt: 'Autonomous Beehives mobile application registration screen', caption: 'Flutter mobile application' },
} as const;
