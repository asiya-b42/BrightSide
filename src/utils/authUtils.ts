import { User } from '../types';

export const getRedirectForRole = (role: User['role']) => {
  switch (role) {
    case 'student':
      return '/dashboard/student';
    case 'faculty':
      return '/dashboard/faculty';
    case 'parent':
      return '/dashboard/parent';
    default:
      return '/dashboard';
  }
};
