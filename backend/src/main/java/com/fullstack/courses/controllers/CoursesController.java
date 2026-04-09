package com.fullstack.courses.controllers;

import com.fullstack.courses.Course;
import com.fullstack.courses.dto.CourseCreateDto;
import com.fullstack.courses.dto.CourseUpdateDto;
import com.fullstack.courses.services.CoursesService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
public class CoursesController {

    private final CoursesService coursesService;

    public CoursesController(CoursesService coursesService) {
        this.coursesService = coursesService;
    }

    @GetMapping
    public ResponseEntity<List<Course>> getCourses() {
        return ResponseEntity.ok(coursesService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Course> getCourse(@PathVariable Long id) {
        return ResponseEntity.ok(coursesService.getById(id));
    }

    @PostMapping
    public ResponseEntity<Course> createCourse(@RequestBody CourseCreateDto courseDto) {
        return ResponseEntity.ok(coursesService.create(courseDto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Course> updateCourse(@PathVariable Long id, @RequestBody CourseUpdateDto courseDto) {
        return ResponseEntity.ok(coursesService.update(id, courseDto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCourse(@PathVariable Long id) {
        coursesService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
