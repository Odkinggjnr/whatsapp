import { BsPinAngleFill } from "react-icons/bs";

export default function ChatItem({ name, message, time, pinned, icon }) {
    return (
        <div className="flex items-center py-3 cursor-pointer hover:bg-[#1f2c33] transition-all duration-200">
            <div className="w-12 h-12 bg-[#2a3942] rounded-full flex items-center justify-center text-xl">
                {icon}
            </div>
            <div className="flex-1 ml-3">
                <div className="flex justify-between items-center">
                    <p className="font-medium">{name}</p>
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                        {pinned && <BsPinAngleFill className="text-gray-400" />}
                        {time && <span>{time}</span>}
                    </div>
                </div>
                <p className="text-sm text-gray-400 truncate w-[220px]">{message}</p>
            </div>
        </div>
    );
}
