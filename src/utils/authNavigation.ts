import type { NavigateFunction } from 'react-router-dom';
import type { UserRole } from '../types/userRole';

export function navigateAfterStudentAuth(navigate: NavigateFunction) {
  navigate('/create-profile', { replace: true });
}

export function navigateAfterParentAuth(navigate: NavigateFunction) {
  navigate('/parent/add-child', { replace: true });
}

export function navigateAfterOtpVerify(navigate: NavigateFunction, role: UserRole) {
  if (role === 'student') {
    navigateAfterStudentAuth(navigate);
    return;
  }
  if (role === 'parent') {
    navigateAfterParentAuth(navigate);
    return;
  }
  alert('OTP verified. Dashboard coming soon for this role.');
}

export function navigateAfterLogin(navigate: NavigateFunction, role: UserRole) {
  if (role === 'student') {
    navigateAfterStudentAuth(navigate);
    return;
  }
  if (role === 'parent') {
    navigateAfterParentAuth(navigate);
    return;
  }
  alert('Dashboard coming soon for this role.');
}
