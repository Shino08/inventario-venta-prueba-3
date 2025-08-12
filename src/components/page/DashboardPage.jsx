import { useState, useEffect } from 'react';
import { useInventario } from '../../hooks/useInventario';
import { Header } from '../layout/Header';

export const Dashboard = () => {
  const { sabores, ingredientes, suministros } = useInventario();
  
  const [stats, setStats] = useState({
    totalSabores: 0,
    saboresDisponibles: 0,
    ingredientesBajoStock: 0,
    suministrosAgotados: 0,
    ventasHoy: 0,
    ingresosDiarios: 0
  });

  // Generar números aleatorios una sola vez al montar el componente
  const [randomStats] = useState(() => ({
    ventasHoy: Math.floor(Math.random() * 150) + 50,
    ingresosDiarios: Math.floor(Math.random() * 5000) + 2000
  }));

  useEffect(() => {
    setStats({
      totalSabores: sabores.length,
      saboresDisponibles: sabores.filter(s => s.estado === 'En Stock').length,
      ingredientesBajoStock: ingredientes.filter(i => i.estado === 'Bajo Stock').length,
      suministrosAgotados: suministros.filter(s => s.estado === 'Agotado').length,
      ventasHoy: randomStats.ventasHoy, // Usar el valor estático
      ingresosDiarios: randomStats.ingresosDiarios // Usar el valor estático
    });
  }, [sabores, ingredientes, suministros, randomStats]);

  return (
    <div className="p-8">
      
      <Header 
      title={'Dashboard'} 
      subtitle={'Resumen de ventas'}
      />

      {/* Cards de estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-blue-600 p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">Ventas Hoy</p>
              <p className="text-3xl font-bold">{stats.ventasHoy}</p>
            </div>
            <div className="text-4xl">💰</div>
          </div>
        </div>

        <div className="bg-green-600 p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Ingresos Diarios</p>
              <p className="text-3xl font-bold">${stats.ingresosDiarios}</p>
            </div>
            <div className="text-4xl">📈</div>
          </div>
        </div>

        <div className="bg-purple-600 p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">Sabores Disponibles</p>
              <p className="text-3xl font-bold">{stats.saboresDisponibles}/{stats.totalSabores}</p>
            </div>
            <div className="text-4xl">🍦</div>
          </div>
        </div>

        <div className="bg-orange-600 p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100">Alertas</p>
              <p className="text-3xl font-bold">{stats.ingredientesBajoStock + stats.suministrosAgotados}</p>
            </div>
            <div className="text-4xl">⚠️</div>
          </div>
        </div>
      </div>

      {/* Gráficos y resúmenes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-dark-card p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-4">Sabores más Populares</h3>
          <div className="space-y-3">
            {sabores.slice(0, 5).map((sabor, index) => (
              <div key={sabor.id} className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className="mr-3">{sabor.emoji}</span>
                  <span>{sabor.nombre}</span>
                </div>
                <span className="text-gray-400">{Math.floor(Math.random() * 0) + 0} ventas</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-dark-card p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-4">Alertas Recientes</h3>
          <div className="space-y-3">
            {ingredientes
              .filter(i => i.estado !== 'En Stock')
              .slice(0, 5)
              .map((ingrediente) => (
                <div key={ingrediente.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{ingrediente.nombre}</p>
                    <p className="text-sm text-gray-400">{ingrediente.estado}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs ${
                    ingrediente.estado === 'Agotado' ? 'bg-red-600' : 'bg-yellow-600'
                  }`}>
                    {ingrediente.estado}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};


