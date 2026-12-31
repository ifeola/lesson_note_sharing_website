import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Outlet } from "react-router";

const Layout = () => {
	return (
		<div className="min-h-svh flex flex-col bg-sand">
			<Header />
			<main className="w-full px-4 md:px-0 flex-1 flex justify-center bg-dots">
				<div className="w-full">
					<Outlet />
				</div>
			</main>
			<Footer />
		</div>
	);
};

export default Layout;
