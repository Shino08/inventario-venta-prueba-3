import { useState } from 'react';
import { Button } from '../../ui/Button';

export const SaborForm = ({ onSubmit, onCancel, initialData = null }) => {
  const [formData, setFormData] = useState({
    nombre: initialData?.nombre || '',
    descripcion: initialData?.descripcion || '',
    cantidad: initialData?.cantidad || '',
    color: initialData?.color || '',
    emoji: initialData?.emoji || '',
    imagen: initialData?.imagen || ''
  });

  const colorOptions = [
    { value: '', label: 'Seleccionar color' },
    { value: 'amber', label: 'Marrón (Chocolate/Café)' },
    { value: 'yellow', label: 'Amarillo (Vainilla/Limón)' },
    { value: 'pink', label: 'Rosa (Fresa/Frambuesa)' },
    { value: 'green', label: 'Verde (Menta/Pistacho)' },
    { value: 'orange', label: 'Naranja (Naranja/Durazno)' },
    { value: 'purple', label: 'Morado (Mora/Uva)' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Nombre del Sabor</label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none transition-colors"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Descripción</label>
          <textarea
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            rows="3"
            required
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none transition-colors resize-none"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Cantidad Inicial (Litros)</label>
          <input
            type="number"
            name="cantidad"
            value={formData.cantidad}
            onChange={handleChange}
            step="0.1"
            min="0"
            required
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none transition-colors"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Color del Sabor</label>
          <select
            name="color"
            value={formData.color}
            onChange={handleChange}
            required
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none transition-colors"
          >
            {colorOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">URL de Imagen (opcional)</label>
          <input
            type="file"
            name="imagen"
            value={formData.imagen}
            onChange={handleChange}
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none transition-colors"
          />
        </div>
 
      </div>
      
      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 mt-6">
        <Button type="submit" variant="primary" className="flex-1">
          {initialData ? 'Actualizar Sabor' : 'Agregar Sabor'}
        </Button>
        <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
};


