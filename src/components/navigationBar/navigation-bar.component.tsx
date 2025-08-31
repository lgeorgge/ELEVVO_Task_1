import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { ReactComponent as ElevvoLogo } from "./../../assets/elevvoLogo.svg";
import { ReactComponent as MenuButton } from "./../../assets/menu_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
import { ReactComponent as CloseButton } from "./../../assets/close_38dp_E3E3E3_FILL0_wght400_GRAD0_opsz40.svg";
import { Link } from "react-router";
import "./navigation-bar.styles.scss";

interface NavigationBarProps {
	isSidebarOpen: boolean;
	toggleSidebar: () => void;
}

const NavigationBar = ({
	isSidebarOpen,
	toggleSidebar,
}: NavigationBarProps) => {
	return (
		<div className="nav-bar">
			<button
				className="btn bg-transparent menu-toggle"
				onClick={toggleSidebar}
				aria-label="Toggle sidebar"
			>
				{isSidebarOpen ? <CloseButton /> : <MenuButton />}
			</button>
			<Link to="/" className="logo-container">
				<ElevvoLogo />
			</Link>
			<div className="nav-links-container">
				<Link to="/" className="nav-link">
					Home
				</Link>
				<Link to="/about" className="nav-link">
					About
				</Link>
				<Link to="/contact" className="nav-link">
					Contact
				</Link>
			</div>
		</div>
	);
};

export default NavigationBar;
