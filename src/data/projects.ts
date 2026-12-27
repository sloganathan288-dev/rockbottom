/**
 * Portfolio showcase.
 *
 * ⚠️ This array must only ever contain REAL client projects.
 * Demo/concept projects have been removed at the client's request and
 * must not be added back — until real work is supplied, the UI shows an
 * honest "coming soon" empty state (PortfolioEmptyState).
 *
 * TODO(pending): fill with real client work (name, screenshots,
 * technologies, live URL) once supplied.
 */
export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  image: string;
  /** Live URL when available. */
  url?: string;
};

export const PROJECTS: Project[] = [];
