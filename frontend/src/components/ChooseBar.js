import React, { useState } from "react";
import { IoChatbubbleEllipsesSharp } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { MdOutlineGroupAdd } from "react-icons/md";
import NewContactDialogue from "./AddContactDialogue";

const ChooseBar = ({ menu, setMenu }) => {
  const [isDialogueOpen, setIsDialogueOpen] = useState(false);

  const handleButtonClick = (name) => {
    if (name === "new_contact") {
      setIsDialogueOpen(true);
    } else {
      setMenu(name);
    }
  };

  const handleCloseDialogue = () => {
    setIsDialogueOpen(false);
  };

  return (
    <div className="flex justify-between items-center bg-white p-2">
      <button
        className={`p-2 rounded-full ${
          menu === "contacts" ? "bg-yellow-300" : ""
        }`}
        onClick={() => handleButtonClick("contacts")}
      >
        <CgProfile className="text-5xl" />
      </button>
      <button
        className={`p-2 rounded-full ${
          menu === "chats" ? "bg-blue-300" : ""
        }`}
        onClick={() => handleButtonClick("chats")}
      >
        <IoChatbubbleEllipsesSharp className="text-5xl" />
      </button>
      <button
        className={`p-2 rounded-full ${
          menu === "new_contact" ? "bg-green-300" : ""
        }`}
        onClick={() => handleButtonClick("new_contact")}
      >
        <MdOutlineGroupAdd className="text-5xl" />
      </button>
      {isDialogueOpen && (
        <NewContactDialogue
          onClose={handleCloseDialogue}
          onSubmit={(data) => {
            console.log("Submitting new contact data:", data);
            // You can perform API call here to submit new contact data
          }}
        />
      )}
    </div>
  );
};

export default ChooseBar;
