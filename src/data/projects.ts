import type { Project } from '@/types';

/**
 * Flagship project universe. Content is structured from each repository's
 * README (retrieved via GitHub). Metrics shown are drawn from the source
 * material — no fabricated figures.
 */
const projectsSource: Project[] = [
  {
    id: 1,
    slug: 'agentic-customer-churn-intelligence',
    title: 'Agentic Customer Churn Intelligence Platform',
    shortTitle: 'Churn Intelligence',
    domain: 'Customer Retention · MLOps',
    tagline: 'XGBoost + LSTM ensemble with SHAP explainability and a LangGraph retention agent.',
    summary:
      'An end-to-end MLOps platform that predicts telecom churn, explains the drivers behind each at-risk customer, and drafts personalised retention actions with an autonomous agent — wired through a medallion lakehouse with validation gates and drift monitoring.',
    problem:
      'Telecom operators need to know not just who will cancel, but why each customer is at risk and what action will retain them — before the customer churns.',
    solution:
      'A dual-model ensemble (gradient-boosted + sequential LSTM) scores churn risk, SHAP attributes the top drivers per customer, and a LangGraph agent composes a personalised retention message with a recommended action.',
    architecture:
      'Medallion lakehouse (Bronze → Silver → Gold Parquet) with Great Expectations validation gates; dual ML models; SHAP explainability; FastAPI inference; MLflow tracking; Evidently drift monitoring; Airflow DAGs for daily scoring and weekly retraining.',
    technologies: [
      'XGBoost', 'PyTorch LSTM', 'SHAP', 'Great Expectations', 'Airflow',
      'MLflow', 'Evidently AI', 'LangGraph', 'FastAPI', 'Terraform',
    ],
    capabilities: [
      '26-dimension feature engineering (CLV, charge-per-tenure)',
      'SHAP top-3 driver attribution per customer',
      'High / Medium / Low risk classification',
      'LLM-drafted retention messages with recommended action',
      'Daily scoring, weekly retraining and drift DAGs',
    ],
    metrics: [
      { value: '0.83', label: 'Ensemble AUC-ROC' },
      { value: '78.5%', label: 'Validation accuracy' },
      { value: '7,032', label: 'Records modelled' },
      { value: '29', label: 'Automated tests' },
    ],
    github: 'https://github.com/rohitndev/Agentic-Customer-Churn-Intelligence-Platform',
    kaggle: 'https://www.kaggle.com/code/rohitndev/agentic-customer-churn-intelligence',
    scene: { engine: 'network', variant: 'churn', accent: 'cyan' },
    readmeStatus: 'retrieved',
  },
  {
    id: 2,
    slug: 'multi-touch-attribution-shapley',
    title: 'Multi-Touch Attribution Intelligence with Shapley Values & Bidding Optimization',
    shortTitle: 'Shapley Attribution',
    domain: 'Marketing Science · Optimization',
    tagline: 'Game-theoretic attribution combining exact Shapley values with Markov removal effects.',
    summary:
      'A marketing-science engine that replaces last-click attribution with a game-theoretically optimal credit model, then feeds an autonomous agent that reallocates budget and adjusts ad bids within hard guardrails.',
    problem:
      'Last-click attribution ignores roughly 85% of the customer journey, while commercial multi-touch tools cost six figures per year.',
    solution:
      'A composite model (70% exact Shapley values, 30% Markov-chain removal effects) measures true channel contribution, a constrained optimiser reallocates spend, and a LangChain agent proposes bid adjustments with audit logging.',
    architecture:
      'GA4 → BigQuery (with local fallback) → dbt session stitching and path construction → attribution engines → SciPy budget optimiser → LangChain advisor agent → ad-platform bid adjustments. Cloud-connectable but fully runnable offline.',
    technologies: [
      'Shapley Values', 'Markov Chains', 'dbt', 'BigQuery', 'SciPy (SLSQP)',
      'NetworkX', 'LangChain', 'Streamlit', 'Plotly', 'pytest',
    ],
    capabilities: [
      'Exact Shapley credit across up to 8 channels (256 coalitions)',
      'Markov transition matrices with removal effects',
      'Constrained budget optimiser with per-channel bounds',
      'What-if ROAS simulator',
      'Autonomous bidding agent with hard caps and audit log',
    ],
    metrics: [
      { value: '85%', label: 'Journey ignored by last-click' },
      { value: '8', label: 'Channels, exact Shapley' },
      { value: '70/30', label: 'Shapley · Markov blend' },
      { value: '30-day', label: 'Attribution window' },
    ],
    github: 'https://github.com/rohitndev/Multi-Touch-Attribution-Intelligence-with-Shapley-Values-Bidding-Optimization',
    kaggle: 'https://www.kaggle.com/code/rohitndev/multi-touch-attribution-intelligence-with-shapley',
    scene: { engine: 'flow', variant: 'attribution', accent: 'violet' },
    readmeStatus: 'retrieved',
  },
  {
    id: 3,
    slug: 'real-time-customer-360-cdc',
    title: 'Real-Time Customer 360 Platform with CDC & Medallion Architecture',
    shortTitle: 'Customer 360',
    domain: 'Data Engineering · Identity',
    tagline: 'CDC streaming, dedup and ML identity resolution into a unified customer mart.',
    summary:
      'A real-time data platform that captures row-level changes across disconnected systems, deduplicates them in stream, and resolves identities with ML clustering to produce one trustworthy Customer 360 view.',
    problem:
      'Customer data is scattered across five to ten disconnected systems with inconsistent identifiers, preventing a single unified view.',
    solution:
      'A seven-stage pipeline captures CDC changes, deduplicates with last-event-wins watermarking, resolves identities via blocking + fuzzy scoring + union-find, and enriches into a Gold customer mart.',
    architecture:
      'Source generation → CDC capture → stream-to-Bronze dedup → Silver transform → ML identity resolution → Gold 360 mart → monitoring/SLA reporting. SQLite, JSON-lines change log and a sequential runner stand in for Snowflake, Kafka and Prefect.',
    technologies: [
      'Change Data Capture', 'Medallion Architecture', 'pandas', 'SQLite',
      'Union-Find', 'Fuzzy Matching', 'Watermarking', 'Debezium (ref)', 'Flink (ref)',
    ],
    capabilities: [
      'Simulated CDC with redelivered-duplicate handling',
      'Streaming deduplication (last-event-wins)',
      'Identity resolution via blocking + fuzzy + union-find',
      'Lifetime-value calculation and churn-risk banding',
      'Per-customer system-coverage tracking',
    ],
    metrics: [
      { value: '2.85×', label: 'Records → unified customers' },
      { value: '64.9%', label: 'Duplicates identified' },
      { value: '0.72', label: 'Match threshold' },
      { value: '<1 min', label: 'Micro-batch latency' },
    ],
    github: 'https://github.com/rohitndev/Real-Time-Customer-360-Platform-with-CDC-Medallion-Architecture',
    kaggle: 'https://www.kaggle.com/code/rohitndev/real-time-customer-360-platform',
    scene: { engine: 'network', variant: 'orbit', accent: 'cyan' },
    readmeStatus: 'retrieved',
  },
  {
    id: 4,
    slug: 'production-data-mesh-federated',
    title: 'Production Data Mesh with Federated Governance & Cross-Cloud Query',
    shortTitle: 'Data Mesh',
    domain: 'Data Architecture · Governance',
    tagline: 'Domain-owned data products with federated SQL across clouds — no ETL, no data movement.',
    summary:
      'A data-mesh control plane where each domain owns a data product with a published contract, and a federation layer answers cross-domain questions through a single SQL query without moving or copying data.',
    problem:
      'Enterprise data silos across AWS, Azure and GCP require slow, brittle ETL to answer any cross-domain question.',
    solution:
      'Domains publish governed data products; a FastAPI federation layer runs a single SQL query across them, with automated PII discovery, lineage and contract validation enforcing governance.',
    architecture:
      'Three domain data products (Orders, Inventory, Marketing) in isolated stores simulating separate clouds; a FastAPI control plane for federation, catalog/governance, a self-service portal, quality validation and API-key identity. Simulates Trino, DataHub, Backstage and Keycloak.',
    technologies: [
      'FastAPI', 'Federated Query', 'Data Contracts', 'Pydantic', 'PyYAML',
      'Trino (ref)', 'DataHub (ref)', 'Great Expectations (ref)', 'Keycloak (ref)',
    ],
    capabilities: [
      'Single federated SQL query across multiple domains',
      'Automated PII discovery and classification',
      'Cross-cloud lineage graph',
      'Quality-contract validation per data product',
      'One-click self-service data access',
    ],
    metrics: [
      { value: '3', label: 'Federated domains' },
      { value: '0 ETL', label: 'Data movement' },
      { value: '100%', label: 'Contract quality score' },
      { value: 'Seconds', label: 'Access approval' },
    ],
    github: 'https://github.com/rohitndev/Production-Data-Mesh-with-Federated-Governance-Cross-Cloud-Query',
    kaggle: 'https://www.kaggle.com/code/rohitndev/production-data-mesh',
    scene: { engine: 'network', variant: 'mesh', accent: 'emerald' },
    readmeStatus: 'retrieved',
  },
  {
    id: 5,
    slug: 'predictive-maintenance-temporal-fusion',
    title: 'Predictive Maintenance Platform with Temporal Fusion & Anomaly Transformer',
    shortTitle: 'Predictive Maintenance',
    domain: 'Industrial AI · Time Series',
    tagline: 'Temporal Fusion Transformer RUL + Anomaly Transformer with an auto work-order agent.',
    summary:
      'A dual deep-learning platform that forecasts probabilistic remaining-useful-life and detects sensor anomalies, then an agent auto-generates maintenance work orders before predicted failures — validated against a physics-based digital twin.',
    problem:
      'Unplanned industrial equipment failure is extremely costly, yet most failures are predictable 48–72 hours ahead from sensor trends.',
    solution:
      'A Temporal Fusion Transformer produces calibrated probabilistic RUL while an Anomaly Transformer flags point and contextual anomalies; a digital twin validates predictions and a CMMS agent translates them into work orders.',
    architecture:
      'InfluxDB sensor ingestion with sliding windows → time-series feature extraction (FFT, entropy, autocorrelation) → dual transformers with physics-based digital-twin validation → LLM CMMS agent → FastAPI serving → Grafana with PagerDuty/Slack alerting.',
    technologies: [
      'Temporal Fusion Transformer', 'Anomaly Transformer', 'PyTorch', 'InfluxDB',
      'FastAPI', 'AWS Lambda', 'Terraform', 'MLflow', 'Weights & Biases', 'Grafana',
    ],
    capabilities: [
      'Probabilistic RUL with calibrated P10/P50/P90',
      'Point and contextual anomaly detection',
      'Hybrid physics-ML digital-twin validation',
      'Automatic work-order generation (sensor → component → parts)',
      'Real-time and batch inference endpoints',
    ],
    metrics: [
      { value: '~19', label: 'RMSE on C-MAPSS', note: 'vs ~42 baseline' },
      { value: '0.8', label: 'P10–P90 coverage' },
      { value: '48h', label: 'Failure trigger horizon' },
      { value: '47%', label: 'Targeted downtime cut' },
    ],
    github: 'https://github.com/rohitndev/Predictive-Maintenance-Platform-with-Temporal-Fusion-Anomaly-Transformer',
    kaggle: 'https://www.kaggle.com/code/rohitndev/predictive-maintenance-platform',
    scene: { engine: 'twin', variant: 'machine', accent: 'amber' },
    readmeStatus: 'retrieved',
  },
  {
    id: 6,
    slug: 'organizational-intelligence-attrition',
    title: 'Organizational Intelligence Platform — Attrition Prediction & People Analytics',
    shortTitle: 'People Analytics',
    domain: 'People Analytics · Privacy',
    tagline: 'Survival analysis, NLP sentiment and org-network analysis with privacy by design.',
    summary:
      'A privacy-first people-analytics platform that flags flight-risk employees with survival analysis, surfaces sentiment themes from surveys, and maps organisational isolation — all under k-anonymity and fairness auditing.',
    problem:
      'Organisations need to predict and prevent attrition proactively while strictly protecting sensitive HR data.',
    solution:
      'Cox survival modelling estimates 90-day flight risk, BERT-based NLP analyses survey sentiment and discovers themes, and org-network analysis detects isolation — with Presidio anonymisation and k-anonymity throughout.',
    architecture:
      'Modular pipeline: ingestion → privacy enforcement → feature engineering → predictive modelling → intelligence synthesis → visualisation. All cloud integrations (BigQuery, S3, Groq) have local fallbacks.',
    technologies: [
      'lifelines (Cox PH)', 'BERT', 'BERTopic', 'NetworkX', 'scikit-learn',
      'Microsoft Presidio', 'k-anonymity', 'LangChain', 'Power BI',
    ],
    capabilities: [
      '90-day flight-risk per employee (Low/Med/High)',
      'Four-dimension survey sentiment analysis',
      'Unsupervised theme discovery quarter-over-quarter',
      'Org isolation detection from collaboration metadata',
      'Four-fifths-rule fairness audit',
    ],
    metrics: [
      { value: '0.81', label: 'Cox concordance index' },
      { value: 'k ≥ 5', label: 'k-anonymity guarantee' },
      { value: '1,470', label: 'Employees modelled' },
      { value: '13', label: 'Tests passing' },
    ],
    github: 'https://github.com/rohitndev/Organizational-Intelligence-Platform-Attrition-Prediction-People-Analytics',
    kaggle: 'https://www.kaggle.com/code/rohitndev/organizational-intelligence-platform',
    scene: { engine: 'network', variant: 'org', accent: 'violet' },
    readmeStatus: 'retrieved',
  },
  {
    id: 7,
    slug: 'multi-signal-demand-forecasting',
    title: 'Multi-Signal Demand Forecasting',
    shortTitle: 'Demand Forecasting',
    domain: 'Forecasting · Supply Chain',
    tagline: 'Probabilistic TFT forecasts fusing weather, search trends and news sentiment.',
    summary:
      'A probabilistic demand-forecasting system that fuses external signals — weather, search interest and financial-news sentiment — into a Temporal Fusion Transformer, then an agent recommends purchase orders from inventory levels.',
    problem:
      'Retail operations need accurate demand predictions to optimise inventory and purchasing decisions across volatile conditions.',
    solution:
      'A Temporal Fusion Transformer produces 28-day P10/P50/P90 forecasts enriched with weather, search and news-sentiment signals; an LLM agent turns forecasts and stock levels into prioritised purchase orders.',
    architecture:
      'Ingestion → signal enrichment → feature engineering → model training → probabilistic forecasting → replenishment agent → drift monitoring, all exposed via a REST API. Runs locally with optional AWS deployment.',
    technologies: [
      'pytorch-forecasting (TFT)', 'tsfresh', 'FinBERT', 'pytrends',
      'OpenWeatherMap', 'LangChain', 'MLflow', 'Evidently AI', 'FastAPI', 'Terraform',
    ],
    capabilities: [
      '28-day-ahead probabilistic forecasts with confidence bands',
      'Weather, search-trend and news-sentiment fusion',
      'LLM purchase-order recommendations with urgency',
      'Feature and accuracy drift monitoring',
      'Offline operation with graceful API fallbacks',
    ],
    metrics: [
      { value: '~6.9%', label: 'MAPE (demo run)' },
      { value: '28-day', label: 'Forecast horizon' },
      { value: 'P10–P90', label: 'Probabilistic bands' },
      { value: '~20s', label: 'Full CPU pipeline' },
    ],
    github: 'https://github.com/rohitndev/Multi-Signal-Demand-Forecasting',
    kaggle: 'https://www.kaggle.com/code/rohitndev/multi-signal-demand-forecasting',
    scene: { engine: 'wave', variant: 'forecast', accent: 'emerald' },
    readmeStatus: 'retrieved',
  },
  {
    id: 8,
    slug: 'multimodal-manufacturing-quality',
    title: 'Multimodal Manufacturing Quality Intelligence with Agentic Reporting',
    shortTitle: 'Quality Intelligence',
    domain: 'Computer Vision · Agentic AI',
    tagline: 'YOLOv8 + ViT defect grading with RAG spec-matching and ISO-9001 report agents.',
    summary:
      'A multimodal quality platform that detects manufacturing defects with computer vision, grades severity, retrieves matching specifications via RAG, and lets agents generate ISO-9001 non-conformance reports that post to ERP.',
    problem:
      'Automated quality inspection must detect defects, grade severity and produce compliance reports without the bottleneck of manual visual inspection.',
    solution:
      'Object detection locates defects, a Vision Transformer grades severity, RAG matches engineering specs, and LangGraph agents compose ISO-9001 reports with an operator feedback loop that triggers retraining.',
    architecture:
      'Four layers — Vision, RAG, Agent, Active Learning — behind a FastAPI service. Pipeline: image → defect detection → severity classification → spec retrieval → decision agent → ISO report → ERP posting, with deterministic fallbacks.',
    technologies: [
      'YOLOv8', 'Vision Transformer', 'Grad-CAM', 'LlamaIndex', 'Qdrant',
      'LangGraph', 'Llama 3.1', 'MLflow', 'DVC', 'Terraform',
    ],
    capabilities: [
      'Multiclass defect detection (scratch, crack, dent, void, stain, burr)',
      'Three-tier severity grading (Critical/Major/Minor)',
      'ISO-9001 non-conformance report generation',
      'ERP webhook with JSONL fallback',
      'Grad-CAM explainability and operator feedback retraining',
    ],
    metrics: [
      { value: '6', label: 'Defect classes' },
      { value: '3-tier', label: 'Severity grading' },
      { value: 'Multi-cloud', label: 'AWS · GCP · Azure' },
      { value: 'OIDC', label: 'Keyless CI/CD' },
    ],
    github: 'https://github.com/rohitndev/Multimodal-Manufacturing-Quality-Intelligence-with-Agentic-Reporting',
    kaggle: 'https://www.kaggle.com/code/rohitndev/industrial-iot-lakehouse',
    scene: { engine: 'lattice', variant: 'scan', accent: 'cyan' },
    readmeStatus: 'retrieved',
  },
  {
    id: 9,
    slug: 'industrial-iot-lakehouse-oee',
    title: 'Industrial IoT Data Lakehouse with Delta Lake & Real-Time OEE',
    shortTitle: 'IIoT Lakehouse',
    domain: 'Data Engineering · IIoT',
    tagline: 'Medallion telemetry pipeline computing ISO-22400 OEE with anomaly detection.',
    summary:
      'A laptop-runnable industrial data-engineering system that ingests machine telemetry through a medallion pipeline, computes real-time OEE to ISO-22400, detects anomalies, and serves results over REST.',
    problem:
      'Manufacturing plants generate millions of sensor events daily, locked in proprietary systems and out of reach for operations analytics.',
    solution:
      'A medallion lakehouse ingests simulated MQTT telemetry, enforces schema with a dead-letter queue, scores anomalies with Isolation Forest, and computes per-machine and plant-wide OEE exposed through FastAPI.',
    architecture:
      'Four data planes — factory floor (12-machine fleet) → MQTT simulator → validation pipeline with dead-letter queue → DuckDB lakehouse + FastAPI. Medallion: Bronze raw → Silver validated + scored → Gold OEE aggregates.',
    technologies: [
      'DuckDB', 'Delta Lake (ref)', 'Medallion Architecture', 'Isolation Forest',
      'scikit-learn', 'FastAPI', 'pandas', 'MQTT', 'ISO 22400',
    ],
    capabilities: [
      'MQTT telemetry simulation across a machine fleet',
      'Schema validation with dead-letter queue',
      'Real-time OEE (Availability × Performance × Quality)',
      'Isolation-Forest anomaly detection on sensor channels',
      'REST endpoints for plant, machine and anomaly feeds',
    ],
    metrics: [
      { value: '0.72', label: 'Plant OEE' },
      { value: '1,440', label: 'Readings ingested' },
      { value: '72', label: 'Anomalies flagged' },
      { value: '12', label: 'Machines monitored' },
    ],
    github: 'https://github.com/rohitndev/Industrial-IoT-Data-Lakehouse-with-Delta-Lake-Real-Time-OEE',
    kaggle: 'https://www.kaggle.com/code/rohitndev/industrial-iot-lakehouse',
    scene: { engine: 'lattice', variant: 'lakehouse', accent: 'amber' },
    readmeStatus: 'retrieved',
  },
  {
    id: 10,
    slug: 'healthcare-claims-anomaly',
    title: 'Healthcare Claims Anomaly Detection & Cost Intelligence Platform',
    shortTitle: 'Claims Anomaly',
    domain: 'Healthcare · Anomaly Detection',
    tagline: 'HIPAA-safe claim triage with behavioural clustering and clinical-NLP validation.',
    summary:
      'A healthcare cost-intelligence platform that auto-triages high-risk claims for human review using an explainable composite risk score that fuses behavioural clustering, statistical anomalies and clinical-NLP validation.',
    problem:
      'Healthcare fraud, waste and abuse is enormous, while manual claim review is expensive and catches only a small fraction of cases.',
    solution:
      'Claims are anonymised, enriched with ICD-10/CPT taxonomy, clustered by provider behaviour, scored for statistical anomalies and validated against clinical notes — producing a 0–100 composite risk index with LLM audit narratives.',
    architecture:
      'Layered pipeline: ingestion → PII anonymisation → ETL/taxonomy → behavioural ML clustering → statistical anomaly detection → clinical-NLP validation → federated risk scoring → LLM audit narratives, orchestrated for daily and quarterly runs.',
    technologies: [
      'PySpark', 'K-Means', 'Isolation Forest', 'ClinicalBERT', 'spaCy',
      'Microsoft Presidio', 'Snowflake', 'Airflow', 'MLflow', 'Power BI',
    ],
    capabilities: [
      'HIPAA-compliant anonymisation of 18 PHI identifiers',
      'ICD-10/CPT taxonomy joins (upcoding, mismatch)',
      'Provider behavioural clustering with anomaly scoring',
      'Discharge-note clinical-alignment validation',
      'Composite 0–100 risk index with attribution',
    ],
    metrics: [
      { value: '75', label: 'Risk-score triage threshold' },
      { value: '40/30/30', label: 'Composite risk weighting' },
      { value: '5,000+', label: 'Claims modelled' },
      { value: '120+', label: 'Providers profiled' },
    ],
    github: 'https://github.com/rohitndev/Healthcare-Claims-Anomaly-Detection-Cost-Intelligenece-Platform',
    kaggle: 'https://www.kaggle.com/code/rohitndev/healthcare-claims-anomaly-detection',
    scene: { engine: 'network', variant: 'claims', accent: 'cyan' },
    readmeStatus: 'retrieved',
  },
  {
    id: 11,
    slug: 'graph-fraud-detection-1m-tps',
    title: 'Graph-Enhanced Real-Time Fraud Detection at 1M TPS',
    shortTitle: 'Graph Fraud',
    domain: 'Fraud · Streaming Graphs',
    tagline: 'Heterogeneous transaction graph with 15 real-time features and a champion/challenger ensemble.',
    summary:
      'A streaming fraud platform that builds a heterogeneous graph of accounts, devices and merchants, computes graph features that expose coordinated fraud rings, and scores transactions with a gradient-boosted ensemble at scale.',
    problem:
      'Coordinated payment fraud — rings sharing devices and targeting merchants — is camouflaged on transactional features and invisible to tabular analysis.',
    solution:
      'A heterogeneous graph yields 15 real-time features (PageRank, velocity ring score, fan-out) that reveal connection patterns; a champion/challenger ensemble scores risk and an agent writes compliance narratives.',
    architecture:
      'Four stages — Materialize, Train, Score, Investigate. Flow: Kafka → PySpark Structured Streaming → graph computation → feature store → model scoring → fraud agent → output, with exactly-once monotonic watermarks.',
    technologies: [
      'PySpark Structured Streaming', 'Apache Kafka', 'GraphFrames', 'NetworkX',
      'XGBoost', 'CatBoost', 'SHAP', 'Feature Store', 'LangChain', 'Terraform',
    ],
    capabilities: [
      '15 real-time graph features (PageRank, ring score, fan-out)',
      'Fraud-ring detection via label propagation',
      'Champion/challenger ensemble with imbalance weighting',
      'Feature store eliminating train-serve skew',
      'Autonomous investigation with recommended action',
    ],
    metrics: [
      { value: '1M', label: 'TPS throughput target' },
      { value: '~0.90+', label: 'AUC with graph features', note: 'vs ~0.76 tabular' },
      { value: '80%', label: 'Graph share of importance' },
      { value: '15', label: 'Graph features' },
    ],
    github: 'https://github.com/rohitndev/Graph-Enhanced-Real-Time-Fraud-Detection-At-1M-TPS',
    kaggle: 'https://www.kaggle.com/code/rohitndev/graph-enhanced-real-time-fraud-detection',
    scene: { engine: 'network', variant: 'fraud', accent: 'rose' },
    readmeStatus: 'retrieved',
  },
  {
    id: 12,
    slug: 'autonomous-esg-graphrag',
    title: 'Autonomous ESG Intelligence Platform with GraphRAG',
    shortTitle: 'ESG GraphRAG',
    domain: 'Sustainability · GraphRAG',
    tagline: 'Knowledge-graph ESG reasoning with supply-chain risk propagation and SFDR classification.',
    summary:
      'A transparent ESG-intelligence platform that builds a knowledge graph from company, supply-chain and controversy data, propagates risk along supply chains, retrieves evidence via GraphRAG, and auto-classifies SFDR articles with cited narratives.',
    problem:
      'Asset managers must comply with EU SFDR and SEC ESG rules, but commercial ratings are expensive and analysing a single company’s filings takes hours.',
    solution:
      'A six-layer pipeline ingests data, classifies E/S/G signals, builds a knowledge graph, propagates controversy risk supplier-to-buyer, retrieves evidence via GraphRAG, and produces auditable SFDR Article 8/9/6 classifications.',
    architecture:
      'Ingestion (local JSON / S3) → NLP E/S/G classification → knowledge graph → graph ML with tier-decay risk propagation → GraphRAG retrieval (TF-IDF + graph expansion) → narrative generation → compliance engine with per-rule justifications.',
    technologies: [
      'GraphRAG', 'NetworkX', 'Knowledge Graph', 'TF-IDF', 'FastAPI',
      'Neo4j (ref)', 'FinBERT (ref)', 'ChromaDB (ref)', 'AWS S3',
    ],
    capabilities: [
      'Multi-hop ESG reasoning over supply chains',
      'Controversy propagation supplier → buyer',
      'Natural-language GraphRAG queries',
      'Automated SFDR classification with auditable rules',
      'Cloud-agnostic, zero GPU / API-key required',
    ],
    metrics: [
      { value: 'Tier-decay', label: '60 / 30 / 15% propagation' },
      { value: 'SFDR', label: 'Art. 8 / 9 / 6 classifier' },
      { value: 'Multi-hop', label: 'Supply-chain reasoning' },
      { value: '7', label: 'Tests passing' },
    ],
    github: 'https://github.com/rohitndev/Autonomous-ESG-Intelligence-Platform-with-GraphRAG',
    kaggle: 'https://www.kaggle.com/code/rohitndev/autonomous-esg-intelligence',
    scene: { engine: 'network', variant: 'globe', accent: 'emerald' },
    readmeStatus: 'retrieved',
  },
  {
    id: 13,
    slug: 'log-intelligence-incident-response',
    title: 'AI-Powered Log Intelligence and Autonomous Incident Response',
    shortTitle: 'Log Intelligence',
    domain: 'AIOps · Observability',
    tagline: 'Drain3 log mining with multi-model consensus and a LangGraph incident agent.',
    summary:
      'An AIOps platform that mines log structure with Drain3, detects anomalies ahead of outages with multi-model consensus, then autonomously investigates root cause and opens tickets — offline by default, cloud-optional.',
    problem:
      'Infrastructure produces terabytes of logs daily, yet most teams operate reactively and detect outages only after customer impact.',
    solution:
      'Drain3 templates raw logs, three detectors reach consensus to fire pre-failure alerts, a LangGraph agent investigates via runbook RAG, and tickets are auto-created with attached evidence.',
    architecture:
      'Eight stages — Ingest → Parse (Drain3) → Features → Detect (3-model consensus) → Warn → Investigate (LangGraph) → Resolve (auto-ticket) → Observe (Grafana). Five-minute feature windows; consensus of two-of-three fires alerts.',
    technologies: [
      'Drain3', 'PySpark Structured Streaming', 'PyTorch LSTM', 'Isolation Forest',
      'ChromaDB', 'LangGraph', 'PagerDuty', 'JIRA API', 'Grafana + Loki',
    ],
    capabilities: [
      'Drain3 templating compressing logs to patterns',
      'Multi-model consensus (two-of-three detectors)',
      'LSTM sequence auto-encoder for behavioural drift',
      'RAG over runbooks for investigation',
      'Pre-failure alerting and auto-created tickets',
    ],
    metrics: [
      { value: '82%', label: 'MTTD reduction', note: '45 → 8 min' },
      { value: '81%', label: 'MTTR reduction', note: '4h → 45 min' },
      { value: '~30 min', label: 'Advance warning' },
      { value: '3-model', label: 'Detection consensus' },
    ],
    github: 'https://github.com/rohitndev/AI-Powered-Log-Intelligence-and-Autonomous-Incident-Response',
    kaggle: 'https://www.kaggle.com/code/rohitndev/ai-powered-log-intelligence',
    scene: { engine: 'flow', variant: 'logs', accent: 'cyan' },
    readmeStatus: 'retrieved',
  },
  {
    id: 14,
    slug: 'executive-revenue-intelligence',
    title: 'AI-Augmented Executive Revenue Intelligence Platform',
    shortTitle: 'Revenue Intelligence',
    domain: 'Business Intelligence · Semantic Layer',
    tagline: 'Governed semantic layer with a self-correcting natural-language analytics interface.',
    summary:
      'An executive BI platform that pairs a governed dbt semantic layer with a natural-language interface, letting leaders ask plain-English questions and receive drill-down answers and AI explanations in seconds.',
    problem:
      'Static executive reports are outdated before delivery, data teams spend most of their time on ad-hoc requests, and self-service adoption stays low.',
    solution:
      'A governed semantic layer defines 30+ metrics, a self-correcting NL-to-SQL interface answers plain-English questions, and AI commentary explains anomalies with causal narratives.',
    architecture:
      'Medallion (RAW → Staging → Marts → Semantic Layer): Airbyte ELT → Snowflake → dbt with quality gates → dashboards, APIs and an AI query interface. Runs on free-tier cloud.',
    technologies: [
      'Snowflake', 'dbt Semantic Layer (MetricFlow)', 'LangChain', 'ChromaDB',
      'Tableau', 'Power BI', 'Looker Studio', 'Airbyte', 'FastAPI',
    ],
    capabilities: [
      '30+ governed metrics (ARR, NRR, CAC, LTV)',
      'Self-correcting natural-language-to-SQL',
      'Semantic metric discovery by intent',
      'AI anomaly commentary with causal narrative',
      'Cohort LTV modelling across tools on one semantic layer',
    ],
    metrics: [
      { value: '30+', label: 'Governed metrics' },
      { value: '2σ', label: 'Anomaly threshold' },
      { value: '24-mo', label: 'Analytical history' },
      { value: 'NL → SQL', label: 'Self-correcting' },
    ],
    github: 'https://github.com/rohitndev/AI-Augmented-Executive--Revenue-Intelligence-Platform',
    kaggle: 'https://www.kaggle.com/code/rohitndev/ai-augmented-revenue-intelligence-platform',
    scene: { engine: 'flow', variant: 'revenue', accent: 'amber' },
    readmeStatus: 'retrieved',
  },
  {
    id: 15,
    slug: 'legal-contract-intelligence-kg',
    title: 'Agentic Legal Contract Intelligence with Knowledge Graph',
    shortTitle: 'Legal Intelligence',
    domain: 'Legal AI · Knowledge Graph',
    tagline: 'Legal-BERT clause analysis, a contract knowledge graph and a negotiation agent.',
    summary:
      'An agentic legal platform that parses contracts into clauses, classifies risk with Legal-BERT, builds a queryable knowledge graph, retrieves precedents via RAG, and orchestrates multi-turn negotiation with redlines and exposure quantification.',
    problem:
      'Manual contract review is time-intensive and routinely misses liability clauses buried in dense legal language.',
    solution:
      'Contracts are parsed clause-by-clause, Legal-BERT extracts entities and classifies CUAD risk categories, a Neo4j knowledge graph answers multi-hop exposure queries, and a LangGraph agent proposes redlines with quantified financial exposure.',
    architecture:
      'Layered pipeline: contract input → legal NLP → knowledge graph → RAG precedent retrieval → GraphRAG community summarisation → LangGraph negotiation agent → REST API. Components upgrade from offline to cloud when credentials are supplied.',
    technologies: [
      'Legal-BERT', 'PyMuPDF', 'Neo4j', 'ChromaDB', 'Microsoft GraphRAG',
      'LangGraph', 'FastAPI', 'Celery', 'Docker',
    ],
    capabilities: [
      'Clause-level PDF parsing',
      'Legal-BERT NER (parties, dates, monetary values, obligations)',
      'Classification into 15 CUAD risk categories with 0–10 scoring',
      'Neo4j multi-hop liability-exposure queries',
      'Multi-turn negotiation agent with redline tracking',
    ],
    metrics: [
      { value: '0.90', label: 'Legal-BERT macro-F1', note: 'vs 0.67 base BERT' },
      { value: '15', label: 'CUAD risk categories' },
      { value: '8h → 12m', label: 'Review-time target' },
      { value: '20+', label: 'Tests passing' },
    ],
    github: 'https://github.com/rohitndev/Agentic-Legal-Contract-Intelligence-with-Knowledge-Graph',
    kaggle: 'https://www.kaggle.com/code/rohitndev/agentic-legal-contract-intelligence-with-knowledge',
    scene: { engine: 'network', variant: 'legal', accent: 'violet' },
    readmeStatus: 'retrieved',
  },
];

// Approved display order (by repository slug). Reordering the data here — rather
// than the DOM — keeps every field (title, route, GitHub/Kaggle, metrics, scene,
// prev/next) correctly associated with its project. ids are renumbered to match.
const PROJECT_ORDER = [
  'production-data-mesh-federated',
  'graph-fraud-detection-1m-tps',
  'industrial-iot-lakehouse-oee',
  'real-time-customer-360-cdc',
  'predictive-maintenance-temporal-fusion',
  'autonomous-esg-graphrag',
  'log-intelligence-incident-response',
  'healthcare-claims-anomaly',
  'multimodal-manufacturing-quality',
  'legal-contract-intelligence-kg',
  'executive-revenue-intelligence',
  'multi-touch-attribution-shapley',
  'agentic-customer-churn-intelligence',
  'organizational-intelligence-attrition',
  'multi-signal-demand-forecasting',
];

export const projects: Project[] = PROJECT_ORDER.map((slug, i) => {
  const p = projectsSource.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown project slug in PROJECT_ORDER: ${slug}`);
  return { ...p, id: i + 1 };
});

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);

export const getAdjacentProjects = (slug: string) => {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: undefined, next: undefined };
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { prev, next };
};
