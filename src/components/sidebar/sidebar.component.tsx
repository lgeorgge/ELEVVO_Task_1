import { Link } from "react-router";
import "./sidebar.styles.scss";

interface SidebarProps {
	isOpen: boolean;
	onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
	return (
		<>
			{/* Overlay */} /* this is when i open sidebar , there is some dark
			half of the screen */
			{isOpen && (
				<div className="sidebar-overlay" onClick={onClose}></div>
			)}
			{/* Sidebar */}
			<div className={`sidebar ${isOpen ? "open" : ""}`}>
				<div className="sidebar-header">
					<h3>Navigation</h3>
				</div>

				<nav className="sidebar-nav">
					<Link to="/" className="sidebar-link" onClick={onClose}>
						<span>🏠</span>
						<span>Home</span>
					</Link>
					<Link
						to="/about"
						className="sidebar-link"
						onClick={onClose}
					>
						<span>ℹ️</span>
						<span>About</span>
					</Link>
					<Link
						to="/contact"
						className="sidebar-link"
						onClick={onClose}
					>
						<span>📧</span>
						<span>Contact</span>
					</Link>
				</nav>

				<div className="sidebar-footer">
					<p>&copy; 2025 Elevvo</p>
				</div>
			</div>
		</>
	);
};

export default Sidebar;
