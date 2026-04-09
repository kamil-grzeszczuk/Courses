package com.fullstack.courses.dto;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class CourseCreateDto {
    private String title;
    private String description;
    private int duration;
}
