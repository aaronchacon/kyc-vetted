import { CaseStatus, type CaseRow } from '../models/case.model';

/** Synthetic backlog for the compliance console. */
export const CASES: CaseRow[] = [
  {
    id: 'KYC-2040',
    applicant: 'Jonas Weber',
    country: 'DEU',
    risk: 24,
    status: CaseStatus.Approved,
    submitted: '2026-07-21',
  },
  {
    id: 'KYC-2039',
    applicant: 'Amara Diallo',
    country: 'FRA',
    risk: 41,
    status: CaseStatus.InReview,
    submitted: '2026-07-21',
  },
  {
    id: 'KYC-2038',
    applicant: 'Tomás Herrera',
    country: 'MEX',
    risk: 12,
    status: CaseStatus.Approved,
    submitted: '2026-07-20',
  },
  {
    id: 'KYC-2037',
    applicant: 'Priya Natarajan',
    country: 'PRT',
    risk: 87,
    // Kept open on purpose: the high-risk path a visitor can walk end-to-end.
    status: CaseStatus.InReview,
    submitted: '2026-07-20',
  },
  {
    id: 'KYC-2036',
    applicant: 'Lucas Almeida',
    country: 'PRT',
    risk: 33,
    status: CaseStatus.Approved,
    submitted: '2026-07-19',
  },
  {
    id: 'KYC-2035',
    applicant: 'Sofia Marchetti',
    country: 'ESP',
    risk: 19,
    status: CaseStatus.Approved,
    submitted: '2026-07-19',
  },
  {
    id: 'KYC-2034',
    applicant: 'Daniel Kim',
    country: 'ESP',
    risk: 55,
    status: CaseStatus.InReview,
    submitted: '2026-07-18',
  },
  {
    id: 'KYC-2033',
    applicant: 'Nadia Petrova',
    country: 'FRA',
    risk: 28,
    status: CaseStatus.Approved,
    submitted: '2026-07-18',
  },
];
