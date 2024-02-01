import React, { useEffect, useState } from "react";
import ChooseBar from "./ChooseBar";
import SearchBar from "./SearchBar";
import LeftList from "./LeftList";

const items = [
	{ photoUrl: "", name: "John Doe", latestMessage: "Hello, how are you?" },
	{ photoUrl: "profile.svg", name: "Alice Smith", latestMessage: "Hey there!" },
	{
		photoUrl: "profile.svg",
		name: "hasan kachal",
		latestMessage: "Hey there!",
	},
	{ photoUrl: "profile.svg", name: "ali rezaaa", latestMessage: "Hey there!" },
	{ photoUrl: "profile.svg", name: "user bad", latestMessage: "Hey there!" },
	// Add more dummy data as needed
];
const contacts = [
	{ photoUrl: "", name: "Contact ", latestMessage: "Hello, how are you?" },
	{ photoUrl: "", name: "Contanct 2 ", latestMessage: "sdsd!" },
	// Add more dummy data as needed
];

const LeftSide = () => {
	const [listItems, setListItems] = useState(items);
	const [menu, setMenu] = useState("chats");
	// const [contacts , setContacts ] = useState()

	useEffect(() => {
		// setListItems(items)
		if (menu === "chats") {
			setListItems(items);
		} else if (menu === "contacts") {
			setListItems(contacts);
		}
	}, [menu]);

	return (
		<div className="w-full h-full flex flex-col">
			<div
				id="chatItemList"
				className="flex-1 bg-gray-300 overflow-y-auto"
				style={{ maxHeight: "calc(100vh - 100px)" }} // Set max height to screen height minus 100px (adjust as needed)
			>
				<LeftList listItems={listItems} />
			</div>
			<div className="h-1/10 bg-gray-300 ">
				<SearchBar setListItems={setListItems} />
			</div>

			<div className="h-1/10 ">
				<ChooseBar menu={menu} setMenu={setMenu} />
			</div>
		</div>
	);
};

export default LeftSide;
