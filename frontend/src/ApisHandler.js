//This File Handles all api callings

const chats = [
	{ photoUrl: "", name: "John Doe", latestMessage: "Hello, how are you?" },
	{ photoUrl: "profile.svg", name: "Alice Smith", latestMessage: "Hey there!" },
	{
		photoUrl: "profile.svg",
		name: "hasan kachal",
		latestMessage: "Hey there!",
	},
	{ photoUrl: "profile.svg", name: "ali rezaaa", latestMessage: "Hey there!" },
	{ photoUrl: "profile.svg", name: "user bad", latestMessage: "Hey there!" },
	// Add more dummy data as needed
];


const contacts = [
	{ photoUrl: "", name: "Contact ", latestMessage: "Hello, how are you?" },
	{ photoUrl: "", name: "Contanct 2 ", latestMessage: "sdsd!" },
	// Add more dummy data as needed
];


export function getUserChats(){
    console.log("get chats")
    return chats;

}

export function getUserContacts(){
    console.log("get contacts")
    return contacts;
}
