import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Store } from '@ngxs/store';
import { CourseState } from '../../../store/course/course.state';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Lesson } from '../../../core/models/course.models';
import { LoadCourseById, LoadCourseLessons } from '../../../store/course/course.actions';

@Component({
  imports: [RouterLink],
  selector: 'app-course-player',
  styleUrl: './course-player.scss',
  templateUrl: './course-player.html',
})
export class CoursePlayer implements OnInit {
   private store = inject(Store);
  private route = inject(ActivatedRoute);

  course = this.store.selectSignal(CourseState.selectedCourse);
  lessons = this.store.selectSignal(CourseState.selectedCourseLessons);
  loading = this.store.selectSignal(CourseState.loading);

  selectedLessonId = signal<number | null>(null);

  activeLesson = computed<Lesson | null>(() => {
    const list = this.lessons();
    if (list.length === 0) return null;

    const chosenId = this.selectedLessonId();
    return list.find((l) => l.id === chosenId) ?? list[0];
  });

  ngOnInit(): void {
    const courseId = Number(this.route.snapshot.paramMap.get('id'));
    this.store.dispatch([new LoadCourseById(courseId), new LoadCourseLessons(courseId)]);
  }

  selectLesson(lessonId: number): void {
    this.selectedLessonId.set(lessonId);
  }
}
