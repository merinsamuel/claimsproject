package com.example.claims.controller;

import com.example.claims.dto.ClaimDTO;
import com.example.claims.model.Claim;
import com.example.claims.repository.ClaimRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/claims")
@CrossOrigin(origins = "http://localhost:4200")
public class ClaimController {

    @Autowired
    private ClaimRepository claimRepository;

    // Get all claims with joined names (DTO)
    @GetMapping
    public List<ClaimDTO> getClaims() {
        return claimRepository.findAllClaimsWithNames();
    }

    // Create a new claim (still uses entity)
    @PostMapping
    public Claim createClaim(@RequestBody Claim claim) {
        return claimRepository.save(claim);
    }

    // Update an existing claim
    @PutMapping("/{id}")
    public Claim updateClaim(@PathVariable Long id, @RequestBody Claim claimDetails) {
        return claimRepository.findById(id).map(claim -> {
            claim.setClaimStatusCode(claimDetails.getClaimStatusCode());
            claim.setClaimNumber(claimDetails.getClaimNumber());
            claim.setExaminerCode(claimDetails.getExaminerCode());
            claim.setAdjustingOfficeCode(claimDetails.getAdjustingOfficeCode());
            claim.setStateCode(claimDetails.getStateCode());
            claim.setIncidentDate(claimDetails.getIncidentDate());
            claim.setAddDate(claimDetails.getAddDate());
            return claimRepository.save(claim);
        }).orElse(null);
    }

    // Delete a claim
    @DeleteMapping("/{id}")
    public void deleteClaim(@PathVariable Long id) {
        claimRepository.deleteById(id);
    }
}
