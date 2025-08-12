export const IngredientesTable = ({ ingredientes, onEdit, onDelete }) => {
  const getEstadoClass = (estado) => {
    switch(estado) {
      case "En Stock": return "bg-green-600";
      case "Bajo Stock": return "bg-yellow-600";
      case "Agotado": return "bg-red-600";
      default: return "bg-gray-600";
    }
  };

  return (
    <div className="bg-dark-card rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-full">
          <thead className="bg-gray-700">
            <tr>
              <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Ingrediente
              </th>
              <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider hidden sm:table-cell">
                Categoría
              </th>
              <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Stock
              </th>
              <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider hidden md:table-cell">
                Unidad
              </th>
              <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Estado
              </th>
              <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="bg-dark-card divide-y divide-gray-600">
            {ingredientes.map((ingrediente) => (
              <tr key={ingrediente.id} className="hover:bg-gray-700 transition-colors">
                <td className="px-3 sm:px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-white">{ingrediente.nombre}</div>
                  <div className="text-xs text-gray-400 sm:hidden">{ingrediente.categoria}</div>
                </td>
                <td className="px-3 sm:px-6 py-4 whitespace-nowrap hidden sm:table-cell">
                  <div className="text-sm text-gray-300">{ingrediente.categoria}</div>
                </td>
                <td className="px-3 sm:px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-white">{ingrediente.cantidad} {ingrediente.unidad}</div>
                </td>
                <td className="px-3 sm:px-6 py-4 whitespace-nowrap hidden md:table-cell">
                  <div className="text-sm text-gray-300">{ingrediente.unidad}</div>
                </td>
                <td className="px-3 sm:px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getEstadoClass(ingrediente.estado)} text-white`}>
                    {ingrediente.estado}
                  </span>
                </td>
                <td className="px-3 sm:px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex flex-col sm:flex-row space-y-1 sm:space-y-0 sm:space-x-3">
                    <button 
                      className="text-blue-400 hover:text-blue-300 text-xs sm:text-sm" 
                      onClick={() => onEdit(ingrediente.id)}
                    >
                      Editar
                    </button>
                    <button 
                      className="text-red-400 hover:text-red-300 text-xs sm:text-sm" 
                      onClick={() => onDelete(ingrediente.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};


