package com.fullstack.courses.dto;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class CourseUpdateDto {
    private String title;
    private String description;
    private int duration;
}
