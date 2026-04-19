import { useEffect, useRef } from "react";
import "./styles.css";

interface ScrollAnchorProps {
	children: React.ReactNode;
	onScrollUp?: () => void;
	onScrollDown?: () => void;
}

export default function ScrollAnchor({ children, onScrollUp, onScrollDown }: ScrollAnchorProps) {
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;

		const handleWheel = (e: WheelEvent) => {
			e.preventDefault();
			if (e.deltaY < 0) {
				onScrollUp?.();
			} else {
				onScrollDown?.();
			}
		};

		el.addEventListener("wheel", handleWheel, { passive: false });
		return () => el.removeEventListener("wheel", handleWheel);
	}, [onScrollUp, onScrollDown]);

	return (
		<div ref={ref} className="scroll-anchor">
			{children}
		</div>
	);
}
