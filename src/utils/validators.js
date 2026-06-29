export const validateForm = (formData) => {
  const errors = {};

  if (!formData.firstName.trim()) {
    errors.firstName = 'First Name is required';
  } else if (formData.firstName.trim().length < 2) {
    errors.firstName = 'First Name must be at least 2 characters';
  }

  if (!formData.lastName.trim()) {
    errors.lastName = 'Last Name is required';
  } else if (formData.lastName.trim().length < 2) {
    errors.lastName = 'Last Name must be at least 2 characters';
  }

  if (!formData.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    errors.email = 'Invalid email format';
  }

  if (!formData.department) {
    errors.department = 'Department is required';
  }

  return errors;
};
