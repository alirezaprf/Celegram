import React, { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";

const ChatHistory = ({chatData}) => {
	const bottomRef = useRef(null);
	useEffect(() => {
		// 👇️ scroll to bottom every time messages change
		bottomRef.current?.scrollIntoView({behavior: 'smooth'});
	  }, [chatData]);

	return (
		<div className="h-full overflow-auto">
			{chatData.map((chat, index) => (
				<ChatMessage
					key={index}
					id={index}
					message={chat.message}
					isMyMessage={chat.isMyMessage}
					senderName={chat.senderName}
					time={chat.time}
				/>
			))}
			<div ref={bottomRef} />
		</div>
	);
};

export default ChatHistory;
