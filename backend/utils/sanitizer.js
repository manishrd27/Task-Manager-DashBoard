const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  // Remove HTML tags and script content
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]*>/g, '')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .trim();
};

const validateTask = (title, description) => {
  const errors = [];

  if (!title || title.trim().length === 0) {
    errors.push('Title is required');
  } else if (title.length > 100) {
    errors.push('Title must be 100 characters or less');
  }

  if (!description || description.trim().length === 0) {
    errors.push('Description is required');
  } else if (description.length > 500) {
    errors.push('Description must be 500 characters or less');
  }

  return errors;
};

module.exports = { sanitizeInput, validateTask };