import { useState } from 'react';
import { useInventario } from '../../hooks/useInventario';
import { SearchBar } from '../ui/SearchBar';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { SaborCard } from '../Inventory/Cards/SaborCard';
import { SuministroCard } from '../Inventory/Cards/SuministroCard';
import { IngredientesTable } from '../Inventory/Tables/IngredientesTable';
import { AlertasPanel } from '../Inventory/Alerts/AlertasPanel';
import { SaborForm } from '../Inventory/Forms/SaborForm';
import { IngredienteForm } from '../Inventory/Forms/IngredienteForm';
import { SuministroForm } from '../Inventory/Forms/SuministroForm';
import { HeaderInventory } from '../Inventory/HeaderInventory';

export const InventarioMain = ({ activeTab }) => {
  const {
    sabores,
    ingredientes,
    suministros,
    agregarSabor,
    actualizarSabor,
    eliminarSabor,
    agregarIngrediente,
    actualizarIngrediente,
    eliminarIngrediente,
    agregarSuministro,
    actualizarSuministro,
    eliminarSuministro
  } = useInventario();

  const [searchTerms, setSearchTerms] = useState({
    sabores: '',
    ingredientes: '',
    suministros: ''
  });

  const [modals, setModals] = useState({
    sabor: { isOpen: false, editingItem: null },
    ingrediente: { isOpen: false, editingItem: null },
    suministro: { isOpen: false, editingItem: null }
  });

  // Funciones de filtrado
  const filteredSabores = sabores.filter(sabor =>
    sabor.nombre.toLowerCase().includes(searchTerms.sabores.toLowerCase()) ||
    sabor.descripcion.toLowerCase().includes(searchTerms.sabores.toLowerCase())
  );

  const filteredIngredientes = ingredientes.filter(ingrediente =>
    ingrediente.nombre.toLowerCase().includes(searchTerms.ingredientes.toLowerCase()) ||
    ingrediente.categoria.toLowerCase().includes(searchTerms.ingredientes.toLowerCase())
  );

  const filteredSuministros = suministros.filter(suministro =>
    suministro.nombre.toLowerCase().includes(searchTerms.suministros.toLowerCase()) ||
    suministro.tipo.toLowerCase().includes(searchTerms.suministros.toLowerCase())
  );

  // Funciones de modal
  const openModal = (type, editingItem = null) => {
    setModals(prev => ({
      ...prev,
      [type]: { isOpen: true, editingItem }
    }));
  };

  const closeModal = (type) => {
    setModals(prev => ({
      ...prev,
      [type]: { isOpen: false, editingItem: null }
    }));
  };

  // Funciones de manejo de formularios
  const handleSaborSubmit = (datos) => {
    if (modals.sabor.editingItem) {
      actualizarSabor(modals.sabor.editingItem.id, datos);
    } else {
      agregarSabor(datos);
    }
    closeModal('sabor');
  };

  const handleIngredienteSubmit = (datos) => {
    if (modals.ingrediente.editingItem) {
      actualizarIngrediente(modals.ingrediente.editingItem.id, datos);
    } else {
      agregarIngrediente(datos);
    }
    closeModal('ingrediente');
  };

  const handleSuministroSubmit = (datos) => {
    if (modals.suministro.editingItem) {
      actualizarSuministro(modals.suministro.editingItem.id, datos);
    } else {
      agregarSuministro(datos);
    }
    closeModal('suministro');
  };

  // Funciones de edición
  const handleEditSabor = (id) => {
    const sabor = sabores.find(s => s.id === id);
    openModal('sabor', sabor);
  };

  const handleEditIngrediente = (id) => {
    const ingrediente = ingredientes.find(i => i.id === id);
    openModal('ingrediente', ingrediente);
  };

  const handleEditSuministro = (id) => {
    const suministro = suministros.find(s => s.id === id);
    openModal('suministro', suministro);
  };

  // Funciones de eliminación
  const handleDeleteSabor = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este sabor?')) {
      eliminarSabor(id);
    }
  };

  const handleDeleteIngrediente = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este ingrediente?')) {
      eliminarIngrediente(id);
    }
  };

  const handleDeleteSuministro = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este suministro?')) {
      eliminarSuministro(id);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'sabores':
        return (
          <div>
            <SearchBar
              placeholder="Buscar sabores..."
              value={searchTerms.sabores}
              onChange={(value) => setSearchTerms(prev => ({ ...prev, sabores: value }))}
            />
            
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
              <h2 className="text-xl font-bold">Sabores Disponibles</h2>
              <Button onClick={() => openModal('sabor')} className="w-full sm:w-auto">
                Agregar Nuevo Sabor
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
              {filteredSabores.map(sabor => (
                <SaborCard
                  key={sabor.id}
                  sabor={sabor}
                  onEdit={handleEditSabor}
                  onDelete={handleDeleteSabor}
                />
              ))}
            </div>
          </div>
        );

      case 'ingredientes':
        return (
          <div>
            <HeaderInventory title={'Inventario'}/>
            <SearchBar
              placeholder="Buscar ingredientes..."
              value={searchTerms.ingredientes}
              onChange={(value) => setSearchTerms(prev => ({ ...prev, ingredientes: value }))}
            />
            
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
              <h2 className="text-xl font-bold">Ingredientes en Stock</h2>
              <Button variant="success" onClick={() => openModal('ingrediente')} className="w-full sm:w-auto">
                Agregar Ingrediente
              </Button>
            </div>

            <IngredientesTable
              ingredientes={filteredIngredientes}
              onEdit={handleEditIngrediente}
              onDelete={handleDeleteIngrediente}
            />
          </div>
        );

      case 'suministros':
        return (
          <div>
            <SearchBar
              placeholder="Buscar suministros..."
              value={searchTerms.suministros}
              onChange={(value) => setSearchTerms(prev => ({ ...prev, suministros: value }))}
            />
            
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
              <h2 className="text-xl font-bold">Suministros y Equipos</h2>
              <Button variant="purple" onClick={() => openModal('suministro')} className="w-full sm:w-auto">
                Agregar Suministro
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSuministros.map(suministro => (
                <SuministroCard
                  key={suministro.id}
                  suministro={suministro}
                  onEdit={handleEditSuministro}
                  onDelete={handleDeleteSuministro}
                />
              ))}
            </div>
          </div>
        );

      case 'alertas':
        return (
          <AlertasPanel
            sabores={sabores}
            ingredientes={ingredientes}
            suministros={suministros}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="p-8">
      {renderContent()}

      {/* Modales */}
      <Modal
        isOpen={modals.sabor.isOpen}
        onClose={() => closeModal('sabor')}
        title={modals.sabor.editingItem ? 'Editar Sabor' : 'Agregar Nuevo Sabor'}
      >
        <SaborForm
          onSubmit={handleSaborSubmit}
          onCancel={() => closeModal('sabor')}
          initialData={modals.sabor.editingItem}
        />
      </Modal>

      <Modal
        isOpen={modals.ingrediente.isOpen}
        onClose={() => closeModal('ingrediente')}
        title={modals.ingrediente.editingItem ? 'Editar Ingrediente' : 'Agregar Ingrediente'}
      >
        <IngredienteForm
          onSubmit={handleIngredienteSubmit}
          onCancel={() => closeModal('ingrediente')}
          initialData={modals.ingrediente.editingItem}
        />
      </Modal>

      <Modal
        isOpen={modals.suministro.isOpen}
        onClose={() => closeModal('suministro')}
        title={modals.suministro.editingItem ? 'Editar Suministro' : 'Agregar Suministro'}
      >
        <SuministroForm
          onSubmit={handleSuministroSubmit}
          onCancel={() => closeModal('suministro')}
          initialData={modals.suministro.editingItem}
        />
      </Modal>
    </div>
  );
};