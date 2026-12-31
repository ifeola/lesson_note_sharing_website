import Hero from "@/components/Hero";
import Input from "@/components/Input";
import Section from "@/components/Section";
import { Button } from "@/components/ui/button";
import { FieldLabel } from "@/components/ui/field";
import { EyeOff, Lock, User } from "lucide-react";

const Login = () => {
	return (
		<div className="pt-16 md:pt-20">
			<Section className="bg-forest p-4 py-section">
				<Hero title="Sign in" copy="" />
			</Section>

			<Section className="bg-cream/90 backdrop-blur-md p-4 py-section">
				<div className="panel max-w-xl p-6 md:p-12 w-full mx-auto">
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
						<Button className="pressable h-auto w-full rounded-sm border-2 border-forest bg-forest py-5 text-link font-sans font-semibold text-cream shadow-hard-sm hover:bg-forest-dark hover:text-cream">
							Login
						</Button>
					</form>
				</div>
			</Section>
		</div>
	);
};

export default Login;
