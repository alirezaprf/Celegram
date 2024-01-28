import React, { useState } from "react";
import { FaThumbsUp } from "react-icons/fa";
import { IoChatbubbleEllipsesSharp } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";



const ChooseBar = () => {
    const [selected, setSelected] = useState(null);

    const handleButtonClick = (color) => {
        setSelected(color);
    };

    return (
        <div className="flex justify-between items-center bg-white p-2">
            <button
                className={`p-2 rounded-full ${selected === 'yellow' ? 'bg-green-300' : ''}`}
                onClick={() => handleButtonClick('yellow')}
            >
                <CgProfile />
            </button>
            <button
                className={`p-2 rounded-full ${selected === 'red' ? 'bg-blue-300' : ''}`}
                onClick={() => handleButtonClick('red')}
            >
                <IoChatbubbleEllipsesSharp />
            </button>
            <button
                className={`p-2 rounded-full ${selected === 'green' ? 'bg-green-300' : ''}`}
                onClick={() => handleButtonClick('green')}
            >
                <FaThumbsUp />
            </button>
        </div>
    );
};

export default ChooseBar;
