import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import ScrollAnchor from "./index";

const meta = {
	title: "Components/ScrollAnchor",
	component: ScrollAnchor,
	parameters: {
		layout: "centered",
		backgrounds: {
			default: "dark",
			values: [{ name: "dark", value: "#1a1a2e" }],
		},
	},
} satisfies Meta<typeof ScrollAnchor>;

export default meta;
type Story = StoryObj<typeof meta>;

function CounterDemo() {
	const [count, setCount] = useState(0);
	return (
		<ScrollAnchor onScrollUp={() => setCount((c) => c + 1)} onScrollDown={() => setCount((c) => c - 1)}>
			<div
				style={{
					padding: "24px 40px",
					background: "#222",
					border: "2px solid #444",
					color: "#fff",
					fontFamily: "monospace",
					fontSize: "20px",
					textAlign: "center",
					userSelect: "none",
				}}
			>
				<div style={{ color: "#555", fontSize: "12px", marginBottom: 8 }}>scroll over me</div>
				<div>{count}</div>
			</div>
		</ScrollAnchor>
	);
}

export const Counter: Story = {
	render: () => <CounterDemo />,
};
