import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Register from "./pages/Register";
import { useState, useEffect } from "react";
import supabase from "./utils/supabase";
import { SessionContext } from "./context/SessionContext";

function App() {
	const [session, setSession] = useState(null);
	const [profile, setProfile] = useState(null);

	useEffect(() => {
		const { data } = supabase.auth.onAuthStateChange(async (event, session) => {
			setSession(session);
			try {
				if (session) {
					const { data: profileData, profileError } = await supabase
						.from("profiles")
						.select()
						.single()
						.eq("id", session.user.id);

					if (profileError) throw profileError;

					if (profileData) {
						setProfile(profileData);
					}
				}
			} catch (error) {
				alert(error);
			}
		});

		return () => data.subscription.unsubscribe();
	}, []);

	return (
		<SessionContext.Provider value={{ session, profile }}>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/register" element={<Register />} />
			</Routes>
		</SessionContext.Provider>
	);
}

export default App;
