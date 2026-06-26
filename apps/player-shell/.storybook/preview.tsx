import type { Preview } from "@storybook/react-vite";
import "theme-tenant-alpha/tokens.css";

const preview: Preview = {
    decorators: [
        (Story) => (
            <div data-brand="tenant-alpha" style={{ padding: "2rem" }}>
                <Story />
            </div>
        ),
    ],
    parameters: {
        controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    },
};

export default preview;
