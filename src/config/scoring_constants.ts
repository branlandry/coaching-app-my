// scoringConstants.ts - Score bands and color mappings
export const SCORE_BANDS = [
  { min: 0, label: "Needs attention", bg: "rgba(207, 54, 22, 1)", text: "text-gray-900", category: "needs attention" },
  { min: 70, label: "Needs support", bg: "rgba(255, 200, 0, 1)", text: "text-gray-900", category: "needs support" },
  { min: 91, label: "Optimal", bg: "rgba(63, 182, 220, 1)", text: "text-white", category: "optimal" },
];

export function colorLabel(color: string) {
  switch ((color || "").toLowerCase()) {
    case "blue":
    case "green":
      return { text: "In range", className: "bg-gray-100 text-gray-800" };
    case "yellow":
      return { text: "Borderline", className: "bg-gray-100 text-gray-800" };
    case "red":
      return { text: "Out of range", className: "bg-gray-100 text-gray-800" };
    default:
      return { text: "No data", className: "bg-gray-100 text-gray-600" };
  }
}