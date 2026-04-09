import type { CourseStatus } from "./CourseStatus";

export interface Course {
    id: number;
    title: string
    description: string;
    duration: number;
    status: CourseStatus;
    createdAt: Date;
    publishDate: Date;
}
