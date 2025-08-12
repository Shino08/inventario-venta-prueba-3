export const Header = ({ title, subtitle }) => {
  return (
    <div className="flex justify-between items-center mb-8 sticky top-0 bg-dark-bg z-10 py-2">
      <div>
        <h1 className="text-3xl font-bold mb-2">{title}</h1>
        <p className="text-gray-400">{subtitle}</p>
      </div>
      <div className="flex items-center space-x-4">
        <button className="p-2 bg-dark-card rounded-lg hover:bg-gray-600 transition-colors">
          🔔
        </button>
        <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
          <span className="text-white font-bold">U</span>
        </div>
      </div>
    </div>
  );
};
