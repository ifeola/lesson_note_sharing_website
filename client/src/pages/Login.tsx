import Input from "@/components/Input";
import { Button } from "@/components/ui/button";
import { FieldLabel } from "@/components/ui/field";
import { EyeOff, Lock, User } from "lucide-react";

const Login = () => {
	return (
		<section className="pt-24 md:pt-32 flex place-content-center">
			<div className="border border-forest/25 rounded-sm max-w-xl p-2 md:p-12 w-full">
				<h2 className="text-h2 capitalize mb-6 text-forest">Sign in</h2>
				<form className="grid gap-6">
					<Input
						icon={<User />}
						placeholder="E.g. example@mail.com"
						type="text"
						name="username">
						<FieldLabel
							htmlFor="inline-start-input"
							className="text-forest block font-heading">
							Email address
						</FieldLabel>
					</Input>
					<Input
						icon={<Lock />}
						placeholder="Enter your password"
						rightIcon={<EyeOff />}
						type="password"
						name="password">
						<FieldLabel
							htmlFor="inline-start-input"
							className="text-forest block font-heading">
							Password
						</FieldLabel>
					</Input>
					<Button className="panel py-5 text-link font-sans rounded-sm border-0 text-forest hover:text-background hover:bg-forest bg-background">
						Login
					</Button>
				</form>
			</div>
		</section>
	);
};

export default Login;
