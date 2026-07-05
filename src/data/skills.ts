import type { SkillCluster } from '@/types';

/** Full skill taxonomy — exact categories, sentences and items from the client's
 *  Technical Expertise (Skills) document, in document order. `sentences` carry the
 *  verbatim document lines with **key terms** marked for accent emphasis. */
export const skillClusters: SkillCluster[] = [
  {
    id: 'languages',
    name: 'Programming Languages',
    accent: 'cyan',
    sentences: ['Programming Languages: **Python**, **SQL**, **R**, Scala, JavaScript, Bash/Shell Scripting'],
    skills: ['Python', 'SQL', 'R', 'Scala', 'JavaScript', 'Bash/Shell Scripting'],
  },
  {
    id: 'databases',
    name: 'Databases & Data Storage',
    accent: 'violet',
    sentences: [
      'Relational Databases: **PostgreSQL**, **MySQL**, Microsoft SQL Server, Oracle Database',
      'NoSQL Databases: **MongoDB**, Cassandra, **Redis**',
      'Graph Databases: **Neo4j**',
      'Search Engine: **Elasticsearch**',
      'Vector Databases: **Pinecone**, **ChromaDB**, **FAISS**, Weaviate',
    ],
    skills: [],
    groups: [
      { label: 'Relational Databases', skills: ['PostgreSQL', 'MySQL', 'Microsoft SQL Server', 'Oracle Database'] },
      { label: 'NoSQL Databases', skills: ['MongoDB', 'Cassandra', 'Redis'] },
      { label: 'Graph Databases', skills: ['Neo4j'] },
      { label: 'Search Engine', skills: ['Elasticsearch'] },
      { label: 'Vector Databases', skills: ['Pinecone', 'ChromaDB', 'FAISS', 'Weaviate'] },
    ],
  },
  {
    id: 'data-science',
    name: 'Data Science & Analytics',
    accent: 'cyan',
    sentences: [
      'Data Science & Analytics: **Exploratory Data Analysis (EDA)**, Statistical Analysis, **Predictive Analytics**, Prescriptive Analytics, Diagnostic Analytics, **Time Series Analysis**, **Time Series Forecasting**, **Feature Engineering**, Feature Selection, Statistical Modeling, **Regression Analysis**, Classification, Clustering, Dimensionality Reduction, **Principal Component Analysis (PCA)**, **Hypothesis Testing**, **A/B Testing**, **Bayesian Statistics**, **Causal Inference**, Data Mining, **Decision Intelligence**, Data Storytelling',
    ],
    skills: [
      'Exploratory Data Analysis (EDA)', 'Statistical Analysis', 'Predictive Analytics', 'Prescriptive Analytics',
      'Diagnostic Analytics', 'Time Series Analysis', 'Time Series Forecasting', 'Feature Engineering',
      'Feature Selection', 'Statistical Modeling', 'Regression Analysis', 'Classification', 'Clustering',
      'Dimensionality Reduction', 'Principal Component Analysis (PCA)', 'Hypothesis Testing', 'A/B Testing',
      'Bayesian Statistics', 'Causal Inference', 'Data Mining', 'Decision Intelligence', 'Data Storytelling',
    ],
  },
  {
    id: 'data-engineering',
    name: 'Data Engineering & Big Data',
    accent: 'emerald',
    sentences: [
      'Data Engineering & Big Data: **ETL/ELT Pipelines**, Data Ingestion, Data Integration, Data Transformation, **Data Modeling**, Dimensional Modeling, **Data Warehousing**, **Data Lakes**, **Lakehouse Architecture**, Batch Processing, **Stream Processing**, **Real-Time Data Processing**, **Change Data Capture (CDC)**, **Data Governance**, Data Quality, Data Lineage, Master Data Management (MDM), **Apache Spark**, **PySpark**, Spark SQL, **Apache Kafka**, **Apache Airflow**, Apache Hadoop, Apache Hive, Apache Flink, **Delta Lake**',
    ],
    skills: [
      'ETL/ELT Pipelines', 'Data Ingestion', 'Data Integration', 'Data Transformation', 'Data Modeling',
      'Dimensional Modeling', 'Data Warehousing', 'Data Lakes', 'Lakehouse Architecture', 'Batch Processing',
      'Stream Processing', 'Real-Time Data Processing', 'Change Data Capture (CDC)', 'Data Governance',
      'Data Quality', 'Data Lineage', 'Master Data Management (MDM)', 'Apache Spark', 'PySpark', 'Spark SQL',
      'Apache Kafka', 'Apache Airflow', 'Apache Hadoop', 'Apache Hive', 'Apache Flink', 'Delta Lake',
    ],
  },
  {
    id: 'ml-dl',
    name: 'Machine Learning & Deep Learning',
    accent: 'violet',
    sentences: [
      'Machine Learning & Deep Learning: **Supervised Learning**, **Unsupervised Learning**, Semi-Supervised Learning, **Reinforcement Learning**, **Deep Learning**, **Neural Networks**, CNN, RNN, LSTM, **Transformers**, Transfer Learning, **Computer Vision**, **Natural Language Processing (NLP)**, **Large Language Models (LLMs)**, **Generative AI**, **Agentic AI**, **Retrieval-Augmented Generation (RAG)**, **GraphRAG**, **Explainable AI (XAI)**, SHAP, LIME, **Responsible AI**, AI Governance, **Federated Learning**',
    ],
    skills: [
      'Supervised Learning', 'Unsupervised Learning', 'Semi-Supervised Learning', 'Reinforcement Learning',
      'Deep Learning', 'Neural Networks', 'CNN', 'RNN', 'LSTM', 'Transformers', 'Transfer Learning',
      'Computer Vision', 'Natural Language Processing (NLP)', 'Large Language Models (LLMs)', 'Generative AI',
      'Agentic AI', 'Retrieval-Augmented Generation (RAG)', 'GraphRAG', 'Explainable AI (XAI)', 'SHAP', 'LIME',
      'Responsible AI', 'AI Governance', 'Federated Learning',
    ],
  },
  {
    id: 'bi-analytics',
    name: 'Business Intelligence & Analytics',
    accent: 'amber',
    sentences: [
      'Business Intelligence & Analytics: **Power BI**, **DAX**, **Power Query**, Power Pivot, **Microsoft Fabric**, **Tableau**, **Looker**, LookML, Dashboard Development, **Executive Dashboards**, **KPI Development**, Executive Reporting, **Self-Service Analytics**, Semantic Layer, Semantic Modeling, OLAP, **Business Intelligence**, Decision Support Systems',
    ],
    skills: [
      'Power BI', 'DAX', 'Power Query', 'Power Pivot', 'Microsoft Fabric', 'Tableau', 'Looker', 'LookML',
      'Dashboard Development', 'Executive Dashboards', 'KPI Development', 'Executive Reporting',
      'Self-Service Analytics', 'Semantic Layer', 'Semantic Modeling', 'OLAP', 'Business Intelligence',
      'Decision Support Systems',
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud Computing & Data Platforms',
    accent: 'cyan',
    sentences: [
      'Amazon Web Services (AWS): **Amazon S3**, **AWS Glue**, **Amazon Redshift**, Amazon Athena, Amazon EMR, **Amazon Kinesis**, **AWS Lambda**, **Amazon SageMaker**, **Amazon EC2**, Amazon ECS, Amazon EKS, Amazon RDS, **Amazon DynamoDB**, AWS IAM, Amazon CloudWatch',
      'Google Cloud Platform (GCP): **BigQuery**, **Vertex AI**, Cloud Storage, **Dataflow**, Dataproc, **Pub/Sub**, Cloud Composer, Cloud Functions, **Cloud Run**, Cloud SQL, **BigQuery ML**',
      'Microsoft Azure: **Azure Data Factory (ADF)**, **Azure Synapse Analytics**, **Azure Databricks**, **Azure Machine Learning**, **Azure Data Lake Storage (ADLS Gen2)**, Azure SQL Database, Azure Functions, **Azure Event Hubs**, Azure Logic Apps, **Microsoft Fabric**',
      'Databricks: **Databricks Lakehouse Platform**, **Databricks SQL**, **Delta Lake**, **Delta Live Tables (DLT)**, **Unity Catalog**, Auto Loader, Databricks Workflows, **Structured Streaming**, **MLflow**',
      'Snowflake: **Snowflake Data Cloud**, **Snowpark**, **Snowpipe**, Snowflake Streams & Tasks, **Snowflake Cortex AI**, **Zero-Copy Cloning**, **Time Travel**, Secure Data Sharing',
    ],
    skills: [],
    groups: [
      {
        label: 'Amazon Web Services (AWS)',
        skills: [
          'Amazon S3', 'AWS Glue', 'Amazon Redshift', 'Amazon Athena', 'Amazon EMR', 'Amazon Kinesis',
          'AWS Lambda', 'Amazon SageMaker', 'Amazon EC2', 'Amazon ECS', 'Amazon EKS', 'Amazon RDS',
          'Amazon DynamoDB', 'AWS IAM', 'Amazon CloudWatch',
        ],
      },
      {
        label: 'Google Cloud Platform (GCP)',
        skills: [
          'BigQuery', 'Vertex AI', 'Cloud Storage', 'Dataflow', 'Dataproc', 'Pub/Sub', 'Cloud Composer',
          'Cloud Functions', 'Cloud Run', 'Cloud SQL', 'BigQuery ML',
        ],
      },
      {
        label: 'Microsoft Azure',
        skills: [
          'Azure Data Factory (ADF)', 'Azure Synapse Analytics', 'Azure Databricks', 'Azure Machine Learning',
          'Azure Data Lake Storage (ADLS Gen2)', 'Azure SQL Database', 'Azure Functions', 'Azure Event Hubs',
          'Azure Logic Apps', 'Microsoft Fabric',
        ],
      },
      {
        label: 'Databricks',
        skills: [
          'Databricks Lakehouse Platform', 'Databricks SQL', 'Delta Lake', 'Delta Live Tables (DLT)',
          'Unity Catalog', 'Auto Loader', 'Databricks Workflows', 'Structured Streaming', 'MLflow',
        ],
      },
      {
        label: 'Snowflake',
        skills: [
          'Snowflake Data Cloud', 'Snowpark', 'Snowpipe', 'Snowflake Streams & Tasks', 'Snowflake Cortex AI',
          'Zero-Copy Cloning', 'Time Travel', 'Secure Data Sharing',
        ],
      },
    ],
  },
  {
    id: 'mlops',
    name: 'MLOps, LLMOps & AI Engineering',
    accent: 'violet',
    sentences: [
      'MLOps, LLMOps & AI Engineering: **MLflow**, **Kubeflow**, **Weights & Biases (W&B)**, **Model Registry**, **Model Deployment**, **Model Monitoring**, **Feature Store**, Experiment Tracking, Model Versioning, Continuous Training Pipelines, **CI/CD for Machine Learning**, **LLMOps**, **Prompt Engineering**, PromptOps, AI Platform Engineering, AI Workflow Automation',
    ],
    skills: [
      'MLflow', 'Kubeflow', 'Weights & Biases (W&B)', 'Model Registry', 'Model Deployment', 'Model Monitoring',
      'Feature Store', 'Experiment Tracking', 'Model Versioning', 'Continuous Training Pipelines',
      'CI/CD for Machine Learning', 'LLMOps', 'Prompt Engineering', 'PromptOps', 'AI Platform Engineering',
      'AI Workflow Automation',
    ],
  },
  {
    id: 'software-devops',
    name: 'Software Engineering & DevOps',
    accent: 'emerald',
    sentences: [
      'Software Engineering & DevOps: **Data Structures & Algorithms (DSA)**, **Object-Oriented Programming (OOP)**, Functional Programming, Software Engineering Principles, **Design Patterns**, **System Design**, **Distributed Systems**, Concurrent Programming, Parallel Computing, Scalable Architecture, **REST APIs**, **FastAPI**, Flask, Streamlit, **Docker**, **Kubernetes**, **Git**, **GitHub**, **GitHub Actions**, Jenkins, **Terraform**, **Infrastructure as Code (IaC)**, **CI/CD Pipelines**, **Microservices Architecture**',
    ],
    skills: [
      'Data Structures & Algorithms (DSA)', 'Object-Oriented Programming (OOP)', 'Functional Programming',
      'Software Engineering Principles', 'Design Patterns', 'System Design', 'Distributed Systems',
      'Concurrent Programming', 'Parallel Computing', 'Scalable Architecture', 'REST APIs', 'FastAPI', 'Flask',
      'Streamlit', 'Docker', 'Kubernetes', 'Git', 'GitHub', 'GitHub Actions', 'Jenkins', 'Terraform',
      'Infrastructure as Code (IaC)', 'CI/CD Pipelines', 'Microservices Architecture',
    ],
  },
  {
    id: 'frameworks',
    name: 'AI/ML Frameworks & Libraries',
    accent: 'cyan',
    sentences: [
      'AI/ML Frameworks & Libraries: **NumPy**, **Pandas**, SciPy, **Scikit-learn**, **TensorFlow**, Keras, **PyTorch**, **Hugging Face Transformers**, **LangChain**, **LangGraph**, **LlamaIndex**, **XGBoost**, LightGBM, CatBoost, **OpenCV**, spaCy, NLTK',
    ],
    skills: [
      'NumPy', 'Pandas', 'SciPy', 'Scikit-learn', 'TensorFlow', 'Keras', 'PyTorch', 'Hugging Face Transformers',
      'LangChain', 'LangGraph', 'LlamaIndex', 'XGBoost', 'LightGBM', 'CatBoost', 'OpenCV', 'spaCy', 'NLTK',
    ],
  },
  {
    id: 'dev-tools',
    name: 'Development & Collaboration Tools',
    accent: 'amber',
    sentences: [
      'Development & Collaboration Tools: **Jupyter Notebook**, **Google Colab**, **Visual Studio Code**, IntelliJ IDEA, **Postman**, **Linux**, **Jira**, Confluence',
    ],
    skills: [
      'Jupyter Notebook', 'Google Colab', 'Visual Studio Code', 'IntelliJ IDEA', 'Postman', 'Linux', 'Jira',
      'Confluence',
    ],
  },
];
