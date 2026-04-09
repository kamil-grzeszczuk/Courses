package com.fullstack.courses.dto;

import java.time.LocalDateTime;

import com.fullstack.courses.CourseStatus;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class CourseResponseDto {
    private Long id;
    private String title;
    private String description;
    private int duration;
    private CourseStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime publishDate;
}
