import {AlertItem} from './AlertItem';

export const RecentAlerts = ({ ingredientes }) => {
  const alertIngredientes = ingredientes.filter(i => i.estado !== 'En Stock');

  return (
    <div className="bg-dark-card p-6 rounded-lg">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold">Alertas Recientes</h3>
        {alertIngredientes.length > 0 && (
          <span className="bg-red-600 text-white px-2 py-1 rounded-full text-xs">
            {alertIngredientes.length}
          </span>
        )}
      </div>
      
      <div className="space-y-3">
        {alertIngredientes.slice(0, 5).map((ingrediente) => (
          <AlertItem
            key={ingrediente.id}
            ingrediente={ingrediente}
          />
        ))}
      </div>
      
      {alertIngredientes.length === 0 && (
        <div className="text-center text-gray-400 py-8">
          <div className="text-4xl mb-2">✅</div>
          <p>No hay alertas pendientes</p>
          <p className="text-sm">Todo está en orden</p>
        </div>
      )}
      
      {alertIngredientes.length > 5 && (
        <div className="mt-4 text-center">
          <button className="text-blue-400 hover:text-blue-300 text-sm">
            Ver todas las alertas ({alertIngredientes.length})
          </button>
        </div>
      )}
    </div>
  );
};