/**
 * Maps common Firebase Auth error codes to user-friendly messages
 */
export function getFriendlyAuthErrorMessage(errorCode: string): string {
  switch (errorCode) {
    case 'auth/email-already-in-use':
      return 'An account with this email address already exists. Please sign in instead.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/operation-not-allowed':
      return 'Email/password accounts are not enabled in Firebase Auth configuration.';
    case 'auth/weak-password':
      return 'The password is too weak. Please choose a password with at least 6 characters.';
    case 'auth/user-disabled':
      return 'This user account has been disabled. Please contact system support.';
    case 'auth/user-not-found':
      return 'No registered account found with this email address.';
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Incorrect email or password. Please verify your credentials and try again.';
    case 'auth/too-many-requests':
      return 'Access to this account has been temporarily disabled due to many failed login attempts. Please try again later or reset your password.';
    case 'auth/network-request-failed':
      return 'Network connection error. Please check your internet connectivity and try again.';
    default:
      return errorCode.replace('auth/', '').replace(/-/g, ' ');
  }
}
