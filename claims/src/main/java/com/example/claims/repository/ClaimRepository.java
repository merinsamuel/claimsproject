package com.example.claims.repository;

import com.example.claims.dto.ClaimDTO;
import com.example.claims.model.Claim;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClaimRepository extends JpaRepository<Claim, Long> {

    @Query(value = """
        SELECT
            c.claim_id AS claimId,
            c.claim_number AS claimNumber,
            cs.claimant_status_desc AS status,
            e.examiner_desc AS examinerName,
            ao.adjusting_office_desc AS officeName,
            c.state_code AS jurisdiction,
            to_char(c.incident_date, 'YYYY-MM-DD') AS incidentDate,
            to_char(c.add_date, 'YYYY-MM-DD') AS addDate,

            -- Combine first_name + last_name from claimant table, remove duplicates
            STRING_AGG(DISTINCT cl.first_name || ' ' || cl.last_name, ', ') AS claimantName,

            u.underwriter_name AS underwriterName,
            mp.master_policy_number AS masterPolicy,
            ls.state_desc AS lossState,
            emp.employer_name AS employerName,

            -- Injuries from claim_injury + body_part, remove duplicates
            STRING_AGG(DISTINCT bp.body_part_desc || ' (' || ci.injury_desc || ')', ', ') AS injuries

        FROM claim c
        LEFT JOIN examiner e ON c.examiner_code = e.examiner_code
        LEFT JOIN adjusting_office ao ON c.adjusting_office_code = ao.adjusting_office_code
        LEFT JOIN claimant_status cs ON c.claim_status_code = cs.claimant_status_code
        LEFT JOIN underwriter u ON c.underwriter_code = u.underwriter_id
        LEFT JOIN master_policy mp ON c.master_claim_number = mp.master_policy_number
        LEFT JOIN employer emp ON mp.employer_id = emp.employer_id
        LEFT JOIN loss_state ls ON c.loss_state_code = ls.state_code
        LEFT JOIN claim_injury ci ON c.claim_id = ci.claim_id
        LEFT JOIN body_part bp ON ci.body_part_code = bp.body_part_code
        LEFT JOIN claimant cl ON c.claim_id = cl.claim_id

        GROUP BY
            c.claim_id, c.claim_number, cs.claimant_status_desc, e.examiner_desc,
            ao.adjusting_office_desc, c.state_code, c.incident_date, c.add_date,
            u.underwriter_name, mp.master_policy_number, ls.state_desc, emp.employer_name
        """, nativeQuery = true)
    List<ClaimDTO> findAllClaimsWithNames();
}
