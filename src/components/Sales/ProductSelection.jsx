import { useState } from 'react';

export const ProductSelection = ({ cart, setCart, onNext }) => {
  const [sabor, setSabor] = useState('');
  const [tamano, setTamano] = useState('');
  const [cantidad, setCantidad] = useState(1);

  const productos = [
    { value: 'vainilla', label: 'Helado de Vainilla', price: 5.00 },
    { value: 'chocolate', label: 'Helado de Chocolate', price: 5.50 },
    { value: 'fresa', label: 'Helado de Fresa', price: 5.25 },
    { value: 'limon', label: 'Helado de Limón', price: 5.00 },
    { value: 'menta', label: 'Helado de Menta', price: 5.75 }
  ];

  const tamanos = [
    { value: 'pequeno', label: 'Pequeño', extra: 0 },
    { value: 'mediano', label: 'Mediano', extra: 1.00 },
    { value: 'grande', label: 'Grande', extra: 2.00 }
  ];

  const addToCart = () => {
    if (!sabor || !tamano || !cantidad) {
      alert('Por favor completa todos los campos');
      return;
    }

    const producto = productos.find(p => p.value === sabor);
    const tamanoData = tamanos.find(t => t.value === tamano);
    const unitPrice = producto.price + tamanoData.extra;
    const totalPrice = unitPrice * cantidad;

    const item = {
      id: Date.now(),
      sabor: producto.label,
      tamano: tamanoData.label,
      cantidad: cantidad,
      precioUnitario: unitPrice,
      precioTotal: totalPrice
    };

    setCart([...cart, item]);
    
    // Reset form
    setSabor('');
    setTamano('');
    setCantidad(1);
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.precioTotal, 0);

  return (
    <div className="bg-gray-800 p-6 rounded-lg max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Paso 1: Selección de Productos</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Sabor del Helado</label>
          <select
            value={sabor}
            onChange={(e) => setSabor(e.target.value)}
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
          >
            <option value="">Seleccionar sabor</option>
            {productos.map(producto => (
              <option key={producto.value} value={producto.value}>
                {producto.label} - ${producto.price.toFixed(2)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Tamaño</label>
          <select
            value={tamano}
            onChange={(e) => setTamano(e.target.value)}
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
          >
            <option value="">Seleccionar tamaño</option>
            {tamanos.map(tamano => (
              <option key={tamano.value} value={tamano.value}>
                {tamano.label} {tamano.extra > 0 && `(+$${tamano.extra.toFixed(2)})`}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Cantidad</label>
          <input
            type="number"
            value={cantidad}
            onChange={(e) => setCantidad(parseInt(e.target.value) || 1)}
            min="1"
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <button
          onClick={addToCart}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors"
        >
          Agregar al Carrito
        </button>

        {cart.length > 0 && (
          <div className="mt-6 bg-gray-700 p-4 rounded-lg">
            <h3 className="font-bold mb-3">Productos en el carrito:</h3>
            <div className="space-y-2">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between items-center p-2 bg-gray-600 rounded">
                  <div>
                    <span className="font-medium">{item.sabor} - {item.tamano}</span>
                    <span className="text-sm text-gray-300"> x{item.cantidad}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span>${item.precioTotal.toFixed(2)}</span>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-400 hover:text-red-300 text-sm"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-gray-600">
              <div className="flex justify-between font-bold">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-end mt-8">
        <button
          onClick={onNext}
          disabled={cart.length === 0}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
};