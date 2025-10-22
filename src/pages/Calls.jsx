import { FiCamera, FiMoreVertical } from "react-icons/fi";
import { AiOutlineSearch } from "react-icons/ai";
import { IoCallOutline, IoVideocamOutline } from "react-icons/io5";
import { BsArrowDownLeft, BsArrowUpRight } from "react-icons/bs";

export default function Calls() {
  const favorites = [
    { name: "CodewithSamuel2(c++)", icon: "" }
  ];

  const recentCalls = [
    { name: "Pastor Dan", icon: "", type: "incoming", time: "19 October, 18:28", color: "text-green-400" },
    { name: "Pastor Dan", icon: "", type: "missed", time: "19 October, 16:24", color: "text-red-400" },
    { name: "Confidence(3)", icon: "", type: "incoming", time: "18 October, 19:32", color: "text-green-400" },
    { name: "Chinenye", icon: "", type: "outgoing", time: "10 October, 19:32", color: "text-green-400" },
    { name: "~Starboy", icon: "", type: "incoming", time: "8 October, 14:22", color: "text-green-400" }
  ];

  return (
    <div className="min-h-screen bg-[#111b21] text-white pb-20">
      {/* Header */}
      <div className="px-4 py-3 flex justify-between items-center border-b border-gray-800">
        <h1 className="text-xl font-semibold">Calls</h1>
        <div className="flex items-center space-x-5 text-xl">
          <FiCamera />
          <AiOutlineSearch />
          <FiMoreVertical />
        </div>
      </div>

      {/* Favorites */}
      <div className="px-4 mt-4">
        <h2 className="text-lg font-medium mb-2">Favorites</h2>
        {favorites.map((fav, i) => (
          <div
            key={i}
            className="flex justify-between items-center py-2 border-b border-gray-800 hover:bg-[#1f2c33] transition-colors duration-200"
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-[#2a3942] flex justify-center items-center text-2xl font-semibold">
                {fav.icon || fav.name.charAt(0)}
              </div>
              <p className="font-medium">{fav.name}</p>
            </div>
            <div className="flex space-x-5 text-xl text-gray-400">
              <IoCallOutline className="hover:text-green-400 cursor-pointer" />
              <IoVideocamOutline className="hover:text-green-400 cursor-pointer" />
            </div>
          </div>
        ))}
      </div>

      {/* Recent Calls */}
      <div className="px-4 mt-6">
        <h2 className="text-lg font-medium mb-2">Recent</h2>
        {recentCalls.map((call, i) => (
          <div
            key={i}
            className="flex justify-between items-center py-3 border-b border-gray-800 hover:bg-[#1f2c33] transition-colors duration-200"
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-[#2a3942] flex justify-center items-center text-2xl font-semibold">
                {call.icon || call.name.charAt(0)}
              </div>
              <div>
                <p className="font-medium">{call.name}</p>
                <div className="flex items-center space-x-2 text-sm text-gray-400">
                  {call.type === "incoming" && <BsArrowDownLeft className={call.color} />}
                  {call.type === "outgoing" && <BsArrowUpRight className={call.color} />}
                  {call.type === "missed" && <BsArrowDownLeft className={call.color} />}
                  <span>{call.time}</span>
                </div>
              </div>
            </div>
            <IoCallOutline className="text-xl text-gray-400 hover:text-green-400 cursor-pointer" />
          </div>
        ))}
      </div>
      <div className="fixed bottom-20 right-4 bg-green-600 p-4 rounded-full shadow-lg cursor-pointer">
   <IoCallOutline className="text-white text-2xl" />
      </div>
    </div>
  );
}
