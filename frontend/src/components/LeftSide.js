import React, { useEffect, useState } from "react";
import ChooseBar from "./ChooseBar";
import SearchBar from "./SearchBar";
import LeftList from "./LeftList";

const LeftSide = () => {
	const items = [
        { photoUrl: '', name: 'John Doe', latestMessage: 'Hello, how are you?' },
        { photoUrl: 'profile.svg', name: 'Alice Smith', latestMessage: 'Hey there!' },
        { photoUrl: 'profile.svg', name: 'hasan kachal', latestMessage: 'Hey there!' },
        { photoUrl: 'profile.svg', name: 'ali rezaaa', latestMessage: 'Hey there!' },
        { photoUrl: 'profile.svg', name: 'user bad', latestMessage: 'Hey there!' },
        // Add more dummy data as needed
    ];
	
	const [listItems , setListItems] = useState(items);
	useEffect( () => {
		// setListItems(items)
	}, [])
	return (
		<div className="w-full h-full flex flex-col" >
			<div className="flex-1 bg-gray-300">
				<LeftList listItems = {listItems} />
            </div>
			<div className="h-1/10 ">
				<SearchBar setListItems = {setListItems} />
			</div>
			<div className="h-1/10 ">
				<ChooseBar />
			</div>
		</div>
	);
};

export default LeftSide;
