export interface Claim {
  id: string;
  claimNumber: string;
  policyNumber: string;
  claimantName: string;
  claimantFirstName: string;
  claimantLastName: string;
  claimantId: number;
  claimantSuffix: string;
  incidentDate: Date;
  incidentDateStr: string;
  status: string;
  statusFlag: string;
  insured: string;
  examiner: string;
  examinerId: string;
  ssn: string;
  lossState: string;
  lossStateCode: string;
  programId: string;
  programDesc: string;
  insuranceType: number;
  insuranceTypeDesc: string;
  adjustingOfficeCode: string;
  adjustingOfficeDesc: string;
  org1: string;
  org2: string;
  org3: string;
  org4: string;
  addDate: Date;
  closedDate: Date | null;
}

export interface ClaimsResponse {
  items: Claim[];
  page: number;
  pageSize: number;
  total: number;
}