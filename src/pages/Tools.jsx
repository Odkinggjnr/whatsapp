import { FaPlus, FaCheckCircle, FaTh, FaBullhorn, FaTag, FaComment, FaArrowUp, FaArrowDown} from "react-icons/fa";

const Tools = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Tools</h2>
        <div className="flex space-x-2">
          <button className="p-2">
            <FaPlus className="w-6 h-6"/>
          </button>
          <button className="p-2"><FaCheckCircle className="w-6 h-6"/></button>
        </div>
      </div>
      <div className="mb-6">
        <h3 className="text-sm text-gray-400">Last 7 days Performance</h3>
        <div className="grid grid-cols-3 gap-4 mt-2">
          <div className="bg-gray-800 p-4 rounded-lg text-center">
            <p className="text-gray-400 text-sm">Conversations started</p>
            <p className="text-lg font-semibold text-red-400">11 <span className="text-red-400"><FaArrowDown/></span></p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg text-center">
            <p className="text-gray-400 text-sm">Catalogue Views</p>
           __
          </div>
          <div className="bg-gray-800 p-4 rounded-lg text-center">
            <p className="text-gray-400 text-sm">Status Views</p>
            <p className="text-lg font-semibold text-green-400">743 <span><FaArrowUp/></span></p>
          </div>
        </div>
      </div>
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Grow your business</h3>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <FaCheckCircle className="w-5 h-5 text-gray-400" />
            <span>Meta Verified</span>
            <span className="text-gray-400 ml-auto">Show that your profile is verified</span>
          </div>
          <div className="flex items-center space-x-2"><FaTh className="w-5 h-5 text-gray-400" /><span>Catalogue</span>
            <span className="text-gray-400 ml-auto">Show products and services</span></div>
          <div className="flex items-center space-x-2">
            <FaBullhorn className="w-5 h-5 text-gray-400"/><span >Advertise</span> <span className="text-gray-400 ml-auto">Start conversations on WhatsApp with Facebook and Instagram ads</span>
          </div>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-2">Organise Your Chats</h3>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <FaTag className="w-5 h-5 text-gray-400" />
            <span>Labels</span>
            <span className="text-gray-400 ml-auto">Organise chats and customers</span>
          </div>
          <div className="flex items-center space-x-2">
            <FaComment className="w-5 h-5 text-gray-400" /><span>
              Greeting message
            </span>
            <span className="text-gray-400 ml-auto">Welcome new customers automatically</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Tools;