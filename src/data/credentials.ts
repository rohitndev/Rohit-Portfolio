import type { Credential } from '@/types';

export const credentials: Credential[] = [
  {
    id: 'aws-ml',
    title: 'AWS Certified Machine Learning — Specialty',
    provider: 'AWS',
    track: 'Machine Learning Engineering on AWS',
    image: '/assets/certificates/aws-machine-learning.png',
    accent: 'amber',
    verifyUrl: 'https://www.credly.com/badges/f5dd10a5-3e26-4a5e-a11b-46c91521bcdb/public_url',
  },
  {
    id: 'gcp-de',
    title: 'Google Cloud Certified Professional Data Engineer',
    provider: 'Google Cloud',
    track: 'Data Engineering & Pipelines on GCP',
    image: '/assets/certificates/google-data-engineer.png',
    accent: 'cyan',
    verifyUrl: 'https://www.credly.com/badges/fa37229f-a6d7-4840-b3ee-f0105c7c01f8/public_url',
  },
  {
    id: 'azure-ds',
    title: 'Microsoft Certified: Azure Data Scientist Associate',
    provider: 'Microsoft Azure',
    track: 'Data Science & ML on Azure',
    image: '/assets/certificates/azure-data-scientist.png',
    accent: 'violet',
    verifyUrl: 'https://learn.microsoft.com/api/credentials/share/en-us/ROHITN-1036/284BE563B3C3D9E8?sharingId=B93064F3D1F18B99',
  },
];
