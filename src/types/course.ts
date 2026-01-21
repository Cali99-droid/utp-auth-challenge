// Course data structure from API
export interface Course {
  id: number;
  name: string;
  price: number;
  description: string;
}

// API response wrapper
export interface CoursesApiResponse {
  statusCode: number;
  body: {
    courses: Course[];
  };
}
