package com.example.claims.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "claim")
public class Claim {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "claim_id")
    private Long claimId;

    @Column(name = "claim_number")
    private String claimNumber;

    @Column(name = "claim_status_code")
    private Integer claimStatusCode;

    @Column(name = "examiner_code")
    private String examinerCode;

    @Column(name = "adjusting_office_code")
    private String adjustingOfficeCode;

    @Column(name = "state_code")
    private String stateCode;

    @Column(name = "incident_date")
    private LocalDate incidentDate;

    @Column(name = "add_date")
    private LocalDate addDate;

    @Column(name = "underwriter_code")
    private String underwriterCode;

    @Column(name = "master_claim_number")
    private String masterClaimNumber;

    // Getters and Setters
    // ...
    
    public Long getClaimId() { return claimId; }
    public void setClaimId(Long claimId) { this.claimId = claimId; }
    public String getClaimNumber() { return claimNumber; }
    public void setClaimNumber(String claimNumber) { this.claimNumber = claimNumber; }
    public Integer getClaimStatusCode() { return claimStatusCode; }
    public void setClaimStatusCode(Integer claimStatusCode) { this.claimStatusCode = claimStatusCode; }
    public String getExaminerCode() { return examinerCode; }
    public void setExaminerCode(String examinerCode) { this.examinerCode = examinerCode; }
    public String getAdjustingOfficeCode() { return adjustingOfficeCode; }
    public void setAdjustingOfficeCode(String adjustingOfficeCode) { this.adjustingOfficeCode = adjustingOfficeCode; }
    public String getStateCode() { return stateCode; }
    public void setStateCode(String stateCode) { this.stateCode = stateCode; }
    public LocalDate getIncidentDate() { return incidentDate; }
    public void setIncidentDate(LocalDate incidentDate) { this.incidentDate = incidentDate; }
    public LocalDate getAddDate() { return addDate; }
    public void setAddDate(LocalDate addDate) { this.addDate = addDate; }
    public String getUnderwriterCode() { return underwriterCode; }
    public void setUnderwriterCode(String underwriterCode) { this.underwriterCode = underwriterCode; }
    public String getMasterClaimNumber() { return masterClaimNumber; }
    public void setMasterClaimNumber(String masterClaimNumber) { this.masterClaimNumber = masterClaimNumber; }
}
