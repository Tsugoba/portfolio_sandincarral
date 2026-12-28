export type RoadmapStatus = "done" | "in-progress" | "next";

export type RoadmapStep = {
  name: string;
  status: RoadmapStatus;
  statusText: string;
};

export type ProjectContent = {
  title: string;
  name: string;
  description: string;
  gallery: {
    label: string;
    previous: string;
    next: string;
    /** Une posición y total: «2 de 5». */
    of: string;
    screenshots: { src: string; alt: string }[];
  };
  facts: { label: string; value: string }[];
  privacy: { label: string; href: string };
  roadmap: { title: string; phase: string; steps: RoadmapStep[] };
};
