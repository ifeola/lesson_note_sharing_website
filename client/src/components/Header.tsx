import Navigation from "./Navigation";

const Header = () => {
	return (
		<header className="w-full border-b border-accent flex justify-center items-center h-20 fixed top-0 left-0 backdrop-blur-2xl bg-background px-4">
			<div className="md:w-11/12 w-full">
				<Navigation />
			</div>
		</header>
	);
};

export default Header;
