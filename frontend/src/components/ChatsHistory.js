import React from 'react';
import ChatMessage from './ChatMessage';

const ChatHistory = () => {
    // Dummy data
    const dummyData = [
        { message: "Hello!", isMyMessage: false },
        { message: "Hi there!", isMyMessage: true },
        { message: "How are you?", isMyMessage: false },
        { message: "I'm good, thanks!", isMyMessage: true },
        { message: "Hello!", isMyMessage: false },
        { message: "Hi there!", isMyMessage: true },
        { message: "How are you?", isMyMessage: false },
        { message: "I'm good, thanks!", isMyMessage: true },
        { message: "Hello!", isMyMessage: false },
        { message: "Hi there!", isMyMessage: true },
        { message: "How are you?", isMyMessage: false },
        { message: "I'm good, thanks!", isMyMessage: true },
        { message: "Hello!", isMyMessage: false },
        { message: "Hi there!", isMyMessage: true },
        { message: "How are you?", isMyMessage: false },
        { message: "I'm good, thanks!", isMyMessage: true },
        { message: "Hello!", isMyMessage: false },
        { message: "Hi there!", isMyMessage: true },
        { message: "How are you?", isMyMessage: false },
        { message: "I'm good, thanks!", isMyMessage: true },
        { message: "Hello!", isMyMessage: false },
        { message: "Hi there!", isMyMessage: true },
        { message: "How are you?", isMyMessage: false },
        { message: "I'm good, thanks!", isMyMessage: true },
        { message: "Hello!", isMyMessage: false },
        { message: "Hi there!", isMyMessage: true },
        { message: "How are you?", isMyMessage: false },
        { message: "I'm good, thanks!", isMyMessage: true },
        { message: "Hello!", isMyMessage: false },
        { message: "Hi there!", isMyMessage: true },
        { message: "How are you?", isMyMessage: false },
        { message: "I'm good, thanks!", isMyMessage: true },
        { message: "Hello!", isMyMessage: false },
        { message: "Hi there!", isMyMessage: true },
        { message: "How are you?", isMyMessage: false },
        { message: "I'm good, thanks!", isMyMessage: true }
    ];

    return (
        <div className="h-full overflow-auto">
            {dummyData.map((chat, index) => (
                <ChatMessage key={index} message={chat.message} isMyMessage={chat.isMyMessage} />
            ))}
        </div>
    );
};

export default ChatHistory;
