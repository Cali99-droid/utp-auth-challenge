import { api } from "./api";
import type { Course, CoursesApiResponse } from "../types/course";

/**
 * Course service - handles all course-related API calls
 *
 * The api instance automatically attaches the auth token
 * via the request interceptor, so we don't need to handle
 * authentication here.
 */
export const courseService = {
  /**
   * Fetch all courses for the authenticated user
   * API returns nested structure: { statusCode, body: { courses: [...] } }
   * @throws Error on 403 (forbidden) or 500 (server error)
   */
  getCourses: async (): Promise<Course[]> => {
    const response = await api.get<CoursesApiResponse>("/courses");
    return response.data.body.courses;
  },
};
