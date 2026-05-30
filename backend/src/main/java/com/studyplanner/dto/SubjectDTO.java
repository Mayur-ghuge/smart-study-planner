package com.studyplanner.dto;

import jakarta.validation.constraints.NotBlank;

public class SubjectDTO {

    private Long id;

    @NotBlank(message = "Subject name is required")
    private String name;

    private String description;

    // 🔥 NEW FIELD
    @NotBlank(message = "Difficulty is required")
    private String difficulty;

    public SubjectDTO() {
    }

    public SubjectDTO(Long id, String name, String description, String difficulty) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.difficulty = difficulty;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
    }
}