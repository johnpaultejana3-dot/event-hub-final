import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Main from "../components/Main";
import PageWrapper from "../components/PageWrapper";
import Card from "../components/Card";
import Input from "../components/Input";
import { useState, useEffect } from "react";
import supabase from "../utils/supabase";

const Register = () => {

	const [formData, setFormData] = useState({
		user_id: "",
		username: "",
		email: "",
		phone_num: "",
	});


	
	// inside your Register component, after your useState
	useEffect(() => {
			console.log("Current form data:", formData);
	}, [{formData}]);


	
	const handleInputChange = (event) => {
		const inputName = event.target.name; 	{/* Specifies the "Input name" */}
		const inputValue = event.target.value; 	{/* Specifies the Input name's "value" */}
		setFormData({ ...formData, [inputName]: inputValue });
	};



	{/* Start of Create User */}
	const handleCreate = async () => {
		const { error } = await supabase
  .from('users')
  .insert({ username: formData.username, email: formData.email, phone_num: formData.phone_num }
		);

		if (error){ alert(error); }
	};
	{/* End of Create User */}



	{/* Start of Update User */}
	const handleUpdate = async () => {

			if ( formData.user_id != null ){

						const { data, error } = await supabase
							.from('users')
							.upsert({ 
								user_id: formData.user_id,
								username: formData.username, 
								email: formData.email,
								phone_num: formData.phone_num
						}, 
						{ onConflict: 'user_id', })

							if (error) alert(error);

							if (data) { console.log(data); }

		} else { 
			alert("Enter User ID to update");
		} 
	};
	{/* End of Update User */}



	{/* Start of Fetch User */}
	const handleFetch = async () => {

		const { data, error } = await supabase
				.from('users')
				.select(['name', 'email', 'phone_num'])
				.eq("user_id", formData.user_id)

			if (error) alert(error);

			if (data) { console.log(data); }
	}	
	{/* End of Fetch User */}



	return (
		<PageWrapper>
			<Header />
			<Main className="flex justify-center">
				<div className="flex items-center gap-10">
					
					<Card>
						<h1 className="text-xl font-bold">Users</h1>
						<Input
							label="ID (optional for updates)"
							name="user_id"
							type="text"
							placeholder="Enter id"
							className="w-full"
							onChange={handleInputChange}
						/>


						<Input
							label="Username"
							name="username"
							type="text"
							placeholder="Enter your name"
							className="w-full"
							onChange={handleInputChange}
						/>
						<Input
							label="Email"
							name="email"
							type="text"
							placeholder="Enter your email"
							className="w-full"
							onChange={handleInputChange}
						/>
						<Input
							label="Phone Number"
							name="phone_num"
							type="number"
							placeholder="Enter your phone number"
							className="w-full"
							onChange={handleInputChange}
						/>


						{/* Buttons */}
						<div className="flex w-full justify-between">
								<button
									className="btn btn-primary rounded-full"
									onClick={handleCreate}
								> Create User</button> {/* Create New User */}

								
								<button
									className="btn btn-primary rounded-full"
									onClick={handleUpdate}
								> Update User </button> {/* Update User */}


								<button
									className="btn btn-primary rounded-full"
									onClick={handleFetch}
								> Search User </button> {/* Update User */}
						</div>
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
