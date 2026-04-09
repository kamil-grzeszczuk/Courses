package com.fullstack.courses.exeptions;

import com.fullstack.courses.CourseStatus;

public class CourseChangeArchivedException extends RuntimeException {
  public CourseChangeArchivedException(Long id) {
    super("Cannot change course " + id + ", because it has a status: " + CourseStatus.ARCHIVED);
  }
}
