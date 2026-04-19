import type { Meta, StoryObj } from "@storybook/react-vite";
import Card from "./index";

const meta = {
	title: "Demo/Card",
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
	render: () => (
		<Card>
			<Card.Title>Card Title</Card.Title>
			<Card.Content> Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, cupiditate voluptatibus. Deleniti minima pariatur commodi facere mollitia tempora corrupti doloremque reiciendis nihil fuga enim, minus ea beatae ipsam excepturi qui. </Card.Content>
			<Card.Footer>Card Footer</Card.Footer>
		</Card>
	),
};
