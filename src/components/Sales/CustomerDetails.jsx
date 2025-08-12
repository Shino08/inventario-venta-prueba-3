
export const CustomerDetails = ({ customerData, setCustomerData, onNext, onPrev }) => {
  const handleChange = (field, value) => {
    setCustomerData({ ...customerData, [field]: value });
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Paso 2: Detalles del Cliente</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Nombre del Cliente</label>
          <input
            type="text"
            value={customerData.nombre}
            onChange={(e) => handleChange('nombre', e.target.value)}
            placeholder="Nombre completo (opcional)"
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Teléfono</label>
          <input
            type="tel"
            value={customerData.telefono}
            onChange={(e) => handleChange('telefono', e.target.value)}
            placeholder="Número de teléfono (opcional)"
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Email</label>
          <input
            type="email"
            value={customerData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="Correo electrónico (opcional)"
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Tipo de Cliente</label>
          <select
            value={customerData.tipo}
            onChange={(e) => handleChange('tipo', e.target.value)}
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
          >
            <option value="regular">Cliente Regular</option>
            <option value="frecuente">Cliente Frecuente (5% descuento)</option>
            <option value="vip">Cliente VIP (10% descuento)</option>
          </select>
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
          Siguiente
        </button>
      </div>
    </div>
  );
};