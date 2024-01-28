import React from "react";
import ChooseBar from "./ChooseBar";
import SearchBar from "./SearchBar";
import LeftList from "./LeftList";

const LeftSide = () => {
	return (
		<div className="w-full h-full flex flex-col" >
			<div className="flex-1 bg-gray-300">

                <p>Chat List </p>
				<LeftList />
            </div>
			<div className="h-1/10 ">
				<SearchBar />
			</div>
			<div className="h-1/10 ">
				<ChooseBar />
			</div>
		</div>
	);
};

export default LeftSide;
