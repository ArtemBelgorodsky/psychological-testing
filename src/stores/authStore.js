import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

// Mock пользователи
const mockUsers = [
  {
    id: 1,
    name: 'Иван Петров',
    email: 'ivan@school.ru',
    password: '123',
    role: 'student',
    class: '10A',
    grade: 10,
  },
  {
    id: 2,
    name: 'Мария Сидорова',
    email: 'maria@school.ru',
    password: '123',
    role: 'student',
    class: '10A',
    grade: 10,
  },
  {
    id: 3,
    name: 'Алексей Иванов',
    email: 'alexey@school.ru',
    password: '123',
    role: 'student',
    class: '10Б',
    grade: 10,
  },
  {
    id: 4,
    name: 'Елена Смирнова',
    email: 'elena@school.ru',
    password: '123',
    role: 'student',
    class: '10Б',
    grade: 10,
  },
  {
    id: 5,
    name: 'Дмитрий Волков',
    email: 'dmitry@school.ru',
    password: '123',
    role: 'student',
    class: '10A',
    grade: 10,
  },
  {
    id: 6,
    name: 'Анна Федорова',
    email: 'anna@school.ru',
    password: '123',
    role: 'student',
    class: '10В',
    grade: 10,
  },
  {
    id: 7,
    name: 'Павел Козлов',
    email: 'pavel@school.ru',
    password: '123',
    role: 'student',
    class: '10В',
    grade: 10,
  },
  {
    id: 8,
    name: 'Ольга Морозова',
    email: 'olga@school.ru',
    password: '123',
    role: 'student',
    class: '10Б',
    grade: 10,
  },
  {
    id: 9,
    name: 'Сергей Новиков',
    email: 'sergey@school.ru',
    password: '123',
    role: 'student',
    class: '10A',
    grade: 10,
  },
  {
    id: 10,
    name: 'Виктория Соколова',
    email: 'victoria@school.ru',
    password: '123',
    role: 'student',
    class: '10В',
    grade: 10,
  },
  {
    id: 11,
    name: 'Елена Петровна',
    email: 'psychologist@school.ru',
    password: '123',
    role: 'psychologist',
    department: 'Психология',
  },
  {
    id: 12,
    name: 'Администратор',
    email: 'admin@school.ru',
    password: '123',
    role: 'admin',
    department: 'Администрация',
  },
];

export const useAuthStore = defineStore('auth', () => {
  const currentUser = ref(null);
  const isAuthenticated = computed(() => currentUser.value !== null);

  const login = (email, password) => {
    const user = mockUsers.find(
      (u) => u.email === email && u.password === password,
    );
    if (user) {
      currentUser.value = { ...user };
      return true;
    }
    return false;
  };

  const logout = () => {
    currentUser.value = null;
  };

  const getAllUsers = () => mockUsers;

  const getStudents = () => mockUsers.filter((u) => u.role === 'student');

  const getPsychologists = () =>
    mockUsers.filter((u) => u.role === 'psychologist');

  return {
    currentUser,
    isAuthenticated,
    login,
    logout,
    getAllUsers,
    getStudents,
    getPsychologists,
  };
});
