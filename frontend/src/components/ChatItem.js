import React, { useState } from 'react';
// import { useSelectedItem } from '../SelectedItemContext';

import { useOutletContext } from '../OutletContext';

import renderProfilePhoto from "./renderProfile"

const ChatItem = ({ id, photoUrl, name, latestMessage }) => {
    const { selectedItem, setSelectedItem } = useOutletContext();
    // const { selectedItem, setSelectedItem } = useSelectedItem();
    // const [selectedItem, setSelectedItem] = useOutletContext();
    
    

    const handleClick = () => {
        setSelectedItem({ id, photoUrl, name, latestMessage });
        console.log(id , name)
    };

    

    const style = selectedItem && selectedItem.id === id ? "bg-blue-300" : "hover:bg-blue-100";

    return (
        <div className={`flex items-center p-2 cursor-pointer ${style}`} onClick={handleClick}>
            {renderProfilePhoto(name  , photoUrl)}
            <div className="ml-3">
                <div className="font-bold">{name}</div>
                <div>{latestMessage.slice(0, 20)}</div>
            </div>
        </div>
    );
};

export default ChatItem;
