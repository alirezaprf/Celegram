import React from 'react';
import ProfileBar from './ProfileBar';
import ChatsHistory from './ChatsHistory';
import SendMessage from './SendMessage';
import { useOutletContext } from '../OutletContext';


const ChatPage = () => {
    
    // const [selectedItem, setSelectedItem] = useOutletContext();
    const { selectedItem, setSelectedItem } = useOutletContext();
    return (
        <div className="h-full flex flex-col">
            <ProfileBar />
            <ChatsHistory />
            <SendMessage />
        </div>
    );
}

export default ChatPage;
