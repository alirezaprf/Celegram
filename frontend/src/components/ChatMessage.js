import React from 'react';
import { FaUser } from 'react-icons/fa';

const ChatMessage = ({ message, isMyMessage }) => {
    const messageStyle = isMyMessage ? 'bg-green-500 text-white rounded-tl-lg rounded-bl-lg rounded-br-lg ml-auto' : 'bg-blue-500 text-white rounded-tr-lg rounded-bl-lg rounded-br-lg mr-auto';
    const profileIconStyle = isMyMessage ? 'ml-2' : 'mr-2';

    return (
        <div className={`flex max-w-xs p-2 my-1 ${messageStyle}`} style={{ padding: '5px' }}>
            {!isMyMessage && <FaUser className={`self-center ${profileIconStyle}`} />}
            <div className="flex-1">
                {message}
            </div>
            {isMyMessage && <FaUser className={`self-center ${profileIconStyle}`} />}
        </div>
    );
};

export default ChatMessage;
