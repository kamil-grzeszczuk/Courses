package com.fullstack.courses;

import com.fullstack.courses.dto.CourseCreateDto;
import com.fullstack.courses.dto.CourseUpdateDto;
import com.fullstack.courses.exeptions.CourseChangeArchivedException;
import com.fullstack.courses.exeptions.CourseDeletionArchivedException;
import com.fullstack.courses.exeptions.CourseNotFoundException;
import com.fullstack.courses.services.CoursesService;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;

import java.time.Clock;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Optional;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class CoursesServiceTest {

	private CoursesRepository repository;
	private Clock clock;
	private CoursesService service;

	@BeforeEach
	void setup() {
		repository = mock(CoursesRepository.class);

		clock = Clock.fixed(
				Instant.parse("2024-01-01T10:00:00Z"),
				ZoneId.of("UTC"));

		service = new CoursesService(repository, clock);
	}

	@Test
	void getAll_shouldReturnList() {
		List<Course> courses = List.of(new Course(), new Course());
		when(repository.findAll()).thenReturn(courses);

		List<Course> result = service.getAll();

		assertEquals(2, result.size());
		verify(repository).findAll();
	}

	@Test
	void getById_shouldReturnCourse() {
		Course course = new Course();
		course.setId(1L);

		when(repository.findById(1L)).thenReturn(Optional.of(course));

		Course result = service.getById(1L);

		assertEquals(1L, result.getId());
		verify(repository).findById(1L);
	}

	@Test
	void getById_shouldThrowWhenNotFound() {
		when(repository.findById(1L)).thenReturn(Optional.empty());

		assertThrows(CourseNotFoundException.class,
				() -> service.getById(1L));
	}

	@Test
	void create_shouldSaveNewCourse() {
		CourseCreateDto dto = new CourseCreateDto();
		dto.setTitle("Title");
		dto.setDescription("Desc");
		dto.setDuration(10);

		ArgumentCaptor<Course> captor = ArgumentCaptor.forClass(Course.class);

		service.create(dto);

		verify(repository).save(captor.capture());
		Course saved = captor.getValue();

		assertNull(saved.getId());
		assertEquals("Title", saved.getTitle());
		assertEquals("Desc", saved.getDescription());
		assertEquals(10, saved.getDuration());
		assertEquals(CourseStatus.DRAFT, saved.getStatus());
		assertEquals(LocalDateTime.of(2024, 1, 1, 10, 0), saved.getCreatedAt());
	}

	@Test
	void update_shouldModifyCourse() {
		Course existing = new Course();
		existing.setId(1L);
		existing.setStatus(CourseStatus.DRAFT);

		when(repository.findById(1L)).thenReturn(Optional.of(existing));

		CourseUpdateDto dto = new CourseUpdateDto();
		dto.setTitle("New");
		dto.setDescription("Desc2");
		dto.setDuration(20);

		service.update(1L, dto);

		assertEquals("New", existing.getTitle());
		assertEquals("Desc2", existing.getDescription());
		assertEquals(20, existing.getDuration());
		verify(repository).save(existing);
	}

	@Test
	void update_shouldThrowWhenArchived() {
		Course existing = new Course();
		existing.setId(1L);
		existing.setStatus(CourseStatus.ARCHIVED);

		when(repository.findById(1L)).thenReturn(Optional.of(existing));

		CourseUpdateDto dto = new CourseUpdateDto();
		dto.setTitle("New");
		dto.setDescription("Desc2");
		dto.setDuration(20);

		assertThrows(CourseChangeArchivedException.class,
				() -> service.update(1L, dto));
	}

	@Test
	void delete_shouldRemoveCourse() {
		Course existing = new Course();
		existing.setId(1L);
		existing.setStatus(CourseStatus.DRAFT);

		when(repository.findById(1L)).thenReturn(Optional.of(existing));

		service.delete(1L);

		verify(repository).delete(existing);
	}

	@Test
	void delete_shouldThrowWhenArchived() {
		Course existing = new Course();
		existing.setId(1L);
		existing.setStatus(CourseStatus.ARCHIVED);

		when(repository.findById(1L)).thenReturn(Optional.of(existing));

		assertThrows(CourseDeletionArchivedException.class,
				() -> service.delete(1L));
	}
}