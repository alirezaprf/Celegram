import React from "react";

const LeftSide = () => {
	return (
		<div className="w-full h-full flex flex-col">
			<div className="flex-1 bg-gray-300">
				<p>top part</p>
			</div>
			<div className="h-50 bg-red-500">
				<p>bottom part</p>
			</div>
			<div className="h-10 bg-gray-500">
				<p>bottom part</p>
			</div>
		</div>
	);
};

export default LeftSide;
