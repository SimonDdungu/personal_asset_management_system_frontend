import { liabilityCategories } from "@/src/constants/liability_options/liability_category";

const categoryLabels = new Map(
  liabilityCategories.map(({ value, label }) => [value, label]),
);

export const formatLiabilityCategory = (category: string) =>
  categoryLabels.get(category) ??
  category
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
