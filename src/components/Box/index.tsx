import "./styles.css";

interface BoxProps {
	background?: string;
	accent?: string;
	children?: React.ReactNode;
	className?: string;
	style?: React.CSSProperties;
}

export default function Box({ background, accent, children, className, style }: BoxProps) {
	const boxStyle: React.CSSProperties = { ...style };

	if (accent) {
		boxStyle.backgroundColor = background;
		boxStyle.backgroundImage = `repeating-conic-gradient(${accent} 0% 25%, transparent 0% 50%)`;
		boxStyle.backgroundSize = "4px 4px";
	} else if (background) {
		boxStyle.backgroundColor = background;
	}

	return (
		<div className={`box ${className ?? ""}`} style={boxStyle}>
			{children}
		</div>
	);
}
