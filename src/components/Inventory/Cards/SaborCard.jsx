import { Button } from '../../ui/Button';

export const SaborCard = ({ sabor, onEdit, onDelete }) => {
  const getColorClass = (color) => {
    const colorMap = {
      amber: "from-amber-600 to-amber-800",
      yellow: "from-yellow-200 to-yellow-400",
      pink: "from-pink-400 to-pink-600",
      green: "from-green-400 to-green-600",
      orange: "from-orange-300 to-orange-500",
      purple: "from-purple-500 to-purple-700"
    };
    return colorMap[color] || "from-gray-400 to-gray-600";
  };

  const getEstadoClass = (estado) => {
    switch(estado) {
      case "En Stock": return "bg-green-600";
      case "Bajo Stock": return "bg-yellow-600";
      case "Agotado": return "bg-red-600";
      default: return "bg-gray-600";
    }
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-all duration-300">
      {/* Imagen del helado */}
      <div className={`relative h-48 bg-gradient-to-br ${getColorClass(sabor.color)} overflow-hidden`}>
        {sabor.imagen ? (
          <img src={sabor.imagen} alt={sabor.nombre} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-20 h-20 bg-white bg-opacity-30 rounded-full flex items-center justify-center">
              <span className="text-4xl">{sabor.emoji}</span>
            </div>
          </div>
        )}
        {/* Badge de estado */}
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getEstadoClass(sabor.estado)} text-white`}>
            {sabor.estado}
          </span>
        </div>
      </div>
      
      {/* Contenido de la card */}
      <div className="p-4 bg-white text-gray-800">
        <h3 className="font-bold text-lg mb-1 text-gray-900">{sabor.nombre}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{sabor.descripcion}</p>
        
        {/* Stock info */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-xs text-gray-500">Stock:</span>
            <span className="font-semibold text-gray-900">{sabor.cantidad}L</span>
          </div>
        </div>
        
        {/* Botones de acción */}
        <div className="flex space-x-2">
          <Button variant="primary" size="sm" className="flex-1" onClick={() => onEdit(sabor.id)}>
            Editar
          </Button>
          <Button variant="danger" size="sm" onClick={() => onDelete(sabor.id)}>
            🗑️
          </Button>
        </div>
      </div>
    </div>
  );
};


