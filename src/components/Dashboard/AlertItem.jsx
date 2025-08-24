export const AlertItem = ({ ingrediente }) => {
  const getAlertStyle = (estado) => {
    switch(estado) {
      case 'Agotado':
        return {
          bgColor: 'bg-red-600',
          textColor: 'text-red-100',
          icon: '🚨'
        };
      case 'Bajo Stock':
        return {
          bgColor: 'bg-yellow-600',
          textColor: 'text-yellow-100',
          icon: '⚠️'
        };
      default:
        return {
          bgColor: 'bg-gray-600',
          textColor: 'text-gray-100',
          icon: 'ℹ️'
        };
    }
  };

  const alertStyle = getAlertStyle(ingrediente.estado);

  return (
    <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors">
      <div className="flex items-center space-x-3">
        <span className="text-xl">{alertStyle.icon}</span>
        <div>
          <p className="font-medium">{ingrediente.nombre}</p>
          <p className="text-sm text-gray-400">
            Cantidad: {ingrediente.cantidad || 0} {ingrediente.unidad || 'unidades'}
          </p>
        </div>
      </div>
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${alertStyle.bgColor} ${alertStyle.textColor}`}>
        {ingrediente.estado}
      </span>
    </div>
  );
};