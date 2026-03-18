import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Register from "./pages/Register";
import SignIn from "./pages/Signin";
import { useEffect, useState } from "react";
import supabase from "./utils/supabase";
import { SessionContext } from "./context/SessionContext";
import ManageEvents from "./pages/admin/ManageEvents";

function App() {
	const [session, setSession] = useState(null);
	const [profile, setProfile] = useState(null);
	useEffect(() => {
		const { data } = supabase.auth.onAuthStateChange((event, session) => {
			setSession(session);
		});

		// call unsubscribe to remove the callback
		return () => data.subscription.unsubscribe();
	}, []);

	useEffect(() => {
		if (session) {
			supabase
				.from("profiles")
				.select()
				.eq("id", session.user.id)
				.single()
				.then(({ data, error }) => {
					if (error) alert(error);
					if (data) {
						setProfile(data);
					}
				});
		} else {
			setProfile(null);
		}
	}, [session]);

	return (
		<SessionContext.Provider value={{ session, profile }}>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/register" element={<Register />} />
				<Route path="/signin" element={<SignIn />} />
				<Route path="/manage-events" element={<ManageEvents />} />
			</Routes>
		</SessionContext.Provider>
	);
}

export default App;
