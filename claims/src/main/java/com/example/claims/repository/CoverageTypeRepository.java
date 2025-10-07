package com.example.claims.repository;

import com.example.claims.model.CoverageType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CoverageTypeRepository extends JpaRepository<CoverageType, Integer> {
}