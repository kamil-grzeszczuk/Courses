import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CourseForm from "../components/CourseForm";
import { getCourse, updateCourse } from "../api/courses";
import type { Course } from "../types/Course";
import type { CourseInput } from "../types/CourseInput";

export default function EditCourse() {
  const { id } = useParams();
  const courseId = Number(id);
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);

  useEffect(() => {
    getCourse(courseId).then((res) => setCourse(res.data));
  }, [id]);

  const handleEdit = async (updated: CourseInput) => {
    updateCourse(courseId, updated).then(() => {
      navigate("/");
    });
  };

  if (!course) return <p>Loading...</p>;

  return <CourseForm mode="edit" initialData={course} onSubmit={handleEdit} />;
}
