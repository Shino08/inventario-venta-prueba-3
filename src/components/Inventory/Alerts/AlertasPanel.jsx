import { useMemo } from 'react';

export const AlertasPanel = ({ sabores, ingredientes, suministros }) => {
  const alertas = useMemo(() => {
    const alertasList = [];

    // Generar alertas de sabores
    sabores.forEach(sabor => {
      if (sabor.cantidad === 0) {
        alertasList.push({
          tipo: 'error',
          titulo: `Sabor Agotado: ${sabor.nombre}`,
          descripcion: 'Este sabor está completamente agotado y necesita reposición inmediata.',
          categoria: 'Sabores'
        });
      } else if (sabor.cantidad < 5) {
        alertasList.push({
          tipo: 'warning',
          titulo: `Stock Bajo: ${sabor.nombre}`,
          descripcion: `Quedan solo ${sabor.cantidad}L disponibles.`,
          categoria: 'Sabores'
        });
      }
    });

    // Generar alertas de ingredientes
    ingredientes.forEach(ingrediente => {
      if (ingrediente.cantidad === 0) {
        alertasList.push({
          tipo: 'error',
          titulo: `Ingrediente Agotado: ${ingrediente.nombre}`,
          descripcion: 'Este ingrediente está agotado y puede afectar la producción.',
          categoria: 'Ingredientes'
        });
      } else if (ingrediente.cantidad <= ingrediente.minimo) {
        alertasList.push({
          tipo: 'warning',
          titulo: `Stock Bajo: ${ingrediente.nombre}`,
          descripcion: `Stock actual: ${ingrediente.cantidad}${ingrediente.unidad}. Mínimo requerido: ${ingrediente.minimo}${ingrediente.unidad}`,
          categoria: 'Ingredientes'
        });
      }
    });

    // Generar alertas de suministros
    suministros.forEach(suministro => {
      if (suministro.cantidad === 0) {
        alertasList.push({
          tipo: 'error',
          titulo: `Suministro Agotado: ${suministro.nombre}`,
          descripcion: 'Este suministro está agotado.',
          categoria: 'Suministros'
        });
      } else if (suministro.cantidad <= suministro.minimo) {
        alertasList.push({
          tipo: 'warning',
          titulo: `Stock Bajo: ${suministro.nombre}`,
          descripcion: `Stock actual: ${suministro.cantidad} unidades. Mínimo requerido: ${suministro.minimo} unidades`,
          categoria: 'Suministros'
        });
      }
    });

    return alertasList;
  }, [sabores, ingredientes, suministros]);

  const contadores = useMemo(() => {
    const agotados = alertas.filter(a => a.tipo === 'error').length;
    const bajoStock = alertas.filter(a => a.tipo === 'warning').length;
    const vencer = Math.floor(Math.random() * 5); // Simulado

    return { agotados, bajoStock, vencer };
  }, [alertas]);

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">Alertas de Stock</h2>
      
      {/* Alert Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-red-600 p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100">Productos Agotados</p>
              <p className="text-3xl font-bold">{contadores.agotados}</p>
            </div>
            <div className="text-4xl">🚨</div>
          </div>
        </div>
        
        <div className="bg-yellow-600 p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100">Stock Bajo</p>
              <p className="text-3xl font-bold">{contadores.bajoStock}</p>
            </div>
            <div className="text-4xl">⚠️</div>
          </div>
        </div>
        
        <div className="bg-blue-600 p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">Próximos a Vencer</p>
              <p className="text-3xl font-bold">{contadores.vencer}</p>
            </div>
            <div className="text-4xl">📅</div>
          </div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {alertas.length > 0 ? (
          alertas.map((alerta, index) => (
            <div
              key={index}
              className={`bg-dark-card rounded-lg p-4 border-l-4 ${
                alerta.tipo === 'error' ? 'border-red-500' : 'border-yellow-500'
              } hover:bg-gray-700 transition-colors`}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className={`font-bold ${
                  alerta.tipo === 'error' ? 'text-red-400' : 'text-yellow-400'
                }`}>
                  {alerta.titulo}
                </h4>
                <span className="text-xs bg-gray-600 px-2 py-1 rounded-full">
                  {alerta.categoria}
                </span>
              </div>
              <p className="text-gray-300 text-sm">{alerta.descripcion}</p>
              <div className="mt-3">
                <button className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors">
                  Resolver →
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-dark-card rounded-lg p-8 text-center">
            <div className="text-4xl mb-4">✅</div>
            <h3 className="text-xl font-bold mb-2">¡Todo en orden!</h3>
            <p className="text-gray-400">No hay alertas de stock en este momento.</p>
          </div>
        )}
      </div>
    </div>
  );
};


