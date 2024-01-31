import React from "react";
import ChatMessage from "./ChatMessage";
// import { useSelectedItem } from "../SelectedItemContext";
import { useOutletContext } from "../OutletContext";

const ChatHistory = () => {
	// const [selectedItem, setSelectedItem] = useOutletContext();
	const { selectedItem, setSelectedItem } = useOutletContext();
	let chatData = []
	if (selectedItem !== null) {
		chatData = [
			{
				id: selectedItem.id,
				message: "Hello!",
				isMyMessage: false,
				senderName: selectedItem.name , 
				time: "10:00 AM",
			},
			{
				id: selectedItem.id,
				message: "Hi there!",
				isMyMessage: true,
				senderName: "You",
				time: "10:05 AM",
			},
			{
				id: selectedItem.id,
				message: "Hi there!",
				isMyMessage: true,
				senderName: "You",
				time: "10:05 AM",
			},
			{
				id: selectedItem.id,
				message: "Hi there!",
				isMyMessage: true,
				senderName: "You",
				time: "10:05 AM",
			},
			{
				id: selectedItem.id,
				message: "How are you?",
				isMyMessage: false,
				senderName: selectedItem.name,
				time: "10:10 AM",
			},
			{
				id: selectedItem.id,
				message: "I'm good, thanks!",
				isMyMessage: true,
				senderName: "You",
				time: "10:15 AM",
			},
			{
				id: selectedItem.id,
				message: "Hello!",
				isMyMessage: false,
				senderName: selectedItem.name,
				time: "10:00 AM",
			},
			{
				id: selectedItem.id,
				message: "Hi there!",
				isMyMessage: true,
				senderName: "You",
				time: "10:05 AM",
			},
			{
				id: selectedItem.id,
				message: "How are you?",
				isMyMessage: false,
				senderName: selectedItem.name,
				time: "10:10 AM",
			},
			{
				id: selectedItem.id,
				message: "I'm good, thanks!",
				isMyMessage: true,
				senderName: "You",
				time: "10:15 AM",
			},
			{
				id: selectedItem.id,
				message: "Hello!",
				isMyMessage: false,
				senderName: selectedItem.name,
				time: "10:00 AM",
			},
			{
				id: selectedItem.id,
				message: "Hi there!",
				isMyMessage: true,
				senderName: "You",
				time: "10:05 AM",
			},
			{
				id: selectedItem.id,
				message: "How are you?",
				isMyMessage: false,
				senderName: selectedItem.name,
				time: "10:10 AM",
			},
			{
				id: selectedItem.id,
				message: "I'm good, thanks!",
				isMyMessage: true,
				senderName: "You",
				time: "10:15 AM",
			},
			{
				id: selectedItem.id,
				message: "Hello!",
				isMyMessage: false,
				senderName: selectedItem.name,
				time: "10:00 AM",
			},
			{
				id: selectedItem.id,
				message: "Hi there!",
				isMyMessage: true,
				senderName: "You",
				time: "10:05 AM",
			},
			{
				id: selectedItem.id,
				message: "How are you?",
				isMyMessage: false,
				senderName: selectedItem.name,
				time: "10:10 AM",
			},
			{
				id: selectedItem.id,
				message: "I'm good, thanks!",
				isMyMessage: true,
				senderName: "You",
				time: "10:15 AM",
			},
			{
				id: selectedItem.id,
				message: "Hello!",
				isMyMessage: false,
				senderName: selectedItem.name,
				time: "10:00 AM",
			},
			{
				id: selectedItem.id,
				message: "Hi there!",
				isMyMessage: true,
				senderName: "You",
				time: "10:05 AM",
			},
			{
				id: selectedItem.id,
				message: "How are you?",
				isMyMessage: false,
				senderName: selectedItem.name,
				time: "10:10 AM",
			},
			{
				id: selectedItem.id,
				message: "I'm good, thanks!",
				isMyMessage: true,
				senderName: "You",
				time: "10:15 AM",
			},
			{
				id: selectedItem.id,
				message: "Hello!",
				isMyMessage: false,
				senderName: selectedItem.name,
				time: "10:00 AM",
			},
			{
				id: selectedItem.id,
				message: "Hi there!",
				isMyMessage: true,
				senderName: "You",
				time: "10:05 AM",
			},
			{
				id: selectedItem.id,
				message: "How are you?",
				isMyMessage: false,
				senderName: selectedItem.name,
				time: "10:10 AM",
			},
			{
				id: selectedItem.id,
				message: "I'm good, thanks!",
				isMyMessage: true,
				senderName: "You",
				time: "10:15 AM",
			},
		];
	}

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
		</div>
	);
};

export default ChatHistory;
