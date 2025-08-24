import { useState, useEffect } from 'react';
import { useInventario } from '../hooks/useInventario';
import { Header } from '../layout/Header';
import {StatsCards} from '../components/Dashboard/StatsCards';
import {PopularFlavors} from '../components/Dashboard/PopularFlavors';
import {RecentAlerts} from '../components/Dashboard/RecentAlerts';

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
      ventasHoy: randomStats.ventasHoy,
      ingresosDiarios: randomStats.ingresosDiarios
    });
  }, [sabores, ingredientes, suministros, randomStats]);

  return (
    <div className="p-8">
      <Header 
        title={'Dashboard'} 
        subtitle={'Resumen de ventas'}
      />

      <StatsCards stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PopularFlavors sabores={sabores} />
        <RecentAlerts ingredientes={ingredientes} />
      </div>
    </div>
  );
};
