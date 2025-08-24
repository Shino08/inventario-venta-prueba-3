import { useState, useEffect } from 'react';
import {Sidebar} from '../layout/Sidebar';
import {TabNavigationSales} from '../components/Sales/TabNavigationSales';
import {SalesRegistration} from '../components/Sales/SalesRegistration';
import {SalesHistory} from '../components/Sales/SalesHistory';
import {SalesReports} from '../components/Sales/SalesReports';
import {SalesAnalysis} from '../components/Sales/SalesAnalysis';

export const SalesPage = () => {
  const [activeTab, setActiveTab] = useState('registro');
  const [sales, setSales] = useState([]);

  useEffect(() => {
    // Cargar datos iniciales
    const storedSales = JSON.parse(localStorage.getItem('sales') || '[]');
    if (storedSales.length === 0) {
      const sampleSales = [
        {
          id: '#001',
          fecha: new Date(Date.now() - 86400000).toISOString(),
          cliente: { nombre: 'Juan Pérez', telefono: '', email: '', tipo: 'regular' },
          productos: [{ sabor: 'Helado de Chocolate', tamano: 'Grande', cantidad: 2, precioUnitario: 7.50, precioTotal: 15.00 }],
          subtotal: 15.00,
          descuento: 0,
          impuestos: 1.50,
          total: 16.50,
          metodoPago: 'efectivo'
        },
        {
          id: '#002',
          fecha: new Date(Date.now() - 43200000).toISOString(),
          cliente: { nombre: 'María García', telefono: '', email: '', tipo: 'frecuente' },
          productos: [{ sabor: 'Helado de Vainilla', tamano: 'Mediano', cantidad: 1, precioUnitario: 6.00, precioTotal: 6.00 }],
          subtotal: 6.00,
          descuento: 0.30,
          impuestos: 0.57,
          total: 6.27,
          metodoPago: 'tarjeta-debito'
        }
      ];
      localStorage.setItem('sales', JSON.stringify(sampleSales));
      setSales(sampleSales);
    } else {
      setSales(storedSales);
    }
  }, []);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'registro':
        return <SalesRegistration onSaleComplete={handleSaleComplete} />;
      case 'historial':
        return <SalesHistory sales={sales} />;
      case 'reportes':
        return <SalesReports sales={sales} />;
      case 'analisis':
        return <SalesAnalysis sales={sales} />;
      default:
        return <SalesRegistration onSaleComplete={handleSaleComplete} />;
    }
  };

  const handleSaleComplete = (saleData) => {
    const updatedSales = [saleData, ...sales];
    setSales(updatedSales);
    localStorage.setItem('sales', JSON.stringify(updatedSales));
  };

  return (
    <div className="flex min-h-screen bg-gray-900 text-white">
      <Sidebar />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8">Ventas</h1>
        <TabNavigationSales activeTab={activeTab} onTabChange={setActiveTab} />
        {renderTabContent()}
      </div>
    </div>
  );
};

