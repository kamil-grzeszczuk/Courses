package com.fullstack.courses.dto;

import com.fullstack.courses.CourseStatus;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class CourseStatusUpdateDto {
    private CourseStatus status;
}