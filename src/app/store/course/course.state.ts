import { Action, Selector, State, StateContext } from "@ngxs/store";
import { Course, Lesson } from "../../core/models/course.models";
import { inject, Injectable } from "@angular/core";
import { CourseService } from "../../core/services/course.service";
import { AddLesson, CreateCourse, DeleteCourse, DeleteLesson, LoadCourseById, LoadCourseLessons, LoadCourses, UpdateCourse, UpdateLesson } from "./course.actions";
import { tap } from "rxjs";

export interface CourseStateModel {
  courses: Course[];
  selectedCourse: Course | null;
  selectedCourseLessons: Lesson[];
  loading: boolean;
}

@State<CourseStateModel>({
  name: 'courses',
  defaults: {
    courses: [],
    selectedCourse: null,
    selectedCourseLessons: [],
    loading: false
  }
})

@Injectable()
export class CourseState {

  private courseService = inject(CourseService);

  // --- Selectors ---
  @Selector()
  static courses(state: CourseStateModel): Course[] {
    return state.courses;
  }

  @Selector()
  static selectedCourse(state: CourseStateModel): Course | null {
    return state.selectedCourse;
  }

  @Selector()
  static selectedCourseLessons(state: CourseStateModel): Lesson[] {
    return state.selectedCourseLessons;
  }

  @Selector()
  static loading(state: CourseStateModel): boolean {
    return state.loading;
  }

  // --- Mutation Actions ---
  @Action(CreateCourse)
  createCourse(ctx: StateContext<CourseStateModel>, action: CreateCourse) {
    ctx.patchState({ loading: true });
    return this.courseService.createCourse(action.payload).pipe(
      tap({
        next: () => ctx.patchState({ loading: false }),
        error: () => ctx.patchState({ loading: false })
      })
    );
  }

  @Action(UpdateCourse)
  updateCourse(ctx: StateContext<CourseStateModel>, action: UpdateCourse) {
    ctx.patchState({ loading: true });
    return this.courseService.updateCourse(action.id, action.payload).pipe(
      tap({
        next: () => {
          const state = ctx.getState();
          const updatedCourses = state.courses.map((course) =>
            course.id === action.id ? { ...course, ...action.payload } : course
          );
          ctx.patchState({ courses: updatedCourses, loading: false });
        },
        error: () => ctx.patchState({ loading: false })
      })
    );
  }

  @Action(DeleteCourse)
  deleteCourse(ctx: StateContext<CourseStateModel>, action: DeleteCourse) {
    ctx.patchState({ loading: true });
    return this.courseService.deleteCourse(action.id).pipe(
      tap({
        next: () => {
          const state = ctx.getState();
          const filteredCourses = state.courses.filter((c) => c.id !== action.id);
          ctx.patchState({ courses: filteredCourses, loading: false });
        },
        error: () => ctx.patchState({ loading: false })
      })
    );
  }

  @Action(LoadCourses)
  loadCourses(ctx: StateContext<CourseStateModel>) {
    ctx.patchState({ loading: true });
    return this.courseService.getCourses().pipe(
      tap({
        next: (courses) => ctx.patchState({ courses, loading: false }),
        error: () => ctx.patchState({ loading: false })
      })
    );
  }

  @Action(LoadCourseById)
  loadCourseById(ctx: StateContext<CourseStateModel>, action: LoadCourseById) {
    ctx.patchState({ loading: true });
    return this.courseService.getCourseById(action.id).pipe(
      tap({
        next: (selectedCourse) => ctx.patchState({ selectedCourse, loading: false }),
        error: () => ctx.patchState({ loading: false })
      })
    );
  }

  @Action(LoadCourseLessons)
  loadCourseLessons(ctx: StateContext<CourseStateModel>, action: LoadCourseLessons) {
    ctx.patchState({ loading: true });
    return this.courseService.getCourseLessons(action.courseId).pipe(
      tap({
        next: (selectedCourseLessons) => ctx.patchState({ selectedCourseLessons, loading: false }),
        error: () => ctx.patchState({ loading: false })
      })
    );
  }

   @Action(AddLesson)
  addLesson(ctx: StateContext<CourseStateModel>, action: AddLesson) {
    ctx.patchState({ loading: true });
    return this.courseService.addLesson(action.payload).pipe(
      tap(() => ctx.patchState({ loading: false }))
    );
  }

  @Action(UpdateLesson)
  updateLesson(ctx: StateContext<CourseStateModel>, action: UpdateLesson) {
    ctx.patchState({ loading: true });
    return this.courseService.updateLesson(action.id, action.payload).pipe(
      tap(() => ctx.patchState({ loading: false }))
    );
  }

  @Action(DeleteLesson)
  deleteLesson(ctx: StateContext<CourseStateModel>, action: DeleteLesson) {
    ctx.patchState({ loading: true });
    return this.courseService.deleteLesson(action.id).pipe(
      tap(() => ctx.patchState({ loading: false }))
    );
  }
}