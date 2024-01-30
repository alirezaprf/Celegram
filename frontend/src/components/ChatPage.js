import React from 'react';
import ProfileBar from './ProfileBar';
import ChatsHistory from './ChatsHistory';
import SendMessage from './SendMessage';
import { useSelectedItem } from '../SelectedItemContext';


const ChatPage = () => {
    
    const { selectedItem } = useSelectedItem();

    return (
        <div className="h-full flex flex-col">
            <ProfileBar />
            <ChatsHistory />
            <SendMessage />
        </div>
    );
}

export default ChatPage;
