export type UserRole = 'student' | 'parent' | 'teacher';

export const userRoles: UserRole[] = ['student', 'parent', 'teacher'];

export const roleConfig: Record<
  UserRole,
  { label: string; description: string; icon: string }
> = {
  student: {
    label: 'Student',
    description: 'Explore courses, take quizzes, track my progress.',
    icon: '📚',
  },
  parent: {
    label: 'Parent',
    description: 'View reports, connect with teachers, monitor growth.',
    icon: '👥',
  },
  teacher: {
    label: 'Teacher',
    description: 'Manage classes, create content, grade assignments.',
    icon: '🎓',
  },
};

export function getModuleLabel(role: UserRole) {
  return `${roleConfig[role].label.toUpperCase()} MODULE`;
}

export function getWelcomeMessage(role: UserRole) {
  return `Welcome Back, ${roleConfig[role].label}!`;
}
