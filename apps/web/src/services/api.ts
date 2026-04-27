import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const courseService = {
  async getCourses() {
    const { data } = await apiClient.get('/courses');
    return data;
  },

  async getCourseById(id: string) {
    const { data } = await apiClient.get(`/courses/${id}`);
    return data;
  },

  async enrollCourse(courseId: string) {
    const { data } = await apiClient.post(`/courses/${courseId}/enroll`);
    return data;
  },
};

export const testService = {
  async getMockTests() {
    const { data } = await apiClient.get('/tests');
    return data;
  },

  async getTestById(id: string) {
    const { data } = await apiClient.get(`/tests/${id}`);
    return data;
  },

  async submitTestResult(testId: string, result: Record<string, unknown>) {
    const { data } = await apiClient.post(`/tests/${testId}/submit`, result);
    return data;
  },
};

export const blogService = {
  async getBlogs() {
    const { data } = await apiClient.get('/blogs');
    return data;
  },

  async getBlogById(slug: string) {
    const { data } = await apiClient.get(`/blogs/${slug}`);
    return data;
  },
};

export const contactService = {
  async sendMessage(message: Record<string, unknown>) {
    const { data } = await apiClient.post('/contact', message);
    return data;
  },
};

export default apiClient;
