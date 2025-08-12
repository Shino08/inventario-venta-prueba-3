export const SearchBar = ({ placeholder, value, onChange }) => {
  return (
    <div className="mb-4">
      <div className="relative max-w-sm">
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-dark-card text-white px-4 py-3 pl-10 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none transition-colors"
        />
        <span className="absolute left-3 top-3 text-gray-400">🔍</span>
      </div>
    </div>
  );
};


