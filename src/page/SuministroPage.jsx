import { useState, useEffect } from "react";
import { SuministroCard } from "../components/Inventory/Cards/SuministroCard";
import { SuministroForm } from "../components/Inventory/Forms/SuministroForm";
import { Modal } from "../components/ui/Modal";
import { Button } from "../components/ui/Button";
import { SearchBar } from "../components/ui/SearchBar";

export const SuministrosPage = () => {
  // Estado para gestión de suministros
  const [suministros, setSuministros] = useState([
    {
      id: 1,
      nombre: "Vasos de Plástico",
      tipo: "Envases",
      cantidad: 150,
      minimo: 50,
      descripcion: "Vasos desechables para helados de 250ml",
      estado: "En Stock",
    },
    {
      id: 2,
      nombre: "Cucharitas de Madera",
      tipo: "Utensilios",
      cantidad: 25,
      minimo: 100,
      descripcion: "Cucharitas biodegradables para helados",
      estado: "Bajo Stock",
    },
    {
      id: 3,
      nombre: "Máquina de Helados",
      tipo: "Equipos",
      cantidad: 0,
      minimo: 1,
      descripcion: "Máquina industrial para producción de helados",
      estado: "Agotado",
    },
  ]);

  // Estados para UI y filtros
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSuministro, setEditingSuministro] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("");

  // Determinar estado basado en cantidad y mínimo
  const determinarEstado = (cantidad, minimo) => {
    if (cantidad === 0) return "Agotado";
    if (cantidad <= minimo) return "Bajo Stock";
    return "En Stock";
  };

  // Filtrar suministros según criterios de búsqueda [[1]](#__1)
  const suministrosFiltrados = suministros.filter((suministro) => {
    const matchesSearch =
      suministro.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      suministro.descripcion.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTipo = !filtroTipo || suministro.tipo === filtroTipo;
    const matchesEstado = !filtroEstado || suministro.estado === filtroEstado;

    return matchesSearch && matchesTipo && matchesEstado;
  });

  // Calcular estadísticas del inventario [[2]](#__2)
  const stats = {
    total: suministros.length,
    enStock: suministros.filter((s) => s.estado === "En Stock").length,
    bajoStock: suministros.filter((s) => s.estado === "Bajo Stock").length,
    agotado: suministros.filter((s) => s.estado === "Agotado").length,
  };

  const tipos = ["Envases", "Utensilios", "Equipos", "Limpieza", "Decoración"];
  const estados = ["En Stock", "Bajo Stock", "Agotado"];

  // Handlers para CRUD operations
  const handleAgregarSuministro = () => {
    setEditingSuministro(null);
    setIsModalOpen(true);
  };

  const handleEditarSuministro = (id) => {
    const suministro = suministros.find((s) => s.id === id);
    setEditingSuministro(suministro);
    setIsModalOpen(true);
  };

  const handleEliminarSuministro = (id) => {
    if (
      window.confirm("¿Estás seguro de que deseas eliminar este suministro?")
    ) {
      setSuministros((prev) => prev.filter((s) => s.id !== id));
    }
  };

  const handleSubmitForm = (formData) => {
    const nuevoEstado = determinarEstado(
      parseInt(formData.cantidad),
      parseInt(formData.minimo)
    );

    if (editingSuministro) {
      // Actualizar suministro existente
      setSuministros((prev) =>
        prev.map((s) =>
          s.id === editingSuministro.id
            ? { ...s, ...formData, estado: nuevoEstado }
            : s
        )
      );
    } else {
      // Agregar nuevo suministro
      const nuevoSuministro = {
        id: Date.now(),
        ...formData,
        cantidad: parseInt(formData.cantidad),
        minimo: parseInt(formData.minimo),
        estado: nuevoEstado,
      };
      setSuministros((prev) => [...prev, nuevoSuministro]);
    }

    setIsModalOpen(false);
    setEditingSuministro(null);
  };

  const handleCancelForm = () => {
    setIsModalOpen(false);
    setEditingSuministro(null);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Panel de Filtros y Búsqueda */}
      <div className="bg-dark-card p-4 sm:p-6 rounded-lg mb-6">
        <div className="flex justify-between h-12">
          <SearchBar
            placeholder="Buscar suministros..."
            value={searchTerm}
            onChange={setSearchTerm}
          />
          <Button
            variant="purple"
            onClick={handleAgregarSuministro}
            className="w-full sm:w-auto"
          >
            + Agregar Suministro
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Filtrar por Tipo
            </label>
            <select
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value)}
              className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-purple-500 focus:outline-none transition-colors"
            >
              <option value="">Todos los tipos</option>
              {tipos.map((tipo) => (
                <option key={tipo} value={tipo}>
                  {tipo}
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
              className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-purple-500 focus:outline-none transition-colors"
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

      {/* Grid de Suministros */}
      {suministrosFiltrados.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {suministrosFiltrados.map((suministro) => (
            <SuministroCard
              key={suministro.id}
              suministro={suministro}
              onEdit={handleEditarSuministro}
              onDelete={handleEliminarSuministro}
            />
          ))}
        </div>
      ) : (
        <div className="bg-dark-card p-8 rounded-lg text-center">
          <div className="text-4xl mb-4">📦</div>
          <h3 className="text-xl font-bold mb-2">
            No se encontraron suministros
          </h3>
          <p className="text-gray-400 mb-4">
            {searchTerm || filtroTipo || filtroEstado
              ? "Intenta ajustar los filtros de búsqueda"
              : "Comienza agregando tu primer suministro"}
          </p>
          {!searchTerm && !filtroTipo && !filtroEstado && (
            <Button variant="purple" onClick={handleAgregarSuministro}>
              Agregar Primer Suministro
            </Button>
          )}
        </div>
      )}

      {/* Modal para Agregar/Editar Suministro */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCancelForm}
        title={
          editingSuministro ? "Editar Suministro" : "Agregar Nuevo Suministro"
        }
      >
        <SuministroForm
          onSubmit={handleSubmitForm}
          onCancel={handleCancelForm}
          initialData={editingSuministro}
        />
      </Modal>
    </div>
  );
};
