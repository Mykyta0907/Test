import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { TypeSidebarItem } from "@/types/sidebar";
import { Sidebar } from "./Sidebar";
import { useState } from "react";


const itemsOneLevel: TypeSidebarItem[] = [
  { id: "1", label: "Dashboard" },
  { id: "2", label: "Profile" },
  { id: "3", label: "Settings" },
];

const itemsTwoLevels: TypeSidebarItem[] = [
  {
    id: "1",
    label: "Dashboard",
    children: [
      { id: "1-1", label: "Overview" },
      { id: "1-2", label: "Stats" },
    ],
  },
  {
    id: "2",
    label: "Settings",
    children: [
      { id: "2-1", label: "Account" },
      { id: "2-2", label: "Security" },
    ],
  },
];

const meta = {
  title: "Navigation/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
} satisfies Meta<typeof Sidebar>;

export default meta;

type Story = StoryObj<typeof meta>;

const Template = ({ items }: { items: TypeSidebarItem[] }) => {
  const [open, setOpen] = useState(true);

  return (
      <>
        <button onClick = {() => setOpen(true)}>Open Sidebar</button>
        <Sidebar isOpen = {open} items = {items} onClose = {() => setOpen(false)}/>
      </>
  );
};

export const OneLevel: Story = {
  render: () => <Template items = {itemsOneLevel}/>,
};

export const TwoLevels: Story = {
  render: () => <Template items = {itemsTwoLevels}/>,
};
