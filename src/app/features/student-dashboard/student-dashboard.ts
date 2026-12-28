import { Component, computed, inject, OnInit } from '@angular/core';
import { Store } from '@ngxs/store';
import { SubscriptionState } from '../../store/subscribtions/subscription.state';
import { CourseState } from '../../store/course/course.state';
import { LoadMySubscriptions } from '../../store/subscribtions/subscribtion.actions';
import { LoadCourses } from '../../store/course/course.actions';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { AvatarUpload } from '../../shared/components/avatar-upload/avatar-upload';

@Component({
 imports: [RouterLink, DatePipe, AvatarUpload],
  selector: 'app-student-dashboard',
  styleUrl: './student-dashboard.scss',
  templateUrl: './student-dashboard.html',
})
export class StudentDashboard implements OnInit {
  private store = inject(Store);

  subscriptions = this.store.selectSignal(SubscriptionState.subscriptions);
  loadingSubs = this.store.selectSignal(SubscriptionState.loading);
  allCourses = this.store.selectSignal(CourseState.courses);

  activeSubscriptions = computed(() => {
    const now = new Date();
    return this.subscriptions().filter((sub) => new Date(sub.endDate) >= now);
  });

  unlockedCourses = computed(() => {
    const activeTeacherIds = new Set(this.activeSubscriptions().map((s) => s.teacherId));
    return this.allCourses().filter((course) => activeTeacherIds.has(course.teacherId));
  });

  ngOnInit(): void {
    this.store.dispatch([new LoadMySubscriptions(), new LoadCourses()]);
  }
}
