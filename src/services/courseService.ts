import { api } from "./api";
import type { Course, CoursesApiResponse } from "../types/course";

export const courseService = {
  /**
   * trae todos los cursos con un usuario autenticado
   * API retorna los cursos
   * @throws Errors  403  o 500
   */
  getCourses: async (): Promise<Course[]> => {
    const response = await api.get<CoursesApiResponse>("/courses");
    return response.data.body.courses;
  },
};
