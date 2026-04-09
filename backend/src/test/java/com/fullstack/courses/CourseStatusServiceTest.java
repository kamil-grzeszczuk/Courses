package com.fullstack.courses;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

import java.time.Clock;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.fullstack.courses.exeptions.CourseChangeArchivedException;
import com.fullstack.courses.services.CourseStatusService;


class CourseStatusServiceTest {

    private CoursesRepository repository;
    private Clock clock;
    private CourseStatusService service;

    @BeforeEach
    void setup() {
        repository = mock(CoursesRepository.class);
        clock = Clock.fixed(Instant.parse("2024-01-01T10:00:00Z"), ZoneId.of("UTC"));
        service = new CourseStatusService(repository, clock);
    }

    @Test
    void shouldUpdateStatusToPublished() {
        Course course = new Course();
        course.setId(1L);
        course.setStatus(CourseStatus.DRAFT);

        when(repository.findById(1L)).thenReturn(Optional.of(course));
        when(repository.save(any())).thenAnswer(i -> i.getArgument(0));

        Course result = service.updateStatus(1L, CourseStatus.PUBLISHED);

        assertEquals(CourseStatus.PUBLISHED, result.getStatus());
        assertEquals(LocalDateTime.of(2024, 1, 1, 10, 0), result.getPublishDate());
    }

    @Test
    void shouldThrowWhenArchived() {
        Course course = new Course();
        course.setId(1L);
        course.setStatus(CourseStatus.ARCHIVED);

        when(repository.findById(1L)).thenReturn(Optional.of(course));

        assertThrows(CourseChangeArchivedException.class,
                () -> service.updateStatus(1L, CourseStatus.PUBLISHED));
    }
}