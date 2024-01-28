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
        <div>
            {dummyData.map((chat, index) => (
                <ChatItem key={index} photoUrl={chat.photoUrl} name={chat.name} latestMessage={chat.latestMessage} />
            ))}
        </div>
    );
};

export default LeftList;
