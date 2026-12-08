export interface Lesson {
  id: number;
  title: string;
  description: string;
  videoUrl: string;
  sequenceNumber: number;
  durationSeconds: number;
  courseId: number;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  promoVideoUrl: string;
  teacherId: number;
  createdAt: string;
  totalLessons: number;
  totalDurationSeconds: number;
}

export interface CreateCourseRequest {
  title: string;
  description: string;
  promoVideoUrl: string;
}

export interface UpdateCourseRequest {
  title: string;
  description: string;
  promoVideoUrl: string;
}

export interface AddLessonRequest {
  courseId: number;
  title: string;
  description: string;
  videoUrl: string;
  durationSeconds: number;
  sequenceNumber: number;
}

export interface UpdateLessonRequest {
  title: string;
  description: string;
  videoUrl: string;
  sequenceNumber: number;
  durationSeconds: number;
}
