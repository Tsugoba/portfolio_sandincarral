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
  screenshotAlt: string;
  facts: { label: string; value: string }[];
  roadmap: { title: string; phase: string; steps: RoadmapStep[] };
};
