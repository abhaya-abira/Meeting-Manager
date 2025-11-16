const Navbar = () => {
  return (
    <div className="flex-1 flex items-center justify-between p-4 bg-white border-b">
      <div className="relative w-96">
        <input
          type="text"
          placeholder="Search meetings..."
          className="w-full pl-10 pr-4 py-2 border rounded-lg"
        />
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          {/* Search Icon */}
        </div>
      </div>
      <div className="flex items-center">
        <button className="p-2 rounded-full hover:bg-gray-100">
          {/* Bell Icon */}
        </button>
        <div className="ml-4 w-10 h-10 bg-gray-300 rounded-full"></div>
      </div>
    </div>
  );
};

export default Navbar;
