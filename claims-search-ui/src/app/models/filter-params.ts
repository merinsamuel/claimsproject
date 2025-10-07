export interface FilterParams {
  q?: string;
  status?: string[];
  claimNumber?: string;
  policyNumber?: string;
  claimantName?: string;
  ssn?: string;
  incidentDateStart?: string;
  incidentDateEnd?: string;
  lossState?: string[];
  program?: string[];
  insuranceType?: number[];
  examiner?: string[];
  organization?: string[];
  sort?: string;
  page?: number;
  pageSize?: number;
}