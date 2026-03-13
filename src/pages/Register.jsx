import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Main from "../components/Main";
import PageWrapper from "../components/PageWrapper";
import Card from "../components/Card";
import Input from "../components/Input";
import { useState } from "react";
import supabase from "../utils/supabase";

const Register = () => {
	const [formData, setFormData] = useState({
		firstname: "",
		lastname: "",
		email: "",
		password: "",
	});

	const handleInputChange = (event) => {
		const inputName = event.target.name;
		const inputValue = event.target.value;
		setFormData({ ...formData, [inputName]: inputValue });
	};

	const handleSubmit = async () => {
		const { data, error } = await supabase.auth.signUp({
			email: formData.email,
			password: formData.password,
		});

		if (error) alert(error);

		if (data) {
			console.log(data);
		}
	};

	return (
		<PageWrapper>
			<Header />
			<Main className="flex justify-center">
				<div className="flex items-center">
					<Card>
						<h1 className="text-xl font-bold">Sign Up</h1>
						<Input
							label="Firstname"
							name="firstname"
							type="text"
							placeholder="Enter your name"
							className="w-full"
							onChange={handleInputChange}
						/>

						<Input
							label="Lastname"
							name="lastname"
							type="text"
							placeholder="Enter your lastname"
							className="w-full"
							onChange={handleInputChange}
						/>
						<Input
							label="Email"
							name="email"
							type="text"
							placeholder="Enter your Email"
							className="w-full"
							onChange={handleInputChange}
						/>
						<Input
							label="Password"
							name="password"
							type="password"
							placeholder="Enter your Password"
							className="w-full mb-5"
							onChange={handleInputChange}
						/>

						<button
							className="btn btn-primary rounded-full"
							onClick={handleSubmit}
						>
							Signup
						</button>
					</Card>

					<Card>
						<h1 className="text-xl font-bold">Fetch Users</h1>
					</Card>
				</div>
			</Main>
			<Footer />
		</PageWrapper>
	);
};

export default Register;
