import type { Project } from "@/lib/projects";

// Keep contact details empty until the project owner supplies confirmed values.
export const trainingContact = { phone: "", wechat: "", wechatQr: "" };
export const trainingProject: Project = {
  id: "low-altitude-training", slug: "low-altitude-training", title: "低空人才培养计划",
  shortDescription: "了解无人机检修、巡检飞行与新能源运维，从基础学习、真机实操到职业方向，找到值得深入了解的技能路径。",
  description: "了解低空人才培养流程与报名咨询事项。", type: "app", category: "招生项目",
  platforms: ["web"], status: "testing", cover: "/images/tools/clarklab_low_altitude_training_cover.webp", icon: "Plane", tags: ["招生项目", "低空经济"],
  publishedAt: "2026-10-28", updatedAt: "2026-10-28", featured: true,
  actionType: "open", actionUrl: "/projects/low-altitude-training/", displayOrientation: "responsive",
  screenshots: [], features: ["培养流程", "费用说明", "常见问题"], audience: ["学员", "家长"], changelog: [],
};

export function withTrainingProject(items: Project[], params: {type?: Project["type"]; featured?: boolean; hero?: boolean} = {}): Project[] {
  const rest = items.filter(item => item.slug !== trainingProject.slug);
  if ((params.type && params.type !== trainingProject.type) ||
      (typeof params.featured === "boolean" && params.featured !== trainingProject.featured) ||
      (typeof params.hero === "boolean" && params.hero !== Boolean(trainingProject.heroFeatured))) return rest;
  return [trainingProject, ...rest];
}