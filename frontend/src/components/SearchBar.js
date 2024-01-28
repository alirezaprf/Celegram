import React from "react";

const SearchBar = () => {
    return (
        <div className="bg-white rounded-md p-2 flex items-center">
            <input
                type="text"
                className="border border-gray-300 p-1 rounded-md w-full focus:outline-none"
                placeholder="Search..."
            />
            
        </div>
    );
};

export default SearchBar;
