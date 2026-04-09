package com.fullstack.courses.exeptions;

public class CourseNotFoundException extends RuntimeException {
  public CourseNotFoundException(Long id) {
    super("Could not find course " + id);
  }
}
