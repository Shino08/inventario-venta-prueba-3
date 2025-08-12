import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

// Registrar los componentes necesarios
ChartJS.register(ArcElement, Tooltip, Legend);

export const SalesReports = ({ sales }) => {
  const calculatePeriodSales = () => {
    const today = new Date();
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const weekStart = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);

    const todaySales = sales.filter(sale => new Date(sale.fecha) >= todayStart)
      .reduce((sum, sale) => sum + sale.total, 0);
    
    const weekSales = sales.filter(sale => new Date(sale.fecha) >= weekStart)
      .reduce((sum, sale) => sum + sale.total, 0);
    
    const monthSales = sales.filter(sale => new Date(sale.fecha) >= monthStart)
      .reduce((sum, sale) => sum + sale.total, 0);

    return { todaySales, weekSales, monthSales };
  };

  const getTopProducts = () => {
    const productCount = sales.reduce((acc, sale) => {
      sale.productos.forEach(product => {
        acc[product.sabor] = (acc[product.sabor] || 0) + product.cantidad;
      });
      return acc;
    }, {});

    return Object.entries(productCount)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3);
  };

  const getPaymentMethodData = () => {
    const paymentMethods = sales.reduce((acc, sale) => {
      const method = sale.metodoPago.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
      acc[method] = (acc[method] || 0) + 1;
      return acc;
    }, {});

    return {
      labels: Object.keys(paymentMethods),
      datasets: [{
        data: Object.values(paymentMethods),
        backgroundColor: ['#10B981', '#3B82F6', '#F59E0B', '#8B5CF6'],
        borderWidth: 0
      }]
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { 
          color: '#fff',
          font: {
            size: 12
          }
        }
      }
    }
  };

  const { todaySales, weekSales, monthSales } = calculatePeriodSales();
  const topProducts = getTopProducts();
  const paymentData = getPaymentMethodData();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-xl font-bold mb-4">Ventas por Período</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span>Ventas Hoy:</span>
            <span className="text-green-400 font-bold">${todaySales.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Ventas Esta Semana:</span>
            <span className="text-green-400 font-bold">${weekSales.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Ventas Este Mes:</span>
            <span className="text-green-400 font-bold">${monthSales.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-xl font-bold mb-4">Productos Más Vendidos</h3>
        <div className="space-y-3">
          {topProducts.map(([product, count], index) => (
            <div key={product} className="flex justify-between items-center">
              <span>{product}</span>
              <span className="bg-blue-600 px-2 py-1 rounded text-sm">
                {count} unidades
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 p-6 rounded-lg lg:col-span-2">
        <h3 className="text-xl font-bold mb-4">Métodos de Pago</h3>
        <div style={{ height: '300px' }}>
          <Doughnut data={paymentData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
};

