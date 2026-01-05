import type { ReactNode } from "react";


export type TypeList<T> = {
  items: T[];
  className?: string;
  renderItem: (item: T) => ReactNode;
};