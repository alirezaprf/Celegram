import React, { useState } from "react";
import { IoChatbubbleEllipsesSharp } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { MdOutlineGroupAdd } from "react-icons/md";


const ChooseBar = () => {
    const [selected, setSelected] = useState(null);

    const handleButtonClick = (color) => {
        setSelected(color);
    };

    return (
        <div className="flex justify-between items-center bg-white p-2">
            <button
                className={`p-3 rounded-full ${selected === 'yellow' ? 'bg-yellow-300' : ''}`}
                onClick={() => handleButtonClick('yellow')}
            >
                <CgProfile className="text-2xl" />
            </button>
            <button
                className={`p-3 rounded-full ${selected === 'red' ? 'bg-blue-300' : ''}`}
                onClick={() => handleButtonClick('red')}
            >
                <IoChatbubbleEllipsesSharp className="text-2xl" />
            </button>
            <button
                className={`p-3 rounded-full ${selected === 'green' ? 'bg-green-300' : ''}`}
                onClick={() => handleButtonClick('green')}
            >
                <MdOutlineGroupAdd className="text-2xl" />
            </button>
        </div>
    );
};

export default ChooseBar;
