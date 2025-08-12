import { Button } from '../../ui/Button';

export const SuministroCard = ({ suministro, onEdit, onDelete }) => {
  const getTipoEmoji = (tipo) => {
    const emojiMap = {
      'Envases': '📦',
      'Utensilios': '🥄',
      'Equipos': '⚙️',
      'Limpieza': '🧽',
      'Decoración': '🎨'
    };
    return emojiMap[tipo] || '📋';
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
    <div className="bg-dark-card rounded-lg p-6 hover:bg-gray-700 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold">{suministro.nombre}</h3>
        <span className="text-2xl">{getTipoEmoji(suministro.tipo)}</span>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex justify-between">
          <span className="text-gray-400">Tipo:</span>
          <span>{suministro.tipo}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">Stock:</span>
          <span>{suministro.cantidad} unidades</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">Mínimo:</span>
          <span>{suministro.minimo} unidades</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-400">Estado:</span>
          <span className={`px-2 py-1 rounded-full text-xs ${getEstadoClass(suministro.estado)} text-white`}>
            {suministro.estado}
          </span>
        </div>
      </div>
      
      <p className="text-sm text-gray-300 mb-4">{suministro.descripcion}</p>
      
      <div className="flex space-x-2">
        <Button variant="primary" size="sm" className="flex-1" onClick={() => onEdit(suministro.id)}>
          Editar
        </Button>
        <Button variant="danger" size="sm" onClick={() => onDelete(suministro.id)}>
          🗑️
        </Button>
      </div>
    </div>
  );
};


