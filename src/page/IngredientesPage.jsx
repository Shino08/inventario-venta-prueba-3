import { useState } from "react";
import { useInventario } from "../hooks/useInventario";
import { IngredienteForm } from "../components/Inventory/Forms/IngredienteForm";
import { IngredientesTable } from "../components/Inventory/Tables/IngredientesTable";
import { Modal } from "../components/ui/Modal";
import { Button } from "../components/ui/Button";
import { SearchBar } from "../components/ui/SearchBar";

export const IngredientesPage = () => {
  const {
    ingredientes,
    agregarIngrediente,
    editarIngrediente,
    eliminarIngrediente,
  } = useInventario();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIngrediente, setEditingIngrediente] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("");

  // Filtrar ingredientes basado en búsqueda y filtros
  const ingredientesFiltrados = ingredientes.filter((ingrediente) => {
    const matchesSearch = ingrediente.nombre
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategoria =
      !filtroCategoria || ingrediente.categoria === filtroCategoria;
    const matchesEstado = !filtroEstado || ingrediente.estado === filtroEstado;

    return matchesSearch && matchesCategoria && matchesEstado;
  });

  // Estadísticas del inventario
  const stats = {
    total: ingredientes.length,
    enStock: ingredientes.filter((i) => i.estado === "En Stock").length,
    bajoStock: ingredientes.filter((i) => i.estado === "Bajo Stock").length,
    agotado: ingredientes.filter((i) => i.estado === "Agotado").length,
  };

  const categorias = [
    "Lácteos",
    "Frutas",
    "Endulzantes",
    "Saborizantes",
    "Conservantes",
    "Otros",
  ];
  const estados = ["En Stock", "Bajo Stock", "Agotado"];

  const handleAgregarIngrediente = () => {
    setEditingIngrediente(null);
    setIsModalOpen(true);
  };

  const handleEditarIngrediente = (id) => {
    const ingrediente = ingredientes.find((i) => i.id === id);
    setEditingIngrediente(ingrediente);
    setIsModalOpen(true);
  };

  const handleEliminarIngrediente = (id) => {
    if (
      window.confirm("¿Estás seguro de que deseas eliminar este ingrediente?")
    ) {
      eliminarIngrediente(id);
    }
  };

  const handleSubmitForm = (formData) => {
    if (editingIngrediente) {
      editarIngrediente(editingIngrediente.id, formData);
    } else {
      agregarIngrediente({
        ...formData,
        id: Date.now(), // Generar ID temporal
        estado: determinarEstado(formData.cantidad, formData.minimo),
      });
    }
    setIsModalOpen(false);
    setEditingIngrediente(null);
  };

  const determinarEstado = (cantidad, minimo) => {
    if (cantidad === 0) return "Agotado";
    if (cantidad <= minimo) return "Bajo Stock";
    return "En Stock";
  };

  const handleCancelForm = () => {
    setIsModalOpen(false);
    setEditingIngrediente(null);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}

      {/* Filtros y búsqueda */}
      <div className="bg-dark-card p-4 sm:p-6 rounded-lg mb-6 ">
        <div className="flex justify-between h-12 mb-8 max-w-full">
        <SearchBar
          placeholder="Buscar ingredientes..."
          value={searchTerm}
          onChange={setSearchTerm}
        />
          <Button
            variant="success"
            onClick={handleAgregarIngrediente}
            className="w-full sm:w-auto"
          >
            + Agregar Ingrediente
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Filtrar por Categoría
            </label>
            <select
              value={filtroCategoria}
              onChange={(e) => setFiltroCategoria(e.target.value)}
              className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none transition-colors"
            >
              <option value="">Todas las categorías</option>
              {categorias.map((categoria) => (
                <option key={categoria} value={categoria}>
                  {categoria}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Filtrar por Estado
            </label>
            <select
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
              className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none transition-colors"
            >
              <option value="">Todos los estados</option>
              {estados.map((estado) => (
                <option key={estado} value={estado}>
                  {estado}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Tabla de ingredientes */}
      <IngredientesTable
        ingredientes={ingredientesFiltrados}
        onEdit={handleEditarIngrediente}
        onDelete={handleEliminarIngrediente}
      />

      {/* Modal para agregar/editar ingrediente */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCancelForm}
        title={
          editingIngrediente ? "Editar Ingrediente" : "Agregar Ingrediente"
        }
      >
        <IngredienteForm
          onSubmit={handleSubmitForm}
          onCancel={handleCancelForm}
          initialData={editingIngrediente}
        />
      </Modal>
    </div>
  );
};
