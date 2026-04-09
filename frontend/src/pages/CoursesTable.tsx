import { useEffect, useState } from "react";
import { getCourses, deleteCourse } from "../api/courses";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Button, Stack
} from "@mui/material";
import { type Course } from "../types/Course";
import { useNavigate } from "react-router-dom";
import CourseChangeStatusDialog from "../components/CourseChangeStatusDialog";

export default function CoursesTable() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState<Course[]>([]);

  const load = () => {
    getCourses().then(res => setCourses(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = (id: number) => {
    deleteCourse(id).then(() => load());
  };

  return (
    <>
      <Button
        variant="contained"
        color="primary"
        onClick={() => navigate("/courses/add")}
      >
        Add new course
      </Button>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Duration</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Created At</TableCell>
              <TableCell>Publish Date</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {courses.map((c) => (
              <TableRow key={c.id}>
                <TableCell>{c.title}</TableCell>
                <TableCell>{c.description}</TableCell>
                <TableCell>{c.duration}</TableCell>
                <TableCell>{c.status}</TableCell>
                <TableCell>{c.createdAt ? new Date(c.createdAt).toLocaleString() : "-"}</TableCell>
                <TableCell>{c.publishDate ? new Date(c.publishDate).toLocaleString() : "-"}</TableCell>

                <TableCell>
                  <Stack direction="row" spacing={1}>
                    <Button
                      variant="outlined"
                      disabled={c.status === "ARCHIVED"}
                      onClick={() => navigate(`/courses/edit/${c.id}`)}
                    >
                      Edit
                    </Button>

                    <CourseChangeStatusDialog
                      course={c}
                      onStatusChanged={() => load()}
                    />

                    <Button
                      variant="contained"
                      color="error"
                      disabled={c.status === "ARCHIVED"}
                      onClick={() => handleDelete(c.id)}
                    >
                      Delete
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>

        </Table>

      </TableContainer>
    </>
  );
}
