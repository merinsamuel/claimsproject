package com.example.claims.dto;

public interface ClaimDTO {

    Long getClaimId();
    String getClaimNumber();
    String getStatus();
    String getExaminerName();
    String getOfficeName();
    String getJurisdiction();
    String getIncidentDate();
    String getAddDate();

    String getClaimantName();
    String getUnderwriterName();
    String getMasterPolicy();
    String getLossState();
    String getBillReviewVendor();
    String getPolicyNumber();
    String getCoverageDescription();
    String getClaimCoverage();
    String getEmployerName();

    String getInjuries(); // aggregated injuries
}
