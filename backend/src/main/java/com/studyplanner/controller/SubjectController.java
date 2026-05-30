package com.studyplanner.controller;

import com.studyplanner.dto.SubjectDTO;
import com.studyplanner.service.SubjectService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/subjects")
@CrossOrigin(origins = "*")
public class SubjectController {

    private final SubjectService service;

    public SubjectController(SubjectService service) {
        this.service = service;
    }

    // 🔥 UPDATED: GET SUBJECTS BY PLAN
    @GetMapping
public List<SubjectDTO> getSubjects() {
    return service.getAllSubjects();
}

    @GetMapping("/{id}")
    public SubjectDTO getSubject(@PathVariable Long id) {
        return service.getSubjectById(id);
    }

    // 🔥 CREATE SUBJECT WITH PLAN
    @PostMapping
public ResponseEntity<SubjectDTO> createSubject(
        @Valid @RequestBody SubjectDTO subjectDTO) {

    SubjectDTO created = service.createSubject(subjectDTO);
    return ResponseEntity.status(201).body(created);
}

    @PutMapping("/{id}")
    public SubjectDTO updateSubject(@PathVariable Long id, @Valid @RequestBody SubjectDTO subjectDTO) {
        return service.updateSubject(id, subjectDTO);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSubject(@PathVariable Long id) {
        service.deleteSubject(id);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/all")
    public ResponseEntity<Void> deleteAllSubjects() {
        service.deleteAllSubjects();
        return ResponseEntity.noContent().build();
    }
}