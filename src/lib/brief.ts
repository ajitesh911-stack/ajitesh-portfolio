export type BriefData = {
  name: string;
  email: string;
  business?: string;
  deadline?: string;
  type: string;
  details: string;
};

export function buildBrief(data: BriefData) {
  return [
    `Name: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
    `Business: ${data.business?.trim() || "Not provided"}`,
    `Project type: ${data.type}`,
    `Deadline: ${data.deadline?.trim() || "Flexible"}`,
    "",
    "What I want to build:",
    data.details.trim(),
  ].join("\n");
}
