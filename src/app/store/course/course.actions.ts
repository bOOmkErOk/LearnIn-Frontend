import { AddLessonRequest, CreateCourseRequest, UpdateCourseRequest, UpdateLessonRequest } from "../../core/models/course.models"

export class CreateCourse {
    static readonly type = '[Course] Create Course'
    constructor(public payload: CreateCourseRequest) {}
}

export class UpdateCourse {
    static readonly type = '[Course] Update Course'

    constructor(public id: number, public payload: UpdateCourseRequest) {}
}

export class DeleteCourse {
    static readonly type = '[Course] Delete Course'
    constructor(public id: number) {}
}

export class LoadCourses {
  static readonly type = '[Course] Load Courses';
}

export class LoadCourseById {
  static readonly type = '[Course] Load Course By Id';
  constructor(public id: number) {}
}

export class LoadCourseLessons {
  static readonly type = '[Course] Load Course Lessons';
  constructor(public courseId: number) {}
}

export class AddLesson {
  static readonly type = '[Course] Add Lesson';
  constructor(public payload: AddLessonRequest) {}
}

export class UpdateLesson {
  static readonly type = '[Course] Update Lesson';
  constructor(public id: number, public payload: UpdateLessonRequest) {}
}

export class DeleteLesson {
  static readonly type = '[Course] Delete Lesson';
  constructor(public id: number) {}
}