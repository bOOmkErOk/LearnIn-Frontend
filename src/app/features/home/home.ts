import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Store } from '@ngxs/store';
import { CourseState } from '../../store/course/course.state';
import { LoadCourses } from '../../store/course/course.actions';
import { RouterLink } from '@angular/router';
import { AuthState } from '../../store/auth/auth.state';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home implements OnInit {

  private store = inject(Store);
  isAuthenticated = this.store.selectSignal(AuthState.isAuthenticated);
  isTeacher = this.store.selectSignal(AuthState.isTeacher)
  courses = this.store.selectSignal(CourseState.courses);
  loading = this.store.selectSignal(CourseState.loading);

  userinput = signal('')

  onSearch = computed(() => {

    var query = this.userinput().toLowerCase().trim()


    return this.courses().filter((c) => c.title.toLowerCase().includes(query) || c.description.toLowerCase().includes(query));
  })

  ngOnInit(): void {
    this.store.dispatch(new LoadCourses());
  }

  formatDuration(seconds: number): string {
    if (!seconds) return '0m';
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
  }
}
