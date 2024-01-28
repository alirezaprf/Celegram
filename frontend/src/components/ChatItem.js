import React from 'react';

const ChatItem = ({ photoUrl, name, latestMessage }) => {
    const renderProfilePhoto = () => {
        if (photoUrl) {
            return <img src={photoUrl} alt="Profile" className="w-10 h-10 rounded-full" />;
        } else {
            return <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">{name.charAt(0)}</div>;
        }
    };

    return (
        <div className="flex items-center p-2 cursor-pointer hover:bg-blue-100">
            {renderProfilePhoto()}
            <div className="ml-3">
                <div className="font-bold">{name}</div>
                <div>{latestMessage.slice(0, 20)}</div>
            </div>
        </div>
    );
};

export default ChatItem;
