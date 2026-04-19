import { useState, useRef, useCallback } from "react";
import "./styles.css";

interface TooltipProps {
	children: React.ReactNode;
	/** Main body content */
	content: React.ReactNode;
	/** Optional title shown at top in accent color */
	title?: React.ReactNode;
	/** Optional footer shown below content */
	footer?: React.ReactNode;
	/** Optional italic hint shown at very bottom */
	info?: React.ReactNode;
	className?: string;
}

export default function Tooltip({ children, content, title, footer, info, className }: TooltipProps) {
	const [pos, setPos] = useState({ x: 0, y: 0 });
	const [visible, setVisible] = useState(false);

	const handleMouseMove = useCallback((e: React.MouseEvent) => {
		setPos({ x: e.clientX, y: e.clientY });
	}, []);
	

	return (
		<span
			className="tooltip-wrapper"
			onMouseMove={handleMouseMove}
			onMouseEnter={() => setVisible(true)}
			onMouseLeave={() => setVisible(false)}
		>
			{children}
			{visible && (
				<span className="tooltip">
					<span
						className={"tooltip-text " + (className ?? "")}
						style={{ left: pos.x + 14, top: pos.y + 14 }}
					>
						{title && <span className="tooltip-title">{title}</span>}
						<span className="tooltip-content">{content}</span>
						{footer && <span className="tooltip-footer">{footer}</span>}
						{info && <span className="tooltip-info">{info}</span>}
					</span>
				</span>

			)}
		</span>
	);
}
