package com.fullstack.courses.exeptions;

import com.fullstack.courses.CourseStatus;

public class CourseDeletionArchivedException extends RuntimeException {
  public CourseDeletionArchivedException(Long id) {
    super("Cannot delete course " + id + ", because it has a status: " + CourseStatus.ARCHIVED);
  }
}
