export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<'name' | 'email' | 'subject' | 'message', string>>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): ContactValidationResult {
  const errors: ContactValidationResult['errors'] = {};

  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (name.length > 100) {
    errors.name = 'Name must be under 100 characters.';
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  } else if (email.length > 150) {
    errors.email = 'Email must be under 150 characters.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please provide a subject (at least 3 characters).';
  } else if (subject.length > 160) {
    errors.subject = 'Subject must be under 160 characters.';
  }

  if (message.length < 10) {
    errors.message = 'Message must be at least 10 characters long.';
  } else if (message.length > 5000) {
    errors.message = 'Message must be under 5000 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function isValidHttpUrl(value: string): boolean {
  if (!value.trim()) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateImageFile(file: File): string | null {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
  if (!allowedTypes.includes(file.type)) {
    return 'Unsupported image format. Use PNG, JPG, WebP, GIF, or SVG.';
  }
  const maxBytes = 5 * 1024 * 1024;
  if (file.size > maxBytes) {
    return 'Image file size must be 5 MB or less.';
  }
  return null;
}

export function validateCvFile(file: File): string | null {
  if (file.type !== 'application/pdf') {
    return 'CV must be a PDF file.';
  }
  const maxBytes = 10 * 1024 * 1024;
  if (file.size > maxBytes) {
    return 'CV PDF must be 10 MB or less.';
  }
  return null;
}
