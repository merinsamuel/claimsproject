package com.example.claims.repository;

import com.example.claims.model.Claimant;
import com.example.claims.model.ClaimantId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ClaimantRepository extends JpaRepository<Claimant, ClaimantId> {
}