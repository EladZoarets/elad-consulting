export const offeringPath: Record<string, string> = {
  "nobody-needed": "/talks/nobody-needed",
  "engineer-the-workflow": "/talks/engineer-the-workflow",
  "human-orchestrator": "/talks/human-orchestrator",
  "build-a-real-agent": "/workshops/build-a-real-agent",
  "team-enablement": "/programs/team-enablement",
};

export const offeringAccent: Record<string, string> = {
  "nobody-needed": "#3DD6F5",
  "engineer-the-workflow": "#A78BFA",
  "human-orchestrator": "#FF6A3D",
  "build-a-real-agent": "#4F7CFF",
  "team-enablement": "#B8F03A",
};

export const stageColors = ["#3DD6F5", "#A78BFA", "#FF6A3D", "#4F7CFF", "#B8F03A"] as const;

export const talkSlugs = ["nobody-needed", "engineer-the-workflow", "human-orchestrator"];
export const workshopSlugs = ["build-a-real-agent"];
export const programSlugs = ["team-enablement"];

export const allOfferingPaths = Object.values(offeringPath);
