import { BrowserRouter, Routes, Route } from "react-router-dom";
import CoursesTable from "./pages/CoursesTable";
import AddCourse from "./pages/AddCourse";
import EditCourse from "./pages/EditCourse";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CoursesTable />} />
        <Route path="/courses/add" element={<AddCourse />} />
        <Route path="/courses/edit/:id" element={<EditCourse />} />
      </Routes>
    </BrowserRouter>
  );
}
