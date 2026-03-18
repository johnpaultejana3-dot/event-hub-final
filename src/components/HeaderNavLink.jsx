import { NavLink } from "react-router";

const HeaderNavLink = ({ to, linkText }) => {
	return (
		<NavLink
			className={({ isActive }) =>
				isActive ? "text-primary mr-4 font-bold" : "text-black mr-4 font-bold"
			}
			to={to}
		>
			{linkText}
		</NavLink>
	);
};

export default HeaderNavLink;
