package com.fullstack.courses.services;

import com.fullstack.courses.Course;
import com.fullstack.courses.CourseStatus;
import com.fullstack.courses.CoursesRepository;
import com.fullstack.courses.dto.CourseCreateDto;
import com.fullstack.courses.dto.CourseDtoMapper;
import com.fullstack.courses.dto.CourseUpdateDto;
import com.fullstack.courses.exeptions.CourseChangeArchivedException;
import com.fullstack.courses.exeptions.CourseDeletionArchivedException;
import com.fullstack.courses.exeptions.CourseNotFoundException;
import org.springframework.stereotype.Service;

import java.time.Clock;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class CoursesService {

    private final CoursesRepository coursesRepository;
    private final Clock clock;

    public CoursesService(CoursesRepository coursesRepository, Clock clock) {
        this.coursesRepository = coursesRepository;
        this.clock = clock;
    }

    public List<Course> getAll() {
        return coursesRepository.findAll();
    }

    public Course getById(Long id) {
        return coursesRepository.findById(id)
                .orElseThrow(() -> new CourseNotFoundException(id));
    }

    public Course create(CourseCreateDto dto) {
        Course course = CourseDtoMapper.convertToEntity(dto);
        course.setId(null);
        course.setCreatedAt(LocalDateTime.now(clock));
        course.setStatus(CourseStatus.DRAFT);
        return coursesRepository.save(course);
    }

    public Course update(Long id, CourseUpdateDto dto) {
        Course course = getById(id);

        if (course.getStatus() == CourseStatus.ARCHIVED) {
            throw new CourseChangeArchivedException(id);
        }

        course.setTitle(dto.getTitle());
        course.setDuration(dto.getDuration());
        course.setDescription(dto.getDescription());

        return coursesRepository.save(course);
    }

    public void delete(Long id) {
        Course course = getById(id);

        if (course.getStatus() == CourseStatus.ARCHIVED) {
            throw new CourseDeletionArchivedException(id);
        }

        coursesRepository.delete(course);
    }
}
