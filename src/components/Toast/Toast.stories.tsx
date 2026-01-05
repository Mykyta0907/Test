import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Toast } from "./Toast";

const meta = {
  title: "Feedback/Toast",
  component: Toast,
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "select",
      options: ["success", "error", "info", "warning"],
    },
    duration: {
      control: "number",
    },
    closable: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Toast>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Info: Story = {
  args: {
    message: "This is an info toast",
    type: "info",
    duration: 3000,
  },
};

export const Success: Story = {
  args: {
    message: "Operation completed successfully",
    type: "success",
    duration: 3000,
  },
};

export const Error: Story = {
  args: {
    message: "Something went wrong",
    type: "error",
    duration: 3000,
  },
};

export const Warning: Story = {
  args: {
    message: "Be careful with this action",
    type: "warning",
    duration: 3000,
  },
};

export const Closable: Story = {
  args: {
    message: "You can close this toast manually",
    type: "info",
    duration: 5000,
    closable: true,
  },
};

export const ShortDuration: Story = {
  args: {
    message: "This toast will disappear quickly",
    type: "success",
    duration: 1000,
  },
};

export const LongDuration: Story = {
  args: {
    message: "This toast will stay longer",
    type: "info",
    duration: 6000,
  },
};
