/**
 * Site-wide settings used by custom pages.
 */
export const site = {
  email: 'ai@umt.edu.al',
  // Microsoft Forms link for "Shprehni interesin". Leave empty to fall back to email.
  interestFormUrl: '',
};

/** Link for the "Shprehni interesin" button of a program. */
export function interestHref(programName: string): string {
  if (site.interestFormUrl) return site.interestFormUrl;
  const subject = encodeURIComponent(`Interes për programin: ${programName}`);
  return `mailto:${site.email}?subject=${subject}`;
}
