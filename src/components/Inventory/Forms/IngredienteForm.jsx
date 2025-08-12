import { useState } from 'react';
import { Button } from '../../ui/Button';

export const IngredienteForm = ({ onSubmit, onCancel, initialData = null }) => {
  const [formData, setFormData] = useState({
    nombre: initialData?.nombre || '',
    categoria: initialData?.categoria || '',
    cantidad: initialData?.cantidad || '',
    unidad: initialData?.unidad || '',
    minimo: initialData?.minimo || ''
  });

  const categorias = [
    { value: '', label: 'Seleccionar categoría' },
    { value: 'Lácteos', label: 'Lácteos' },
    { value: 'Frutas', label: 'Frutas' },
    { value: 'Endulzantes', label: 'Endulzantes' },
    { value: 'Saborizantes', label: 'Saborizantes' },
    { value: 'Conservantes', label: 'Conservantes' },
    { value: 'Otros', label: 'Otros' }
  ];

  const unidades = [
    { value: '', label: 'Seleccionar unidad' },
    { value: 'kg', label: 'Kilogramos' },
    { value: 'L', label: 'Litros' },
    { value: 'g', label: 'Gramos' },
    { value: 'ml', label: 'Mililitros' },
    { value: 'unidades', label: 'Unidades' }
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
          <label className="block text-sm font-medium mb-2">Nombre del Ingrediente</label>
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
          <label className="block text-sm font-medium mb-2">Categoría</label>
          <select
            name="categoria"
            value={formData.categoria}
            onChange={handleChange}
            required
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none transition-colors"
          >
            {categorias.map(categoria => (
              <option key={categoria.value} value={categoria.value}>
                {categoria.label}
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
            step="0.1"
            min="0"
            required
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none transition-colors"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Unidad</label>
          <select
            name="unidad"
            value={formData.unidad}
            onChange={handleChange}
            required
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none transition-colors"
          >
            {unidades.map(unidad => (
              <option key={unidad.value} value={unidad.value}>
                {unidad.label}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Stock Mínimo</label>
          <input
            type="number"
            name="minimo"
            value={formData.minimo}
            onChange={handleChange}
            step="0.1"
            min="0"
            required
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none transition-colors"
          />
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 mt-6">
        <Button type="submit" variant="success" className="flex-1">
          {initialData ? 'Actualizar Ingrediente' : 'Agregar Ingrediente'}
        </Button>
        <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
};


