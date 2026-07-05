import type { OpenSourceRepo } from '@/types';

export const openSourceStatement =
  'Contributed across open-source machine-learning, AI security, RAG safety and predictive analytics repositories.';

export const openSourceRepos: OpenSourceRepo[] = [
  {
    id: 'rag-guardrails',
    name: 'RAG Guardrails',
    owner: 'mr-bala-kavi',
    url: 'https://github.com/mr-bala-kavi/RAG-Guardrails',
    focus: 'Safety & guardrails for retrieval-augmented generation pipelines.',
  },
  {
    id: 'ai-security-lab',
    name: 'AI Security Lab',
    owner: 'mr-bala-kavi',
    url: 'https://github.com/mr-bala-kavi/AI-Security-Lab',
    focus: 'Experiments and tooling for adversarial robustness and AI security.',
  },
  {
    id: 'ai-password-checker',
    name: 'AI Password Checker',
    owner: 'mr-bala-kavi',
    url: 'https://github.com/mr-bala-kavi/ai-password-checker',
    focus: 'ML-assisted password strength and credential-risk analysis.',
  },
  {
    id: 'uber-ride-prediction',
    name: 'Uber Ride Prediction',
    owner: 'Thirumurugan240',
    url: 'https://github.com/Thirumurugan240/Uber-Ride-Prediction-',
    focus: 'Predictive modelling of ride demand and fare estimation.',
  },
  {
    id: 'ml-price-prediction',
    name: 'ML Project Price Prediction',
    owner: 'Thirumurugan240',
    url: 'https://github.com/Thirumurugan240/ML_Project_Price_Prediction',
    focus: 'Regression-based price-prediction analytics on tabular data.',
  },
];
