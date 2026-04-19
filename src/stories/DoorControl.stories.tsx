import type { Meta, StoryObj } from "@storybook/react-vite";
import DoorControl from "../components/DoorControl";

const meta = {
	title: "Demo/DoorControl",
	parameters: {
		layout: "centered",
		backgrounds: {
			default: "minecraft",
			values: [{ name: "minecraft", value: "#3f3f3f" }],
		},
	},
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => <DoorControl />,
};
