declare namespace App {
  interface Locals {
    /** Tutorial units: the sections of the unit being rendered, read by <Section> (src/components/unit/Section.astro). */
    unitSections?: { id: string; label: string; minutes: number }[];
    /** Tutorial units: the three-line summary, read by <Summary> (src/components/unit/Summary.astro). */
    unitSummary?: string[];
  }
}
