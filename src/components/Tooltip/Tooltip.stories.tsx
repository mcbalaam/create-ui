import type { Meta, StoryObj } from "@storybook/react-vite";
import Tooltip from "./index";

const meta = {
	title: "Components/Tooltip",
	component: Tooltip,
	parameters: {
		layout: "centered",
		backgrounds: {
			default: "dark",
			values: [{ name: "dark", value: "#1a1a2e" }],
		},
	},
	tags: ["autodocs"],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

const Trigger = () => (
	<div
		style={{
			padding: "8px 16px",
			background: "#222",
			border: "2px solid #444",
			color: "#aaa",
			fontFamily: "monospace",
			cursor: "default",
		}}
	>
		Hover me
	</div>
);

export const ContentOnly: Story = {
	args: {
		content: "Simple tooltip text",
		children: <Trigger />,
	},
};

export const WithTitle: Story = {
	args: {
		title: "Block of Dirt",
		content: "A very common block.",
		children: <Trigger />,
	},
};

export const WithTitleAndFooter: Story = {
	args: {
		title: "Enchanted Sword",
		content: "Damage: 7\nDurability: 1561",
		footer: "You are looking North",
		children: <Trigger />,
	},
};

export const WithAllFields: Story = {
	args: {
		title: "Door Control",
		content: (
			<>
				<div>Open all doors</div>
				<div>Only from north</div>
				<div>Only from east</div>
			</>
		),
		footer: "You are looking North",
		info: "Scroll to select",
		children: <Trigger />,
	},
};
