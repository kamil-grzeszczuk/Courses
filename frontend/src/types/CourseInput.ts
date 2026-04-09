import type { Course } from "./Course";

export type CourseInput = Omit<Course, "id" | "createdAt" | "publishDate" | "status">;
