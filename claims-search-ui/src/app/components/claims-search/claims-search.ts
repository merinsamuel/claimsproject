import { Component, OnInit } from '@angular/core'; // ✅ import OnInit
import { CommonModule } from '@angular/common';
import { ClaimsService } from '../../services/claims'; // ✅ import your service
import { Claim } from '../../models/claim'; // ✅ import Claim interface

@Component({
  selector: 'app-claims-search',
  standalone: true,
  imports: [CommonModule],
  providers: [ClaimsService], // ✅ provide the service here
  templateUrl: './claims-search.html',
})
export class ClaimsSearchComponent implements OnInit {
  claims: Claim[] = [];
  loading = false;

  // Pagination variables
  currentPage: number = 1;
  pageSize: number = 10;
  totalRecords: number = 0;
  totalPages: number = 1;

  constructor(private claimsService: ClaimsService) {} // ✅ service is now injectable

  ngOnInit() {
    this.fetchClaims();
  }

  fetchClaims() {
    this.loading = true;
    this.claimsService.getClaims(this.currentPage, this.pageSize).subscribe((res: any) => {
      this.claims = res.items.map(this.mapClaim); 
      this.totalRecords = res.total;
      this.totalPages = Math.ceil(this.totalRecords / this.pageSize);
      this.loading = false;
    });
  }

  onPageChange(page: number) {
    this.currentPage = page;
    this.fetchClaims();
  }

  mapClaim(data: any): Claim {
    return {
      id: data.claimId,
      claimNumber: data.claimNumber,
      policyNumber: data.policyNumber || '',
      claimantName: data.claimantName || '',
      claimantFirstName: data.claimantFirstName || '',
      claimantLastName: data.claimantLastName || '',
      claimantId: data.claimantId || 0,
      claimantSuffix: data.claimantSuffix || '',
      incidentDate: new Date(data.incidentDate),
      incidentDateStr: data.incidentDate,
      status: data.claimStatusCode === 1 ? 'Open' : 'Closed',
      statusFlag: data.claimStatusCode.toString(),
      insured: data.insured || '',
      examiner: data.examinerCode,
      examinerId: data.examinerId || '',
      ssn: data.ssn || '',
      lossState: data.stateCode || '',
      lossStateCode: data.lossStateCode || '',
      programId: data.programId || '',
      programDesc: data.programDesc || '',
      insuranceType: data.insuranceType || 0,
      insuranceTypeDesc: data.insuranceTypeDesc || '',
      adjustingOfficeCode: data.adjustingOfficeCode,
      adjustingOfficeDesc: data.adjustingOfficeDesc || '',
      org1: data.org1 || '',
      org2: data.org2 || '',
      org3: data.org3 || '',
      org4: data.org4 || '',
      addDate: new Date(data.addDate),
      closedDate: data.closedDate ? new Date(data.closedDate) : null
    };
  }
}
