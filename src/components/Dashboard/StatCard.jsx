export const StatCard = ({ title, value, icon, bgColor, textColor }) => {
  return (
    <div className={`${bgColor} p-6 rounded-lg transform hover:scale-105 transition-transform duration-200`}>
      <div className="flex items-center justify-between">
        <div>
          <p className={textColor}>{title}</p>
          <p className="text-3xl font-bold">{value}</p>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </div>
  );
};

