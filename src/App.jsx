import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Register from "./pages/Register";
import SignIn from "./pages/Signin";
import { use, useEffect, useState } from "react";
import supabase from "./utils/supabase";
import { SessionContext } from "./context/SessionContext";

function App() {
	const [session, setSession] = useState(null);

	useEffect(() => {
		const { data } = supabase.auth.onAuthStateChange((event, session) => {
			setSession(session);
		});

		// call unsubscribe to remove the callback
		return () => data.subscription.unsubscribe();
	}, []);


	useEffect(() => {
		console.log("session from app.jsx", session);
	}, [session]);
	return (
		<SessionContext.Provider value={session}>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/register" element={<Register />} />
				<Route path="/signin" element={<SignIn />} />
			</Routes>
		</SessionContext.Provider>
	);
}

export default App;
