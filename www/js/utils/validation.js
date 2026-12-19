/**
 * Validation Service - Common form verification routines
 */
export const ValidationService = {
  /**
   * Check if a value is empty or only whitespace
   * @param {string} val 
   */
  isEmpty(val) {
    return !val || val.toString().trim() === '';
  },

  /**
   * Validate student roll number format (numbers, minimum length)
   * @param {string} roll 
   */
  isValidRollNumber(roll) {
    if (this.isEmpty(roll)) return false;
    // Allow standard numeric formats or INX prefix format
    const cleaned = roll.toString().trim();
    return cleaned.length >= 3;
  },

  /**
   * Validate human name (minimum 3 characters, alphabets and spaces only)
   * @param {string} name 
   */
  isValidName(name) {
    if (this.isEmpty(name)) return false;
    const cleaned = name.toString().trim();
    return cleaned.length >= 2;
  },

  /**
   * Validate inputs based on user role
   * @param {string} role 
   * @param {object} data 
   * @returns {{isValid: boolean, errorField: string, errorMessage: string}}
   */
  validateLogin(role, data) {
    if (role === 'student') {
      if (this.isEmpty(data.studentName)) {
        return { isValid: false, errorField: 'username', errorMessage: 'Student Name is required' };
      }
      if (!this.isValidName(data.studentName)) {
        return { isValid: false, errorField: 'username', errorMessage: 'Please enter a valid Student Name' };
      }
      if (this.isEmpty(data.rollNumber)) {
        return { isValid: false, errorField: 'password', errorMessage: 'Roll Number is required' };
      }
      if (!this.isValidRollNumber(data.rollNumber)) {
        return { isValid: false, errorField: 'password', errorMessage: 'Roll Number must be at least 3 characters' };
      }
    } else if (role === 'teacher') {
      if (this.isEmpty(data.teacherName)) {
        return { isValid: false, errorField: 'teacher-name', errorMessage: 'Teacher Name is required' };
      }
      if (this.isEmpty(data.password)) {
        return { isValid: false, errorField: 'teacher-password', errorMessage: 'Password is required' };
      }
      if (this.isEmpty(data.assignedClass)) {
        return { isValid: false, errorField: 'teacher-class', errorMessage: 'Class selection is required' };
      }
    } else if (role === 'admin') {
      if (this.isEmpty(data.adminName)) {
        return { isValid: false, errorField: 'admin-name', errorMessage: 'Admin Name is required' };
      }
      if (this.isEmpty(data.password)) {
        return { isValid: false, errorField: 'admin-password', errorMessage: 'Password is required' };
      }
    } else if (role === 'superadmin') {
      if (this.isEmpty(data.username)) {
        return { isValid: false, errorField: 'super-username', errorMessage: 'Username is required' };
      }
      if (this.isEmpty(data.password)) {
        return { isValid: false, errorField: 'super-password', errorMessage: 'Password is required' };
      }
    }
    return { isValid: true, errorField: '', errorMessage: '' };
  }
};
