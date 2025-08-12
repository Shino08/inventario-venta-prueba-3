import { useState } from 'react';

export const PaymentMethod = ({ orderData, cart, customerData, onPrev, onComplete }) => {
  const [metodoPago, setMetodoPago] = useState('efectivo');
  const [montoRecibido, setMontoRecibido] = useState('');
  const [tarjetaData, setTarjetaData] = useState({
    numero: '',
    expiry: '',
    cvv: ''
  });

  const calculateChange = () => {
    const recibido = parseFloat(montoRecibido) || 0;
    const total = orderData.total || 0;
    return recibido - total;
  };

  const processSale = () => {
    if (cart.length === 0) {
      alert('No hay productos en el carrito');
      return;
    }

    if (metodoPago === 'efectivo') {
      const cambio = calculateChange();
      if (cambio < 0) {
        alert('El monto recibido es insuficiente');
        return;
      }
    }

    const saleData = {
      id: generateSaleId(),
      fecha: new Date().toISOString(),
      cliente: {
        nombre: customerData.nombre || 'Cliente General',
        telefono: customerData.telefono,
        email: customerData.email,
        tipo: customerData.tipo
      },
      productos: [...cart],
      subtotal: orderData.subtotal,
      descuento: orderData.descuento,
      impuestos: orderData.impuestos,
      total: orderData.total,
      metodoPago: metodoPago
    };

    alert(`Venta procesada exitosamente!\nTotal: $${orderData.total.toFixed(2)}\nID: ${saleData.id}`);
    onComplete(saleData);
  };

  const generateSaleId = () => {
    return '#' + String(Date.now()).slice(-6);
  };

  const cambio = calculateChange();

  return (
    <div className="bg-gray-800 p-6 rounded-lg max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Paso 4: Método de Pago</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Método de Pago</label>
          <select
            value={metodoPago}
            onChange={(e) => setMetodoPago(e.target.value)}
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
          >
            <option value="efectivo">Efectivo</option>
            <option value="tarjeta-credito">Tarjeta de Crédito</option>
            <option value="tarjeta-debito">Tarjeta de Débito</option>
            <option value="transferencia">Transferencia</option>
          </select>
        </div>

        {metodoPago === 'efectivo' && (
          <div>
            <label className="block text-sm font-medium mb-2">Monto Recibido</label>
            <input
              type="number"
              value={montoRecibido}
              onChange={(e) => setMontoRecibido(e.target.value)}
              step="0.01"
              placeholder="0.00"
              className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
            {montoRecibido && (
              <div className={`mt-2 font-semibold ${cambio >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {cambio >= 0 ? `Cambio: $${cambio.toFixed(2)}` : `Falta: $${Math.abs(cambio).toFixed(2)}`}
              </div>
            )}
          </div>
        )}

        {(metodoPago.includes('tarjeta')) && (
          <div className="space-y-3">
            <input
              type="text"
              value={tarjetaData.numero}
              onChange={(e) => setTarjetaData({...tarjetaData, numero: e.target.value})}
              placeholder="Número de tarjeta"
              className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={tarjetaData.expiry}
                onChange={(e) => setTarjetaData({...tarjetaData, expiry: e.target.value})}
                placeholder="MM/AA"
                                className="bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
              <input
                type="text"
                value={tarjetaData.cvv}
                onChange={(e) => setTarjetaData({...tarjetaData, cvv: e.target.value})}
                placeholder="CVV"
                className="bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
        )}

        <div className="bg-gray-700 p-4 rounded-lg">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">
              ${orderData.total?.toFixed(2) || '0.00'}
            </div>
            <div className="text-sm text-gray-300">Total a Pagar</div>
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={onPrev}
          className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          Anterior
        </button>
        <button
          onClick={processSale}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          Procesar Venta
        </button>
      </div>
    </div>
  );
};