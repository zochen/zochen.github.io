// The category type for filtering projects — add more categories here if needed
export type ProjectCategory = "games" | "web";

// A single screenshot on a project detail page.
export interface ProjectScreenshot {
  src: string; // Path to image in /public, e.g. "/images/projects/kotoba/home.png"
  caption?: string; // Optional caption shown beneath the image
}

// Optional rich content that gives a project its own detail page at /projects/<id>/.
// Add this to a project in src/data/projects.ts to turn its card into an internal
// link to a full write-up instead of an external link.
export interface ProjectDetail {
  wip?: boolean; // If true, the detail page shows a "work in progress" placeholder
  longDescription: string[]; // One string per paragraph
  highlights?: string[]; // Bullet points — notable features or decisions
  screenshots?: ProjectScreenshot[];
  repo?: string; // Source code URL
  demo?: string; // Live demo URL, if one exists
  demoLabel?: string; // Link text for `demo`, e.g. "View prototype" (default: "Live demo")
  demoNote?: string; // Shown when there's no live demo, e.g. "Runs locally only"
}

// Each project in your portfolio follows this shape.
// To add a new project, copy one of the objects in src/data/projects.ts and fill in the fields.
export interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail: string; // Path to image in /public, e.g. "/images/projects/my-game.png"
  tags: string[]; // Technologies or tools used, e.g. ["Unity", "C#"]
  category: ProjectCategory;
  link?: string; // External URL (GitHub, itch.io, ArtStation, etc.)
  date?: string; // For sorting, e.g. "2025-11"
  detail?: ProjectDetail; // If present, the card links to an internal detail page instead
}
