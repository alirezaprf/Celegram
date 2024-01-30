import React from 'react';
import { useSelectedItem } from '../SelectedItemContext';
import renderProfilePhoto from "./renderProfile"

const ChatItem = ({ id, photoUrl, name, latestMessage }) => {
    const { selectedItem, setSelectedItem } = useSelectedItem();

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
