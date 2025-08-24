export const FlavorItem = ({ sabor, ventas, position }) => {
  const getPositionColor = (pos) => {
    switch(pos) {
      case 1: return 'text-yellow-400'; // Oro
      case 2: return 'text-gray-300';   // Plata
      case 3: return 'text-orange-400'; // Bronce
      default: return 'text-gray-500';
    }
  };

  const getPositionIcon = (pos) => {
    switch(pos) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `${pos}°`;
    }
  };

  return (
    <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors">
      <div className="flex items-center space-x-3">
        <span className={`font-bold ${getPositionColor(position)}`}>
          {getPositionIcon(position)}
        </span>
        <span className="text-2xl">{sabor.emoji}</span>
        <div>
          <p className="font-medium">{sabor.nombre}</p>
          <p className="text-sm text-gray-400">{sabor.estado}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-semibold">{ventas} ventas</p>
        <p className="text-sm text-gray-400">hoy</p>
      </div>
    </div>
  );
};