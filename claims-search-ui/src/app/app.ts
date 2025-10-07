import { Component, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface Claim {
  claimId: number;
  claimNumber: string;
  status: string;
  examinerName: string;
  officeName: string;
  jurisdiction: string;
  incidentDate: string;
  addDate: string;

  // optional fields
  stateCode?: string;
  claimantName?: string;      // <-- ADD THIS
  firstName?: string;
  lastName?: string;
  ssn?: string;
  type?: string;
  brokerName?: string;
  masterPolicy?: string;
  underwriterName?: string;
  employerName?: string;
  accepted?: string;
  denied?: string;
  closed?: string;
  employeeNumber?: string;
  jurisdictionClaimNumber?: string;
  bodyPart?: string;
  org1?: string;
  org2?: string;
  injuries?: string;
  lossState?: string;
}


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent implements OnInit {
  title = signal('claims-search-ui');

  claims: Claim[] = [];
  displayedClaims: Claim[] = [];

  searchForm = new FormGroup({
    firstName: new FormControl(''),
    lastName: new FormControl(''),
    claimNumber: new FormControl(''),
    fromDate: new FormControl(''),
    toDate: new FormControl(''),
    ssn: new FormControl(''),
    status: new FormControl(''),
    adjustingOffice: new FormControl('')
  });

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<Claim[]>('http://localhost:8080/api/claims').subscribe({
      next: (data) => {
		this.claims = data.map((c) => ({
		  claimId: c.claimId ?? 0,
		  claimNumber: c.claimNumber ?? '-',
		  status: c.status ?? '-',
		  examinerName: c.examinerName ?? '-',
		  officeName: c.officeName ?? '-',
		  jurisdiction: c.jurisdiction ?? '-',
		  incidentDate: c.incidentDate ?? '',
		  addDate: c.addDate ?? '',
		  stateCode: c.stateCode ?? '-',
		  claimantName: c.claimantName ? c.claimantName.split(',')[0].trim() : '-', // <-- first name only
		  firstName: c.firstName ?? '',
		  lastName: c.lastName ?? '',
		  ssn: c.ssn ?? '-',
		  type: c.type ?? '-',
		  brokerName: c.brokerName ?? '-',
		  masterPolicy: c.masterPolicy ?? '-',
		  underwriterName: c.underwriterName ?? '-',
		  employerName: c.employerName ?? '-',
		  accepted: c.accepted ?? '-',
		  denied: c.denied ?? '-',
		  closed: c.closed ?? '-',
		  employeeNumber: c.employeeNumber ?? '-',
		  jurisdictionClaimNumber: c.jurisdictionClaimNumber ?? '-',
		  bodyPart: c.bodyPart ?? c.injuries ?? '-',
		  org1: c.org1 ?? '-',
		  org2: c.org2 ?? '-',
		  lossState: c.lossState ?? '-'
		}));


        this.displayedClaims = [...this.claims];
        console.log('✅ Claims normalized:', this.claims);
      },
      error: (err) => console.error('❌ Error fetching claims:', err)
    });
  }

  doSearch() {
    const form = this.searchForm.value;
    this.displayedClaims = this.claims.filter(claim =>
      (!form.firstName || claim.firstName?.toLowerCase().includes(form.firstName.toLowerCase())) &&
      (!form.lastName || claim.lastName?.toLowerCase().includes(form.lastName.toLowerCase())) &&
      (!form.claimNumber || claim.claimNumber.includes(form.claimNumber)) &&
      (!form.status || claim.status === form.status) &&
      (!form.adjustingOffice || claim.officeName === form.adjustingOffice) &&
      (!form.ssn || claim.ssn?.includes(form.ssn)) &&
      (!form.fromDate || new Date(claim.incidentDate) >= new Date(form.fromDate)) &&
      (!form.toDate || new Date(claim.incidentDate) <= new Date(form.toDate))
    );
  }

  doReset() {
    this.searchForm.reset();
    this.displayedClaims = [...this.claims];
  }

  getResultsCount(): number {
    return this.displayedClaims.length;
  }
}
