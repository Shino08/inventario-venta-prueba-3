import { useState, useEffect } from 'react';

export const useDashboardStats = (sabores, ingredientes, suministros) => {
  const [stats, setStats] = useState({
    totalSabores: 0,
    saboresDisponibles: 0,
    ingredientesBajoStock: 0,
    suministrosAgotados: 0,
    ventasHoy: 0,
    ingresosDiarios: 0
  });

  // Generar números aleatorios una sola vez
  const [randomStats] = useState(() => ({
    ventasHoy: Math.floor(Math.random() * 150) + 50,
    ingresosDiarios: Math.floor(Math.random() * 5000) + 2000
  }));

  useEffect(() => {
    const calculateStats = () => {
      setStats({
        totalSabores: sabores.length,
        saboresDisponibles: sabores.filter(s => s.estado === 'En Stock').length,
        ingredientesBajoStock: ingredientes.filter(i => i.estado === 'Bajo Stock').length,
        suministrosAgotados: suministros.filter(s => s.estado === 'Agotado').length,
        ventasHoy: randomStats.ventasHoy,
        ingresosDiarios: randomStats.ingresosDiarios
      });
    };

    calculateStats();
  }, [sabores, ingredientes, suministros, randomStats]);

  return stats;
};
