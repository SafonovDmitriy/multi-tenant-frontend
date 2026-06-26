import type { Meta, StoryObj } from "@storybook/react-vite";
import { BrandCard } from "theme-tenant-alpha";
import "theme-tenant-alpha/tokens.css";

const meta: Meta<typeof BrandCard> = {
    title: "Theme/BrandCard",
    component: BrandCard,
    tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof BrandCard>;
export const Default: Story = {
    args: { title: "Card Title", subtitle: "Optional subtitle", children: <p style={{ margin: 0 }}>Card body</p> },
};
export const WithAccentBorder: Story = {
    args: { title: "Accent Card", accentBorder: true, children: <p style={{ margin: 0 }}>Highlighted card</p> },
};
