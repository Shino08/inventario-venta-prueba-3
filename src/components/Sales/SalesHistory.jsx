import { useState } from 'react';

export const SalesHistory = ({ sales }) => {
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');
  const [filteredSales, setFilteredSales] = useState(sales);

  const filterSales = () => {
    if (!fechaInicio && !fechaFin) {
      setFilteredSales(sales);
      return;
    }

    const filtered = sales.filter(sale => {
      const saleDate = new Date(sale.fecha).toDateString();
      const startDate = fechaInicio ? new Date(fechaInicio).toDateString() : null;
      const endDate = fechaFin ? new Date(fechaFin).toDateString() : null;

      if (startDate && endDate) {
        return saleDate >= startDate && saleDate <= endDate;
      } else if (startDate) {
        return saleDate >= startDate;
      } else if (endDate) {
        return saleDate <= endDate;
      }
      return true;
    });

    setFilteredSales(filtered);
  };

  const viewSale = (saleId) => {
    const sale = sales.find(s => s.id === saleId);
    if (sale) {
      alert(`Detalles de la venta ${saleId}:

Cliente: ${sale.cliente.nombre}
Fecha: ${new Date(sale.fecha).toLocaleString()}
Productos: ${sale.productos.map(p => `${p.sabor} x${p.cantidad}`).join(', ')}
Total: $${sale.total.toFixed(2)}`);
    }
  };

  const reprintReceipt = (saleId) => {
    alert(`Reimprimiendo recibo para venta ${saleId}`);
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Historial de Ventas</h2>
        <div className="flex space-x-4">
          <input
            type="date"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
            className="bg-gray-700 text-white px-3 py-2 rounded-lg border border-gray-600"
          />
          <input
            type="date"
            value={fechaFin}
            onChange={(e) => setFechaFin(e.target.value)}
            className="bg-gray-700 text-white px-3 py-2 rounded-lg border border-gray-600"
          />
          <button
            onClick={filterSales}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Filtrar
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-600">
              <th className="pb-3">ID Venta</th>
              <th className="pb-3">Fecha</th>
              <th className="pb-3">Cliente</th>
              <th className="pb-3">Productos</th>
              <th className="pb-3">Total</th>
              <th className="pb-3">Método Pago</th>
              <th className="pb-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredSales.map(sale => (
              <tr key={sale.id} className="border-b border-gray-700">
                <td className="py-3">{sale.id}</td>
                <td className="py-3">{new Date(sale.fecha).toLocaleString()}</td>
                <td className="py-3">{sale.cliente.nombre}</td>
                <td className="py-3">
                  {sale.productos.map(p => `${p.sabor} x${p.cantidad}`).join(', ')}
                </td>
                <td className="py-3 text-green-400">${sale.total.toFixed(2)}</td>
                <td className="py-3 capitalize">{sale.metodoPago.replace('-', ' ')}</td>
                <td className="py-3">
                  <button
                    onClick={() => viewSale(sale.id)}
                    className="text-blue-400 hover:text-blue-300 mr-2"
                  >
                    Ver
                  </button>
                  <button
                    onClick={() => reprintReceipt(sale.id)}
                    className="text-yellow-400 hover:text-yellow-300"
                  >
                    Reimprimir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};