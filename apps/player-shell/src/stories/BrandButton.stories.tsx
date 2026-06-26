import type { Meta, StoryObj } from "@storybook/react-vite";
import { BrandButton } from "theme-tenant-alpha";
import "theme-tenant-alpha/tokens.css";

const meta: Meta<typeof BrandButton> = {
    title: "Theme/BrandButton",
    component: BrandButton,
    tags: ["autodocs"],
    argTypes: {
        variant: { control: "select", options: ["primary", "secondary", "outline", "ghost"] },
        size: { control: "select", options: ["sm", "md", "lg"] },
        loading: { control: "boolean" },
        disabled: { control: "boolean" },
    },
    args: { theme: { components: { buttonRadius: "4px" } } },
};
export default meta;
type Story = StoryObj<typeof BrandButton>;
export const Primary: Story = { args: { children: "Primary Button" } };
export const Secondary: Story = { args: { variant: "secondary", children: "Secondary" } };
export const Outline: Story = { args: { variant: "outline", children: "Outline" } };
export const Ghost: Story = { args: { variant: "ghost", children: "Ghost" } };
export const Small: Story = { args: { size: "sm", children: "Small" } };
export const Large: Story = { args: { size: "lg", children: "Large Button" } };
export const Loading: Story = { args: { loading: true, children: "Loading..." } };
export const Disabled: Story = { args: { disabled: true, children: "Disabled" } };
