import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Route, Routes } from "react-router";
import NavigationBar from "./components/navigationBar/navigation-bar.component";
import Sidebar from "./components/sidebar/sidebar.component";

// import './App.css';

function App() {
	const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

	const toggleSidebar = () => {
		setIsSidebarOpen(!isSidebarOpen);
	};

	const closeSidebar = () => {
		setIsSidebarOpen(false);
	};

	return (
		<div className="App">
			<NavigationBar
				isSidebarOpen={isSidebarOpen}
				toggleSidebar={toggleSidebar}
			/>
			<Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

			<main className="container mt-4">
				<Routes>
					<Route
						path="/"
						element={
							<div className="text-center">
								<h1 className="display-4 text-primary mb-4">
									Welcome to Elevvo
								</h1>
								<p className="lead">
									This is your internship portfolio built with
									React and Bootstrap.
								</p>
								<div className="mt-4">
									<button className="btn btn-primary btn-lg me-3">
										Get Started
									</button>
									<button className="btn btn-outline-secondary btn-lg">
										Learn More
									</button>
								</div>
							</div>
						}
					/>
					<Route
						path="/about"
						element={
							<div>
								<h1>About</h1>
								<p>This is the about page.</p>
							</div>
						}
					/>
					<Route
						path="/contact"
						element={
							<div>
								<h1>Contact</h1>
								<p>This is the contact page.</p>
							</div>
						}
					/>
				</Routes>
			</main>
		</div>
	);
}

export default App;
