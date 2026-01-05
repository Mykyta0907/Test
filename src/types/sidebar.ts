export type TypeSidebarItem = {
  id: string;
  label: string;
  children?: TypeSidebarItem[];
};
export type TypeSidebarProps = {
  isOpen?: boolean;
  items: TypeSidebarItem[];
  onClose: () => void;
};