import React from 'react';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

// Registrar los componentes necesarios
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const SalesAnalysis = ({ sales }) => {
  const getSalesChartData = () => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      return date;
    });

    const dailySales = last7Days.map(date => {
      const dayStart = new Date(date.getFullYear(), date.getMonth(), date.getDate());
      const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);
      
      return sales
        .filter(sale => {
          const saleDate = new Date(sale.fecha);
          return saleDate >= dayStart && saleDate < dayEnd;
        })
        .reduce((sum, sale) => sum + sale.total, 0);
    });

    const labels = last7Days.map(date => 
      date.toLocaleDateString('es-ES', { weekday: 'short' })
    );

    return {
      labels,
      datasets: [{
        label: 'Ventas ($)',
        data: dailySales,
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true
      }]
    };
  };

  const getHoursChartData = () => {
    const hourRanges = [
      { label: '9-11', start: 9, end: 11 },
      { label: '11-13', start: 11, end: 13 },
      { label: '13-15', start: 13, end: 15 },
      { label: '15-17', start: 15, end: 17 },
      { label: '17-19', start: 17, end: 19 },
      { label: '19-21', start: 19, end: 21 }
    ];

    const hourlySales = hourRanges.map(range => {
      return sales.filter(sale => {
        const hour = new Date(sale.fecha).getHours();
        return hour >= range.start && hour < range.end;
      }).length;
    });

    return {
      labels: hourRanges.map(range => range.label),
      datasets: [{
        label: 'Ventas por Hora',
        data: hourlySales,
        backgroundColor: '#10B981',
        borderRadius: 4
      }]
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { 
        ticks: { color: '#fff' },
        grid: { color: '#374151' }
      },
      x: { 
        ticks: { color: '#fff' },
        grid: { color: '#374151' }
      }
    },
    plugins: {
      legend: {
        labels: { color: '#fff' }
      }
    }
  };

  const calculateCustomerStats = () => {
    const customerTypes = sales.reduce((acc, sale) => {
      acc[sale.cliente.tipo] = (acc[sale.cliente.tipo] || 0) + 1;
      return acc;
    }, {});

    const totalSales = sales.reduce((sum, sale) => sum + sale.total, 0);
    const averageTicket = sales.length > 0 ? totalSales / sales.length : 0;

    return {
      nuevos: customerTypes.regular || 0,
      recurrentes: (customerTypes.frecuente || 0) + (customerTypes.vip || 0),
      averageTicket
    };
  };

  const { nuevos, recurrentes, averageTicket } = calculateCustomerStats();
  const salesData = getSalesChartData();
  const hoursData = getHoursChartData();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-xl font-bold mb-4">Tendencias de Ventas</h3>
        <div style={{ height: '300px' }}>
          <Line data={salesData} options={chartOptions} />
        </div>
      </div>

      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-xl font-bold mb-4">Análisis de Clientes</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span>Clientes Nuevos:</span>
            <span className="text-blue-400 font-bold">{nuevos}</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Clientes Recurrentes:</span>
            <span className="text-green-400 font-bold">{recurrentes}</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Ticket Promedio:</span>
            <span className="text-yellow-400 font-bold">${averageTicket.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 p-6 rounded-lg lg:col-span-2">
        <h3 className="text-xl font-bold mb-4">Horarios de Mayor Venta</h3>
        <div style={{ height: '300px' }}>
          <Bar data={hoursData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
};