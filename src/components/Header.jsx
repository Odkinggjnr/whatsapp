import { FiCamera, FiMoreVertical } from "react-icons/fi";
import { AiOutlineSearch } from "react-icons/ai";

export default function Header() {
    {
        return (
            <div className="px-4 py-3  bg-[#111b21] border-b border-gray-800 flex flex-col gap-3 sticky top-0">
                <div className="flex  justify-between items-cenetr">
                    <h1 className="text-xl font-semibold">
                        WhatsApp
                    </h1>
                    <div className="flex items-center space-x-4 text-xl">
                        <FiCamera />
        <FiMoreVertical/>
                    </div>
                </div>
                <div className="relative">
                    <AiOutlineSearch className="absolute right-3 top-2.5 text-gray-400 text-lg" />
                    <input type="text" placeholder="Search...." className="w-full   bg-[#202c33] text-sm text-gray-300 rounded-md py-2 pt-4 pr-4 outline-none"/>
    </div>
        </div>
    )
}}