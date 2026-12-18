import Header from "@/components/Header";
import { Outlet } from "react-router";

const Layout = () => {
	return (
		<div>
			<Header />
			<main className="w-full px-4 flex items-center justify-center">
				<div className="md:w-11/12">
					<Outlet />
				</div>
			</main>
		</div>
	);
};

export default Layout;
