import { NavLink } from "react-router-dom";
import { IoChatbubbleSharp, IoCallSharp, IoPeopleCircleSharp, IoConstructSharp, IoConstruct } from "react-icons/io5";

export default function BottomNav() {
    const tabs = [
        { name: "Chats", icon: <IoChatbubbleSharp size={22} />, path: "/" },
        { name: "Calls", icon: <IoCallSharp size={22} />, path: "/calls" },
        { name: "Updates", icon: <IoPeopleCircleSharp size={22} />, path: "/updates" },
        {name: "Tools", icon:<IoConstruct size={22}/>, path:"/tools"}
    ]
    return (
        <div className="bg-[#111b21] border-gray-800 flex justify-around py-2 fixed bottom-0 left-0 right-0">
            {tabs.map((tab) => (
                <NavLink key={tab.name} to={tab.path} end className={({isActive}) => `flex flex-col items-center tetx-xs ${isActive ? "text-green-500" : "text-gray-400"}`
                }> {tab.icon}
                    <span className="text-[11px] mt-1">{tab.name}</span>
                    </NavLink>
            ))}
        </div>
    )
}