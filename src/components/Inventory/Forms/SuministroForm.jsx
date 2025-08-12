import { useState } from 'react';
import { Button } from '../../ui/Button';

export const SuministroForm = ({ onSubmit, onCancel, initialData = null }) => {
  const [formData, setFormData] = useState({
    nombre: initialData?.nombre || '',
    tipo: initialData?.tipo || '',
    cantidad: initialData?.cantidad || '',
    minimo: initialData?.minimo || '',
    descripcion: initialData?.descripcion || ''
  });

  const tipos = [
    { value: '', label: 'Seleccionar tipo' },
    { value: 'Envases', label: 'Envases' },
    { value: 'Utensilios', label: 'Utensilios' },
    { value: 'Equipos', label: 'Equipos' },
    { value: 'Limpieza', label: 'Limpieza' },
    { value: 'Decoración', label: 'Decoración' }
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
          <label className="block text-sm font-medium mb-2">Nombre del Suministro</label>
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
          <label className="block text-sm font-medium mb-2">Tipo</label>
          <select
            name="tipo"
            value={formData.tipo}
            onChange={handleChange}
            required
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none transition-colors"
          >
            {tipos.map(tipo => (
              <option key={tipo.value} value={tipo.value}>
                {tipo.label}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Cantidad</label>
          <input
            type="number"
            name="cantidad"
            value={formData.cantidad}
            onChange={handleChange}
            min="0"
            required
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none transition-colors"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Stock Mínimo</label>
          <input
            type="number"
            name="minimo"
            value={formData.minimo}
            onChange={handleChange}
            min="0"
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
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none transition-colors resize-none"
          />
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 mt-6">
        <Button type="submit" variant="purple" className="flex-1">
          {initialData ? 'Actualizar Suministro' : 'Agregar Suministro'}
        </Button>
        <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
};


