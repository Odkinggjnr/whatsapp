import { FiCamera, FiSearch, FiMoreVertical, FiUser, FiEdit2 } from "react-icons/fi";
import { AiOutlinePlus } from "react-icons/ai";

const updates = [
  { name: "Bridget", time: "Yesterday" },
  { name: "Mom", time: "Yesterday" },
  { name: "Dr. Naz", time: "Yesterday" },
  { name: "Deborah cm", time: "01:12" },
  { name: "Micheal", time: "Yesterday" },
  { name: "Okere", time: "Yesterday" },
  { name: "Elysian", time: "Yesterday" }
];

export default function Updates() {
  return (
    <div className="min-h-screen bg-gray-900 text-white relative pb-28">
      {/* Header */}
      <div className="flex justify-between items-center px-4 py-3 border-b border-gray-800">
        <h1 className="text-xl font-semibold">Updates</h1>
        <div className="flex items-center space-x-4 text-xl">
          <FiCamera className="cursor-pointer" />
          <FiSearch className="cursor-pointer" />
          <FiMoreVertical className="cursor-pointer" />
        </div>
      </div>

      {/* My Status */}
      <div className="px-4 mt-4">
        <h2 className="text-gray-400 font-medium mb-2">Status</h2>
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center">
              <FiUser className="text-gray-400 text-2xl" />
            </div>
            <div className="absolute bottom-0 right-0 bg-green-500 rounded-full p-[2px] border-2 border-gray-900">
              <AiOutlinePlus size={12} />
            </div>
          </div>
          <div>
            <p className="font-medium">My Status</p>
            <p className="text-sm text-gray-500">Tap to add status update</p>
          </div>
        </div>
      </div>

      {/* Recent Updates */}
      <div className="px-4 mt-6">
        <h2 className="text-gray-400 font-medium mb-3">Recent Updates</h2>
        <div className="space-y-4">
          {updates.map((status, i) => (
            <div
              key={i}
              className="flex items-center space-x-3 hover:bg-gray-800 rounded-xl p-2 transition-colors duration-200"
            >
              <div className="relative">
                <div className="p-[2px] bg-gradient-to-tr from-green-500 to-lime-400 rounded-full">
                  <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center">
                    <FiUser className="text-gray-400 text-2xl" />
                  </div>
                </div>
              </div>
              <div>
                <p className="font-medium">{status.name}</p>
                <p className="text-sm text-gray-500">{status.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-20 right-6 flex flex-col items-end space-y-4">
        <button className="bg-gray-700 p-3 rounded-full shadow-lg hover:bg-gray-600 transition"><FiEdit2 className="text-white text-xl" /></button>
        <button className="bg-green-500 p-4 rounded-full shadow-lg hove:bg-green-600 transition"><FiCamera className="text-white text-xl"/></button>
      </div>
    </div>
  );
}
