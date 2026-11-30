// Single destination for every form and prayer request on the site.
export const FORMS_EMAIL = 'pastor@pcd-dover.org';

export const formsMailto = (subject: string, body?: string) =>
  `mailto:${FORMS_EMAIL}?subject=${encodeURIComponent(subject)}` +
  (body ? `&body=${encodeURIComponent(body)}` : '');
