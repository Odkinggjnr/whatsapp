import Header from "../components/Header";
import ChatItem from "../components/ChatItem";
import { FiUser } from "react-icons/fi";

export default function Chats() {
    const chats = [
        { name: "ChatGpt", message: "There is no shortcut in making money, go and hustle werey! hardwork pays.", time: "23:36", pinned: true, icon: <FiUser /> },
        { name: "Iam_ Samuel(You)", message: "You can reply with something encou....", time: "18/10/2025", pinned: true, icon: <FiUser /> },
        { name: "codewithSamuel3(c++)", message: "~Vera My Ex left", time: "11/10/2025", pinned: true, icon: <FiUser /> },
        { name: "Pastor Dan", message: "May the Lord strengthen you", time: "23:41", icon: <FiUser /> },
        { name: "+233 9126045925", message: "e no easy", time: "23:31", icon: <FiUser /> },
        { name: "Mom", message: "God is faithful", icon: <FiUser /> },
        {name: "John Doe", message: "Let's catch up tomorrow", time: "20:15", icon: <FiUser /> },
    ];
    return (
        <>
            <Header />
            <div className="px-4  pt-2 pb-20">
                <div className="flex space-x-3 mb-3">
                    <button className="px-3 py-1.5 bg-[#202c33] rounded-full text-sm">
                        ALL
                    </button>
                    <button className="px-3 py-1.5 bg-[#202c33] rounded-full text-sm">Unread128</button>
                    <button className="px-3 py-1.5 bg-[#202c33] rounded-full text-sm">
                        Groups31
                    </button>
                </div>
                <div>
                    {chats.map((chat, i) => (
                        <ChatItem key={i} {...chat}/>
                    ))}
                </div>
            </div>
        </>
    )
}