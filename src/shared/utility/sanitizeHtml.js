import DOMPurify from "dompurify";

/**
 * Sanitize an HTML string before rendering with dangerouslySetInnerHTML.
 */
export const sanitizeHtml = (html) => {
  return DOMPurify.sanitize(html ?? "");
};
