package com.studyplanner.service;

import com.studyplanner.model.Plan;
import com.studyplanner.repository.PlanRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PlanService {

    private final PlanRepository repository;

    public PlanService(PlanRepository repository) {
        this.repository = repository;
    }

    // 🔥 CREATE PLAN
    public Plan createPlan(String name) {
        return repository.save(new Plan(name));
    }

    // 🔥 GET ALL PLANS
    public List<Plan> getAllPlans() {
        return repository.findAll();
    }
}