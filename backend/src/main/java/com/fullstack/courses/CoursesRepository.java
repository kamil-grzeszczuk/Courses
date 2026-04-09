package com.fullstack.courses;

import org.springframework.data.jpa.repository.support.JpaRepositoryImplementation;

public interface CoursesRepository extends JpaRepositoryImplementation<Course, Long> {

}
