export interface DefaultCategorySeed {
  name: string;
  icon: string;
  color: string;
  type: "EXPENSE" | "INCOME" | "TRANSFER";
}

export const defaultCategories: DefaultCategorySeed[] = [
  { name: "Food", icon: "utensils", color: "#C9971F", type: "EXPENSE" },
  { name: "Transport", icon: "car", color: "#1F6F54", type: "EXPENSE" },
  { name: "Shopping", icon: "shopping-bag", color: "#E0635A", type: "EXPENSE" },
  { name: "Bills", icon: "file-text", color: "#6B675F", type: "EXPENSE" },
  { name: "Entertainment", icon: "film", color: "#E0B24A", type: "EXPENSE" },
  { name: "Health", icon: "heart", color: "#C0392B", type: "EXPENSE" },
  { name: "Education", icon: "book", color: "#2A8265", type: "EXPENSE" },
  { name: "Rent", icon: "home", color: "#164F3C", type: "EXPENSE" },
  { name: "Family", icon: "users", color: "#A8A49B", type: "EXPENSE" },
  { name: "Investments", icon: "trending-up", color: "#1F6F54", type: "INCOME" },
  { name: "Business", icon: "briefcase", color: "#3DA57F", type: "INCOME" },
  { name: "Miscellaneous", icon: "more-horizontal", color: "#D9D4C8", type: "EXPENSE" },
];
