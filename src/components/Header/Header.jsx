import { useState } from "react";
import { Link } from "react-router-dom";
import { headerMenu } from "./data";
import "./Header.css";

const Header = () => {
	const [open, setOpen] = useState(false);

	// Mobile dropdown open states
	const [dropdownOpen, setDropdownOpen] = useState(null);

	const handleClose = () => {
		setOpen(!open);
	};

	return (
		<header>
			<div className="header-container">

				{/* Logo */}
				<div className="logo">
					<Link to="/">
						<img src="https://mairawellness.com/wp-content/uploads/2025/06/Maira_Logo-removebg-preview.png" />
					</Link>
				</div>

				{/* Hamburger for Mobile */}
				<button className="menu-toggle" onClick={() => setOpen(!open)}>
					☰
				</button>

				{/* Navigation */}
				<nav className={open ? "nav open" : "nav"}>
					{open && (
						<span className="close_btn" onClick={handleClose}>X</span>
					)}

					<ul>
						{headerMenu.map((item, index) => (
							<li
								key={item.label}
								className="nav-item"
								onMouseEnter={() => setDropdownOpen(index)}
								onMouseLeave={() => setDropdownOpen(null)}
							>
								<div className="nav-link-wrapper">
									<Link
										to={item.link}
										className={item.highlight ? "highlight-btn" : ""}
									>
										{item.label}
									</Link>

									{/* Show arrow only if submenu exists */}
									{item.submenu && (
										<span
											className="dropdown-arrow"
											onClick={() =>
												setDropdownOpen(dropdownOpen === index ? null : index)
											}
										>
											▾
										</span>
									)}
								</div>

								{/* Dropdown Menu */}
								{item.submenu && (
									<ul
										className={
											dropdownOpen === index
												? "dropdown-menu show"
												: "dropdown-menu"
										}
									>
										{item.submenu.map((sub) => (
											<li key={sub.label}>
												<Link to={sub.link}>{sub.label}</Link>
											</li>
										))}
									</ul>
								)}
							</li>
						))}
					</ul>
				</nav>
			</div>
		</header>
	);
};

export default Header;
