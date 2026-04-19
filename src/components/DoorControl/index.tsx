import { useState } from "react";
import Tooltip from "../Tooltip";
import ScrollAnchor from "../ScrollAnchor";
import "./styles.css";

const ITEMS = [
	"Открывать все двери",
	"Только с северной стороны",
	"Только с восточной стороны",
	"Только с южной стороны",
	"Только с западной стороны",
	"Не открывать двери",
];

function DoorMenuContent({ selected }: { selected: number }) {
	return (
		<div className="door-menu">
			{ITEMS.map((item, i) => (
				<div key={item} className={`door-menu__item ${i === selected ? "door-menu__item--active" : ""}`}>
					<span className="door-menu__arrow">{i === selected ? "->" : ">"}</span>
					{item}
				</div>
			))}
		</div>
	);
}

export default function DoorControl() {
	const [selected, setSelected] = useState(0);

	return (
		<ScrollAnchor
			onScrollUp={() => setSelected((s) => Math.max(0, s - 1))}
			onScrollDown={() => setSelected((s) => Math.min(ITEMS.length - 1, s + 1))}
		>
			<Tooltip
				title="Управление дверями"
				content={<DoorMenuContent selected={selected} />}
				footer="Вы смотрите на Север"
				info="Прокрутите, чтобы выбрать"
			>
				<div className="door-block">
					<span className="door-block__icon">🚪</span>
					<span className="door-block__label">Дверь</span>
				</div>
			</Tooltip>
		</ScrollAnchor>
	);
}
