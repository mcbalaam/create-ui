import "./styles.css";

function Title({ children }: { children: React.ReactNode }) {
	return <div className="card__title"><div className="card-title-content">{children}</div></div>;
}

function Content({ children }: { children: React.ReactNode }) {
	return <div className="card__content"><div className="card-content-content">{children}</div></div>;
}

function Footer({ children }: { children: React.ReactNode }) {
	return <div className="card__footer"><div className="card-footer-content">{children}</div></div>;
}

interface CardProps {
	children: React.ReactNode;
	className?: string;
}

function Card({ children, className }: CardProps) {
	return <div className={`card ${className ?? ""}`}>{children}</div>;
}

Card.Title = Title;
Card.Content = Content;
Card.Footer = Footer;

export default Card;
