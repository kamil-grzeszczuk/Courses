import { type CourseStatus } from './../types/CourseStatus';
import axios from "axios";
import { type Course } from "../types/Course";
import type { CourseInput } from "../types/CourseInput";

const api = import.meta.env.VITE_API_URL;
const API_URL = `${api}/courses`;

export const getCourses = () => axios.get<Course[]>(API_URL);
export const getCourse = (id: number) => axios.get<Course>(`${API_URL}/${id}`);
export const createCourse = (course: CourseInput) => axios.post<Course>(API_URL, course);
export const updateCourse = (id: number, course: CourseInput) => axios.put<Course>(`${API_URL}/${id}`, course);
export const deleteCourse = (id: number) => axios.delete<void>(`${API_URL}/${id}`);

// Add axios interceptors
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear auth and redirect to login with error param
      localStorage.removeItem("auth");
      localStorage.removeItem("auth_token");
      window.location.href = "/login?error=unauthorized";
    }
    return Promise.reject(error);
  }
);
// export const changeStatus = (id: number, courseStatus: CourseStatus) => axios.put<Course>(`${API_URL}/${id}/status`, courseStatus, { headers: { "Content-Type": "application/json" }});
// export const changeStatus = (id: number, courseStatus: CourseStatus) => axios.put<Course>(`${API_URL}/${id}/status`, {status: courseStatus});
export const changeStatus = (id: number, courseStatus: CourseStatus) =>
  axios.put<Course>(`${API_URL}/${id}/status`, { status: courseStatus }, {
    headers: { "Content-Type": "application/json" }
  });
