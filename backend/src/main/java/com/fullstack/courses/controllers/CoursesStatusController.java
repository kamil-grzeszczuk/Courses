package com.fullstack.courses.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fullstack.courses.Course;
import com.fullstack.courses.dto.CourseStatusUpdateDto;
import com.fullstack.courses.services.CourseStatusService;

import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("/api/courses")
public class CoursesStatusController {

    private final CourseStatusService courseStatusService;

    public CoursesStatusController(CourseStatusService courseStatusService) {
        this.courseStatusService = courseStatusService;
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Course> updateStatus(@PathVariable("id") Long id, @RequestBody CourseStatusUpdateDto dto) {
        Course updated = courseStatusService.updateStatus(id, dto.getStatus());
        return ResponseEntity.ok(updated);
    }
}