package com.studyplanner.service;

import com.studyplanner.dto.SubjectDTO;
import com.studyplanner.model.Plan;
import com.studyplanner.model.Subject;
import com.studyplanner.repository.PlanRepository;
import com.studyplanner.repository.SubjectRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class SubjectService {

    private final SubjectRepository repository;
    private final PlanRepository planRepository;

    public SubjectService(SubjectRepository repository, PlanRepository planRepository) {
        this.repository = repository;
        this.planRepository = planRepository;
    }

    // 🔥 NEW - GET ALL SUBJECTS (Frontend Compatibility)
    public List<SubjectDTO> getAllSubjects() {
        return repository.findAll()
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    // 🔥 NEW - CREATE SUBJECT WITHOUT PLAN (Frontend Compatibility)
    public SubjectDTO createSubject(SubjectDTO dto) {

        Subject subject = fromDto(dto);

        Subject saved = repository.save(subject);

        return toDto(saved);
    }

    // 🔥 OLD - GET SUBJECTS BY PLAN
    public List<SubjectDTO> getSubjectsByPlan(Long planId) {

        if (!planRepository.existsById(planId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Plan not found");
        }

        return repository.findByPlanId(planId)
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public SubjectDTO getSubjectById(Long id) {
        return repository.findById(id)
                .map(this::toDto)
                .orElseThrow(() ->
                        new ResponseStatusException(HttpStatus.NOT_FOUND, "Subject not found"));
    }

    // 🔥 OLD - CREATE SUBJECT WITH PLAN
    public SubjectDTO createSubject(Long planId, SubjectDTO dto) {

        Plan plan = planRepository.findById(planId)
                .orElseThrow(() ->
                        new ResponseStatusException(HttpStatus.NOT_FOUND, "Plan not found"));

        Subject subject = fromDto(dto);
        subject.setPlan(plan);

        Subject saved = repository.save(subject);

        return toDto(saved);
    }

    public SubjectDTO updateSubject(Long id, SubjectDTO dto) {

        Subject existing = repository.findById(id)
                .orElseThrow(() ->
                        new ResponseStatusException(HttpStatus.NOT_FOUND, "Subject not found"));

        existing.setName(dto.getName());
        existing.setDescription(dto.getDescription());
        existing.setDifficulty(dto.getDifficulty());

        return toDto(repository.save(existing));
    }

    public void deleteSubject(Long id) {

        if (!repository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Subject not found");
        }

        repository.deleteById(id);
    }

    public void deleteAllSubjects() {
        repository.deleteAll();
    }

    // ---------------- DTO Conversion ----------------

    private SubjectDTO toDto(Subject subject) {
        return new SubjectDTO(
                subject.getId(),
                subject.getName(),
                subject.getDescription(),
                subject.getDifficulty()
        );
    }

    private Subject fromDto(SubjectDTO dto) {

        Subject subject = new Subject();

        subject.setName(dto.getName());
        subject.setDescription(dto.getDescription());
        subject.setDifficulty(dto.getDifficulty());

        return subject;
    }
}