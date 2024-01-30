import React from 'react';
import ChatItem from './ChatItem';

const LeftList = () => {
    // Dummy data
    const dummyData = [
        { photoUrl: '', name: 'John Doe', latestMessage: 'Hello, how are you?' },
        { photoUrl: 'profile.svg', name: 'Alice Smith', latestMessage: 'Hey there!' },
        // Add more dummy data as needed
    ];

    return (
        <>
            {dummyData.length === 0 ? (
                <p className="flex justify-center items-center h-full bold">No Chat</p>
            ) : (
                dummyData.map((chat, index) => (
                    <ChatItem id={index}  key={index} photoUrl={chat.photoUrl} name={chat.name} latestMessage={chat.latestMessage} />
                ))
            )}
        </>
    );
};

export default LeftList;
