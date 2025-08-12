import { useEffect } from 'react';

export const OrderSummary = ({ cart, customerData, orderData, setOrderData, onNext, onPrev }) => {
  useEffect(() => {
    calculateTotals();
  }, [cart, customerData]);

  const calculateTotals = () => {
    let descuentoPorcentaje = 0;
    switch(customerData.tipo) {
      case 'frecuente': descuentoPorcentaje = 0.05; break;
      case 'vip': descuentoPorcentaje = 0.10; break;
    }

    const subtotal = cart.reduce((sum, item) => sum + item.precioTotal, 0);
    const descuento = subtotal * descuentoPorcentaje;
    const impuestos = (subtotal - descuento) * 0.10;
    const total = subtotal - descuento + impuestos;

    setOrderData({
      subtotal,
      descuento,
      impuestos,
      total
    });
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Paso 3: Resumen del Pedido</h2>
      
      <div className="space-y-4 mb-6">
        {cart.map(item => (
          <div key={item.id} className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
            <div>
              <p className="font-medium">{item.sabor} - {item.tamano}</p>
              <p className="text-sm text-gray-300">
                Cantidad: {item.cantidad} × ${item.precioUnitario.toFixed(2)}
              </p>
            </div>
            <p className="font-semibold">${item.precioTotal.toFixed(2)}</p>
          </div>
        ))}
      </div>

      <div className="bg-gray-700 p-4 rounded-lg">
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>${orderData.subtotal?.toFixed(2) || '0.00'}</span>
          </div>
          <div className="flex justify-between">
            <span>Descuento:</span>
            <span className="text-green-400">-${orderData.descuento?.toFixed(2) || '0.00'}</span>
          </div>
          <div className="flex justify-between">
            <span>Impuestos (10%):</span>
            <span>${orderData.impuestos?.toFixed(2) || '0.00'}</span>
          </div>
          <div className="border-t border-gray-600 pt-2 mt-2">
            <div className="flex justify-between text-lg font-bold">
              <span>Total:</span>
              <span className="text-green-400">${orderData.total?.toFixed(2) || '0.00'}</span>
            </div>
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
          onClick={onNext}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          Proceder al Pago
        </button>
      </div>
    </div>
  );
};