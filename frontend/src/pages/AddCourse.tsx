import CourseForm from "../components/CourseForm";
import { createCourse } from "../api/courses";
import { useNavigate } from "react-router-dom";
import type { CourseInput } from "../types/CourseInput";

export default function AddCourse() {
    const navigate = useNavigate();

    const handleAdd = async (course: CourseInput) => {
        createCourse(course).then(() => {
            navigate("/");
        });
    };

    return <CourseForm mode="add" onSubmit={handleAdd}/>;
}
