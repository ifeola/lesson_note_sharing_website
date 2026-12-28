import Navigation from "./Navigation";

const Header = () => {
	return (
		<header className="w-full border-b-2 border-forest fixed top-0 left-0 z-50 flex justify-center items-center h-16 md:h-20 backdrop-blur-md bg-cream/90 px-4 md:px-0">
			<div className="md:w-11/12 w-full">
				<Navigation />
			</div>
		</header>
	);
};

export default Header;
