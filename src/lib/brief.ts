export type BriefData = {
  name: string;
  email: string;
  business?: string;
  deadline?: string;
  type: string;
  details: string;
  consent?: string;
};

export function buildBrief(data: BriefData) {
  return [
    `Name: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
    `Business: ${data.business?.trim() || "Not provided"}`,
    `Project type: ${data.type}`,
    ...(data.consent ? ["Founding terms accepted: Yes (testimonial, case study, feedback call)"] : []),
    `Deadline: ${data.deadline?.trim() || "Flexible"}`,
    "",
    "What I want to build:",
    data.details.trim(),
  ].join("\n");
}
