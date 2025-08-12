import { useState } from 'react';
import { useInventario } from '../hooks/useInventario';
import { SearchBar } from '../components/ui/SearchBar';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { SaborCard } from '../components/Inventory/Cards/SaborCard';
import { SaborForm } from '../components/Inventory/Forms/SaborForm';

export const SaboresPage = () => {
  const { sabores, agregarSabor, actualizarSabor, eliminarSabor } = useInventario();
  const [searchTerm, setSearchTerm] = useState('');
  const [modal, setModal] = useState({ isOpen: false, editingItem: null });

  const filteredSabores = sabores.filter(sabor =>
    sabor.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sabor.descripcion.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (datos) => {
    if (modal.editingItem) {
      actualizarSabor(modal.editingItem.id, datos);
    } else {
      agregarSabor(datos);
    }
    setModal({ isOpen: false, editingItem: null });
  };

  const handleEdit = (id) => {
    const sabor = sabores.find(s => s.id === id);
    setModal({ isOpen: true, editingItem: sabor });
  };

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este sabor?')) {
      eliminarSabor(id);
    }
  };

  return (
    <div className="p-8">
      <SearchBar
        placeholder="Buscar sabores..."
        value={searchTerm}
        onChange={setSearchTerm}
      />
      
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
        <h2 className="text-xl font-bold">Sabores Disponibles</h2>
        <Button onClick={() => setModal({ isOpen: true, editingItem: null })} className="w-full sm:w-auto">
          Agregar Nuevo Sabor
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
        {filteredSabores.map(sabor => (
          <SaborCard
            key={sabor.id}
            sabor={sabor}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      <Modal
        isOpen={modal.isOpen}
        onClose={() => setModal({ isOpen: false, editingItem: null })}
        title={modal.editingItem ? 'Editar Sabor' : 'Agregar Nuevo Sabor'}
      >
        <SaborForm
          onSubmit={handleSubmit}
          onCancel={() => setModal({ isOpen: false, editingItem: null })}
          initialData={modal.editingItem}
        />
      </Modal>
    </div>
  );
};

