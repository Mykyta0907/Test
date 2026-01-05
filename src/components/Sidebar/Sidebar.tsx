import { TypeSidebarItem, TypeSidebarProps } from "@/types/sidebar";
import List from "@/components/List/List";
import "./Sidebar.css";


export const Sidebar = ({ isOpen, items, onClose }: TypeSidebarProps) => {
  return (
      <>
        {isOpen && <div className = 'sidebar-overlay' onClick = {() => onClose()}/>}
        <aside className = {`sidebar ${isOpen ? "open" : ""}`}>
          <nav>
            <List items = {items} className = 'sidebar-list' renderItem = {(item: TypeSidebarItem) => (
                <SidebarItemComponent item = {item}/>
            )}/>
          </nav>
        </aside>
      </>
  );
};

const SidebarItemComponent = ({ item }: { item: TypeSidebarItem }) => {
  return (
      <li className = 'sidebar-item'>
        <span className = 'sidebar-label'>{item.label}</span>
        {item.children && (
            <List items = {item.children} className = 'sidebar-sublist' renderItem = {(child) => (
                <SidebarItemComponent item = {child}/>
            )}/>
        )}
      </li>
  );
};


