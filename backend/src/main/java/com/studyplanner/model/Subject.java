package com.studyplanner.model;

import jakarta.persistence.*;

@Entity
@Table(name = "subject")
public class Subject {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(length = 1000)
    private String description;

    @Column(nullable = false)
    private String difficulty;

    // 🔥 EXISTING FIELD
    @Column(nullable = false)
    private Integer studyHours = 0;

    // 🔥 NEW: PLAN RELATION (IMPORTANT)
    @ManyToOne
    @JoinColumn(name = "plan_id")
    private Plan plan;

    public Subject() {
    }

    public Subject(String name, String description, String difficulty) {
        this.name = name;
        this.description = description;
        this.difficulty = difficulty;
        this.studyHours = 0;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getDescription() {
        return description;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public Integer getStudyHours() {
        return studyHours;
    }

    public Plan getPlan() {
        return plan;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
    }

    public void setStudyHours(Integer studyHours) {
        this.studyHours = studyHours;
    }

    public void setPlan(Plan plan) {
        this.plan = plan;
    }
}