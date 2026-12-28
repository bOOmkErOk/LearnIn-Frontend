import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Store } from '@ngxs/store';
import { Course, Lesson } from '../../core/models/course.models';
import { AuthState } from '../../store/auth/auth.state';
import { LoadCourses, UpdateCourse, CreateCourse, DeleteCourse, LoadCourseLessons, UpdateLesson, AddLesson, DeleteLesson } from '../../store/course/course.actions';
import { CourseState } from '../../store/course/course.state';
import { CourseService } from '../../core/services/course.service';
import { AvatarUpload } from '../../shared/components/avatar-upload/avatar-upload';

@Component({
  imports: [ReactiveFormsModule, AvatarUpload],
  selector: 'app-teacher-dashboard',
  styleUrl: './teacher-dashboard.scss',
  templateUrl: './teacher-dashboard.html',
})
export class TeacherDashboard implements OnInit {
  private store = inject(Store);
  private courseService = inject(CourseService);

  currentUser = this.store.selectSignal(AuthState.currentUser);
  allCourses = this.store.selectSignal(CourseState.courses);
  lessons = this.store.selectSignal(CourseState.selectedCourseLessons);
  loading = this.store.selectSignal(CourseState.loading);

  myCourses = computed(() =>
    this.allCourses().filter((c) => c.teacherId === this.currentUser().id)
  );

  managedCourse = signal<Course | null>(null);
  editingCourseId = signal<number | null>(null);
  editingLessonId = signal<number | null>(null);
  uploadingPromo = signal(false);
  uploadingLesson = signal(false);

  courseForm = new FormGroup({
    title: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    description: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    promoVideoUrl: new FormControl('', { nonNullable: true, validators: [Validators.required] })
  });

  lessonForm = new FormGroup({
    title: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    description: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    videoUrl: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    sequenceNumber: new FormControl(1, { nonNullable: true, validators: [Validators.required, Validators.min(1)] }),
    durationSeconds: new FormControl(60, { nonNullable: true, validators: [Validators.required, Validators.min(1)] })
  });

  ngOnInit(): void {
    this.store.dispatch(new LoadCourses());
  }

  onSaveCourse(): void {
    if (this.courseForm.invalid) {
      this.courseForm.markAllAsTouched();
      return;
    }

    const payload = this.courseForm.getRawValue();
    const editId = this.editingCourseId();

    const action$ = editId
      ? this.store.dispatch(new UpdateCourse(editId, payload))
      : this.store.dispatch(new CreateCourse(payload));

    action$.subscribe({
      next: () => {
        this.resetCourseForm();
        this.store.dispatch(new LoadCourses());
      }
    });
  }

  onPromoVideoSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    this.uploadingPromo.set(true);
    this.courseService.uploadVideo(file).subscribe({
      next: (res) => {
        this.courseForm.patchValue({ promoVideoUrl: res.url });
        this.uploadingPromo.set(false);
      },
      error: () => this.uploadingPromo.set(false)
    });
  }

  onLessonVideoSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    const tempVideo = document.createElement('video');
    tempVideo.preload = 'metadata';
    tempVideo.onloadedmetadata = () => {
      window.URL.revokeObjectURL(tempVideo.src);
      this.lessonForm.patchValue({ durationSeconds: Math.max(1, Math.round(tempVideo.duration)) });
    };
    tempVideo.src = URL.createObjectURL(file);

    this.uploadingLesson.set(true);
    this.courseService.uploadVideo(file).subscribe({
      next: (res) => {
        this.lessonForm.patchValue({ videoUrl: res.url });
        this.uploadingLesson.set(false);
      },
      error: () => this.uploadingLesson.set(false)
    });
  }
  onEditCourse(course: Course): void {
    this.editingCourseId.set(course.id);
    this.courseForm.patchValue({
      title: course.title,
      description: course.description,
      promoVideoUrl: course.promoVideoUrl
    });
  }

  onDeleteCourse(courseId: number): void {
    this.store.dispatch(new DeleteCourse(courseId)).subscribe({
      next: () => {
        if (this.managedCourse()?.id === courseId) {
          this.managedCourse.set(null);
        }
      }
    });
  }

  resetCourseForm(): void {
    this.editingCourseId.set(null);
    this.courseForm.reset({ title: '', description: '', promoVideoUrl: '' });
  }

  onManageLessons(course: Course): void {
    this.managedCourse.set(course);
    this.resetLessonForm();
    this.store.dispatch(new LoadCourseLessons(course.id));
  }

  onSaveLesson(): void {
    const activeCourse = this.managedCourse();
    if (!activeCourse || this.lessonForm.invalid) {
      this.lessonForm.markAllAsTouched();
      return;
    }

    const raw = this.lessonForm.getRawValue();
    const editId = this.editingLessonId();

    const action$ = editId
      ? this.store.dispatch(new UpdateLesson(editId, raw))
      : this.store.dispatch(new AddLesson({ ...raw, courseId: activeCourse.id }));

    action$.subscribe({
      next: () => {
        this.resetLessonForm();
        this.store.dispatch([new LoadCourseLessons(activeCourse.id), new LoadCourses()]);
      }
    });
  }

  onEditLesson(lesson: Lesson): void {
    this.editingLessonId.set(lesson.id);
    this.lessonForm.patchValue({
      title: lesson.title,
      description: lesson.description,
      videoUrl: lesson.videoUrl ?? '',
      sequenceNumber: lesson.sequenceNumber,
      durationSeconds: lesson.durationSeconds
    });
  }

  onDeleteLesson(lessonId: number): void {
    const activeCourse = this.managedCourse();
    if (!activeCourse) return;

    this.store.dispatch(new DeleteLesson(lessonId)).subscribe({
      next: () => {
        this.store.dispatch([new LoadCourseLessons(activeCourse.id), new LoadCourses()]);
      }
    });
  }

  resetLessonForm(): void {
    this.editingLessonId.set(null);
    const nextSeq = this.lessons().length + 1;
    this.lessonForm.reset({
      title: '',
      description: '',
      videoUrl: '',
      sequenceNumber: nextSeq,
      durationSeconds: 60
    });
  }
}
