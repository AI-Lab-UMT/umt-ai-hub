/**
 * Site-wide settings used by custom pages.
 */
export const site = {
  email: 'ai@umt.edu.al',
  // Microsoft Forms link for "Shprehni interesin" on program pages. Empty = email.
  interestFormUrl: '',
  // Microsoft Forms link for "Caktoni një takim" on the organizations page. Empty = email.
  meetingFormUrl: '',
};

function mailto(subject: string): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}

/** Link for the "Shprehni interesin" button of a program. */
export function interestHref(programName: string): string {
  return site.interestFormUrl || mailto(`Interes për programin: ${programName}`);
}

/** Link for the "Caktoni një takim" buttons for organizations. */
export function meetingHref(): string {
  return site.meetingFormUrl || mailto('Takim për trajnim AI për organizatën');
}
