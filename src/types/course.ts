export interface Course {
  id: number;
  name: string;
  price: number;
  description: string;
}

export interface CoursesApiResponse {
  statusCode: number;
  body: {
    courses: Course[];
  };
}
