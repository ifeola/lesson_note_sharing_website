import Navigation from "./Navigation";

const Header = () => {
	return (
		<div className="relative">
			<header className="w-full border-b-2 border-primary flex justify-center items-center h-16 md:h-20 fixed top-0 left-0 backdrop-blur-2xl bg-background px-4 md:px-0 z-100">
				<div className="md:w-11/12 w-full">
					<Navigation />
				</div>
			</header>
		</div>
	);
};

export default Header;
