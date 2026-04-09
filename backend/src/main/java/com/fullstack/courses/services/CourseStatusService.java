package com.fullstack.courses.services;

import java.time.Clock;
import java.time.LocalDateTime;

import org.springframework.stereotype.Service;

import com.fullstack.courses.Course;
import com.fullstack.courses.CourseStatus;
import com.fullstack.courses.CoursesRepository;
import com.fullstack.courses.exeptions.CourseChangeArchivedException;
import com.fullstack.courses.exeptions.CourseNotFoundException;

@Service
public class CourseStatusService {

    private final CoursesRepository coursesRepository;
    private final Clock clock;

    public CourseStatusService(CoursesRepository coursesRepository, Clock clock) {
        this.coursesRepository = coursesRepository;
        this.clock = clock;
    }

    public Course updateStatus(Long id, CourseStatus newStatus) {
        Course course = coursesRepository.findById(id)
                .orElseThrow(() -> new CourseNotFoundException(id));

        if (course.getStatus() == CourseStatus.ARCHIVED) {
            throw new CourseChangeArchivedException(id);
        }

        if (course.getStatus() == newStatus) {
            return course;
        }

        course.setStatus(newStatus);

        if (newStatus == CourseStatus.PUBLISHED) {
            course.setPublishDate(LocalDateTime.now(clock));
        }

        return coursesRepository.save(course);
    }
}