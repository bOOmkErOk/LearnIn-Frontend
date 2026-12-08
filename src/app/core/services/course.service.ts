import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../enviroments/enviroment";
import { AddLessonRequest, Course, CreateCourseRequest, Lesson, UpdateCourseRequest, UpdateLessonRequest } from "../models/course.models";
import { map, Observable } from "rxjs";
import { Apollo, gql } from "apollo-angular";

@Injectable({
    providedIn: 'root'
})

export class CourseService {
  private http = inject(HttpClient);
  private apollo = inject(Apollo);
  private coursesUrl = `${environment.apiUrl}/courses`;
  private lessonsUrl = `${environment.apiUrl}/lessons`;

  // --- REST Mutations ---

   uploadVideo(file: File): Observable<{ url: string }> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<{ url: string }>(`${environment.apiUrl}/videos/upload`, formData);
  }
  
  createCourse(request: CreateCourseRequest): Observable<number> {
    return this.http.post<number>(`${this.coursesUrl}/create`, request);
  }

  updateCourse(courseId: number, request: UpdateCourseRequest): Observable<boolean> {
    return this.http.put<boolean>(`${this.coursesUrl}/update`, {
      courseId,
      courseTitle: request.title,
      courseDescription: request.description,
      promoVideoUrl: request.promoVideoUrl
    });
  }

  deleteCourse(courseId: number): Observable<boolean> {
    return this.http.delete<boolean>(`${this.coursesUrl}/delete`, {
      body: { courseId }
    });
  }

  addLesson(request: AddLessonRequest): Observable<number> {
    return this.http.post<number>(`${this.lessonsUrl}/add`, request);
  }

  updateLesson(lessonId: number, request: UpdateLessonRequest): Observable<boolean> {
    return this.http.put<boolean>(`${this.lessonsUrl}/update`, {
      lessonId,
      title: request.title,
      description: request.description,
      videoUrl: request.videoUrl
    });
  }

  deleteLesson(lessonId: number): Observable<boolean> {
    return this.http.delete<boolean>(`${this.lessonsUrl}/delete`, {
      body: { lessonId }
    });
  }

  // --- GraphQL Queries ---
  getCourses(): Observable<Course[]> {
    return this.apollo
      .query<{ featuredCourses: Course[] }>({
        query: gql`
          query GetFeaturedCourses {
            featuredCourses {
              id
              title
              description
              promoVideoUrl
              teacherId
              totalLessons
              totalDurationSeconds
            }
          }
        `,
        fetchPolicy: 'network-only'
      })
      .pipe(map((result) => result.data!.featuredCourses));
  }

  getCourseById(id: number): Observable<Course> {
    return this.apollo
      .query<{ courseById: Course }>({
        query: gql`
          query GetCourseById($id: Int!) {
            courseById(id: $id) {
              id
              title
              description
              promoVideoUrl
              teacherId
              totalLessons
              totalDurationSeconds
            }
          }
        `,
        variables: { id },
        fetchPolicy: 'network-only'
      })
      .pipe(map((result) => result.data!.courseById));
  }

  getNewCourses(): Observable<Course[]> {
    return this.apollo
      .query<{ newCourses: Course[] }>({
        query: gql`
          query GetNewCourses {
            newCourses {
              id
              title
              description
              promoVideoUrl
              teacherId
              totalLessons
              totalDurationSeconds
            }
          }
        `,
        fetchPolicy: 'network-only'
      })
      .pipe(map((result) => result.data!.newCourses));
  }

  getCourseLessons(courseId: number): Observable<Lesson[]> {
    return this.apollo
      .query<{ courseLessons: Lesson[] }>({
        query: gql`
          query GetCourseLessons($courseId: Int!) {
            courseLessons(courseId: $courseId) {
              id
              title
              description
              videoUrl
              sequenceNumber
              durationSeconds
              courseId
            }
          }
        `,
        variables: { courseId },
        fetchPolicy: 'network-only'
      })
      .pipe(map((result) => result.data!.courseLessons));
  }
}