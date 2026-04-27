import { create } from 'zustand';

interface Course {
  id: string;
  title: string;
  category: string;
  level: string;
}

interface CourseStore {
  courses: Course[];
  selectedCategory: string;
  setCourses: (courses: Course[]) => void;
  setSelectedCategory: (category: string) => void;
  filteredCourses: () => Course[];
}

export const useCourseStore = create<CourseStore>((set, get) => ({
  courses: [],
  selectedCategory: 'all',
  setCourses: (courses) => set({ courses }),
  setSelectedCategory: (category) => set({ selectedCategory: category }),
  filteredCourses: () => {
    const state = get();
    if (state.selectedCategory === 'all') return state.courses;
    return state.courses.filter((c) => c.category === state.selectedCategory);
  },
}));
