import React from 'react';
import ProfileBar from './ProfileBar';
import ChatsHistory from './ChatsHistory';
import SendMessage from './SendMessage';

const ChatPage = () => {
    return (
        <div className="h-full flex flex-col">
            <ProfileBar />
            <ChatsHistory />
            <SendMessage />
        </div>
    );
}

export default ChatPage;
