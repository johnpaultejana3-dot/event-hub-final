import React, { Children } from "react";
import PageWrapper from "../components/PageWrapper";
import Header from "../components/Header";
import Main from "../components/Main";
import Footer from "../components/Footer";

const MainLayout = ({ children }) => {
	return (
		<PageWrapper>
			<Header />
			<Main>{children}</Main>
			<Footer />
		</PageWrapper>
	);
};

export default MainLayout;
