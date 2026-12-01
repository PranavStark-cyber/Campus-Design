import approvals from "@/content/approvals.json";

/** Review mode is the default: it shows unconfirmed items with a marker and blocks search indexing. */
export const reviewMode = process.env.NEXT_PUBLIC_REVIEW_MODE !== "false";
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export type ApprovalKey = "awardingBodies" | "partners" | "leadership" | "facilities";
export const canShow = (key: ApprovalKey) => reviewMode || approvals[key] === true;
export const isApproved = (key: ApprovalKey) => approvals[key] === true;
