import type { ReactNode } from 'react';

/**
 * Emphasis mirrors the source profile document, which bolds: (1) every quantified
 * metric/number, (2) named technologies & tools, and (3) proper nouns (schemes,
 * institutions, project / media names). All rendered in bold accent-blue to match
 * the site's emphasis language.
 *
 * Curated terms — longer phrases must precede any shorter phrase they contain.
 */
const TERMS = [
  // Schemes / institutions / programmes
  'Promoting Innovations in Individuals, Startups and MSMEs (PRISM) Scheme',
  'Department of Scientific and Industrial Research (DSIR)',
  'Frontier Electrocomponents and Systems Pvt Ltd',
  'Vellore Institute of Technology (VIT University)',
  'Ministry of Science and Technology (MST)',
  'National Carbon Management Program',
  'TDConnex Chennai India Pvt Ltd',
  'Prime Minister’s Office (PMO)',
  "Prime Minister's Office (PMO)",
  'Government of India (GOI)',
  'Government of India',
  // Roles / credentials
  'Director (DIN: 10337512)',
  'Business & Data Analytics',
  'Computer Science and Engineering',
  'M.Tech. (Integrated)',
  // Project / media / recognition names
  'Retrieval-Augmented Generation (RAG)',
  'Pollination-as-a-Service (PaaS)',
  'The New Indian Express',
  'The Better India',
  'AI Impact Summit 2026',
  'A+ Grade Distinction',
  'Autonomous Beehives',
  'Student Innovator',
  'Pull Shark',
  // Domains
  'Environmental Analytics', 'Sustainability Analytics', 'Precision Agriculture', 'Precision Farming',
  'Predictive Analytics', 'Artificial Intelligence', 'Internet of Things', 'Machine Learning',
  'Climate Technology', 'Edge Computing', 'Cloud Analytics', 'Data Engineering', 'Business Analytics',
  'Generative AI', 'Deep Learning', 'Data Science', 'Smart Apiculture', 'AgriTech',
  // Technologies / tools / frameworks (bolded in the document's tech-stack lines)
  'Raspberry Pi 5', 'Arduino Nano', 'Azure Data Factory', 'Gradient Boosting', 'Ensemble Learning',
  'Random Forest', 'Jupyter Notebook', 'Scikit-Learn', 'Power Query', 'ThingsPeak', 'Databricks',
  'Snowflake', 'Power BI', 'Matplotlib', 'AWS Glue', 'PySpark', 'XGBoost', 'Tableau', 'Seaborn',
  'AWS S3', 'Flutter', 'Pandas', 'NumPy', 'Python', 'AUC-ROC', 'CI/CD', 'CTEs', 'DAX', 'SQL', 'YoY',
];

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Quantified metrics: currency (incl. ranges like ₹3–5 crore / ₹45–70 lakh),
// plain ranges, K/M/B counts, %, ×, +, and unit suffixes.
const METRIC =
  String.raw`(?:₹\s?\d[\d.,]*(?:\s?[–-]\s?\d[\d.,]*)?(?:\s?(?:[Ll]akhs?|[Cc]rores?))?|Rs\.?\s?\d[\d.,]*(?:\s?[–-]\s?\d[\d.,]*)?(?:\s?(?:[Ll]akhs?|[Cc]rores?))?|\d[\d.,]*\s?[–-]\s?\d[\d.,]*\+?%?|\d[\d.,]*[KMB]\+?|\d[\d.,]*\s?(?:%|×|\+|mAh|V\b))`;

// Word-boundary the alphanumeric-edged terms so short tokens (SQL, Git, Python)
// never match inside a larger word (e.g. NoSQL, GitHub).
const termRe = (t: string) =>
  (/^[A-Za-z0-9]/.test(t) ? '(?<![A-Za-z0-9])' : '') +
  escapeRe(t) +
  (/[A-Za-z0-9]$/.test(t) ? '(?![A-Za-z0-9])' : '');

const RE = new RegExp(`(${METRIC}|${TERMS.map(termRe).join('|')})`, 'g');

/** Wrap matched metrics / terms in bold accent-blue. Returns inline-safe ReactNodes. */
export function highlight(text: string): ReactNode {
  const parts = text.split(RE);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-accent">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}
