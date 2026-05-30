package com.studyplanner.controller;

import com.studyplanner.model.Plan;
import com.studyplanner.service.PlanService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/plans")
@CrossOrigin("*")
public class PlanController {

    private final PlanService service;

    public PlanController(PlanService service) {
        this.service = service;
    }

    // 🔥 CREATE PLAN
    @PostMapping
    public Plan createPlan(@RequestParam String name) {
        return service.createPlan(name);
    }

    // 🔥 GET ALL PLANS
    @GetMapping
    public List<Plan> getAllPlans() {
        return service.getAllPlans();
    }
}