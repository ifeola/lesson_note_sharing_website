import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Outlet } from "react-router";

const Layout = () => {
	return (
		<div className="min-h-svh flex flex-col bg-sand">
			<Header />
			<main className="w-full px-4 md:px-0 flex-1 flex justify-center">
				<div className="w-full md:w-11/12">
					<Outlet />
				</div>
			</main>
			<Footer />
		</div>
	);
};

export default Layout;
