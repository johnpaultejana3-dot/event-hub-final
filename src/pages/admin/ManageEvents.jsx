import React from "react";
import Header from "../../components/Header";
import Main from "../../components/Main";
import Footer from "../../components/Footer";
import PageWrapper from "../../components/PageWrapper";
import { Link } from "react-router";
import MainLayout from "../../layouts/MainLayout";
import { FaPlus } from "react-icons/fa";

const ManageEvents = () => {
	return (
		<MainLayout>
			<div className="flex">
				<Link
					to="/manage-events/add"
					className="btn btn-primary ml-auto rounded-full"
				>
					<FaPlus />
					Add Event
				</Link>
			</div>
		</MainLayout>
	);
};

export default ManageEvents;
