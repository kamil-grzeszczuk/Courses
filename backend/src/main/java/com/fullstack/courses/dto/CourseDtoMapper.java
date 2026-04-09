package com.fullstack.courses.dto;

import com.fullstack.courses.Course;

public class CourseDtoMapper {

    public static Course convertToEntity(CourseCreateDto courseDto) {
        Course course = new Course();
        course.setTitle(courseDto.getTitle());
        course.setDescription(courseDto.getDescription());
        course.setDuration(courseDto.getDuration());
        return course;
    }

}