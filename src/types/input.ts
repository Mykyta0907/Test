export type TypeInput = {
  id?: string;
  type: "text" | "password" | "number";
  clearable?: boolean;
  placeholder?: string;
  className?: string;
};