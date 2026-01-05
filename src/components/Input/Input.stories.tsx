import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Input } from "./Input";


const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "select",
      options: [
        "text",
        "password",
        "number",
      ],
    },
    clearable: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Text: Story = {
  args: {
    type: "text",
    placeholder: "Enter your name",
    className: "input",
  },
};


export const Password: Story = {
  args: {
    type: "password",
    placeholder: "Enter your password",
    className: "input",
  },
};


export const Number: Story = {
  args: {
    type: "number",
    placeholder: "Enter your age",
    className: "input",
  },
};
