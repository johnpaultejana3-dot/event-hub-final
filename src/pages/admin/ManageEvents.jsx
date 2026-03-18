import React from "react";
import Header from "../../components/Header";
import Main from "../../components/Main";
import Footer from "../../components/Footer";
import PageWrapper from "../../components/PageWrapper";
import { Link } from "react-router";

const ManageEvents = () => {
	return (
		<PageWrapper>
			<Header />
			<Main>
				<div className="flex">
					<Link
						to="/manage-events/add"
						className="btn btn-primary ml-auto rounded-full"
					>
						Add Event
					</Link>
				</div>
			</Main>
			<Footer />
		</PageWrapper>
	);
};

export default ManageEvents;
