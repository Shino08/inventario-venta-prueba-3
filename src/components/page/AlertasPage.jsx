import { useState, useEffect, useMemo } from 'react';
import { AlertasPanel } from '../Inventory/Alerts/AlertasPanel';
import { Button } from '../ui/Button';
import { SearchBar } from '../ui/SearchBar';

export const AlertasPage = () => {
  // Estados para datos de inventario
  const [sabores, setSabores] = useState([
    {
      id: 1,
      nombre: 'Chocolate',
      cantidad: 0,
      categoria: 'Clásicos'
    },
    {
      id: 2,
      nombre: 'Vainilla',
      cantidad: 3,
      categoria: 'Clásicos'
    },
    {
      id: 3,
      nombre: 'Fresa',
      cantidad: 8,
      categoria: 'Frutas'
    },
    {
      id: 4,
      nombre: 'Pistacho',
      cantidad: 1,
      categoria: 'Premium'
    }
  ]);

  const [ingredientes, setIngredientes] = useState([
    {
      id: 1,
      nombre: 'Leche',
      cantidad: 0,
      minimo: 20,
      unidad: 'L'
    },
    {
      id: 2,
      nombre: 'Azúcar',
      cantidad: 5,
      minimo: 10,
      unidad: 'kg'
    },
    {
      id: 3,
      nombre: 'Huevos',
      cantidad: 15,
      minimo: 24,
      unidad: 'unidades'
    },
    {
      id: 4,
      nombre: 'Crema de Leche',
      cantidad: 2,
      minimo: 5,
      unidad: 'L'
    }
  ]);

  const [suministros, setSuministros] = useState([
    {
      id: 1,
      nombre: 'Vasos de Plástico',
      cantidad: 0,
      minimo: 50
    },
    {
      id: 2,
      nombre: 'Cucharitas de Madera',
      cantidad: 25,
      minimo: 100
    },
    {
      id: 3,
      nombre: 'Servilletas',
      cantidad: 200,
      minimo: 150
    }
  ]);

  // Estados para filtros y configuración [[1]](#__1)
  const [filtroCategoria, setFiltroCategoria] = useState('');
  const [filtroTipo, setFiltroTipo] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [mostrarResueltas, setMostrarResueltas] = useState(false);
  const [alertasResueltas, setAlertasResueltas] = useState(new Set());

  // Configuración de notificaciones
  const [configuracion, setConfiguracion] = useState({
    notificacionesEmail: true,
    notificacionesPush: true,
    alertasAutomaticas: true,
    umbralCritico: 0,
    umbralBajo: 5
  });

  // Generar alertas usando el componente existente y lógica adicional [[2]](#__2)
  const todasLasAlertas = useMemo(() => {
    const alertasList = [];

    // Alertas de sabores
    sabores.forEach(sabor => {
      const alertaId = `sabor-${sabor.id}`;
      if (alertasResueltas.has(alertaId)) return;

      if (sabor.cantidad === 0) {
        alertasList.push({
          id: alertaId,
          tipo: 'error',
          titulo: `Sabor Agotado: ${sabor.nombre}`,
          descripcion: 'Este sabor está completamente agotado y necesita reposición inmediata.',
          categoria: 'Sabores',
          prioridad: 'alta',
          timestamp: new Date(),
          acciones: ['Reabastecer', 'Notificar Proveedor', 'Marcar como Resuelto']
        });
      } else if (sabor.cantidad < configuracion.umbralBajo) {
        alertasList.push({
          id: alertaId,
          tipo: 'warning',
          titulo: `Stock Bajo: ${sabor.nombre}`,
          descripcion: `Quedan solo ${sabor.cantidad}L disponibles.`,
          categoria: 'Sabores',
          prioridad: 'media',
          timestamp: new Date(),
          acciones: ['Reabastecer', 'Marcar como Resuelto']
        });
      }
    });

    // Alertas de ingredientes
    ingredientes.forEach(ingrediente => {
      const alertaId = `ingrediente-${ingrediente.id}`;
      if (alertasResueltas.has(alertaId)) return;

      if (ingrediente.cantidad === 0) {
        alertasList.push({
          id: alertaId,
          tipo: 'error',
          titulo: `Ingrediente Agotado: ${ingrediente.nombre}`,
          descripcion: 'Este ingrediente está agotado y puede afectar la producción.',
          categoria: 'Ingredientes',
          prioridad: 'alta',
          timestamp: new Date(),
          acciones: ['Comprar Urgente', 'Contactar Proveedor', 'Marcar como Resuelto']
        });
      } else if (ingrediente.cantidad <= ingrediente.minimo) {
        alertasList.push({
          id: alertaId,
          tipo: 'warning',
          titulo: `Stock Bajo: ${ingrediente.nombre}`,
          descripcion: `Stock actual: ${ingrediente.cantidad}${ingrediente.unidad}. Mínimo: ${ingrediente.minimo}${ingrediente.unidad}`,
          categoria: 'Ingredientes',
          prioridad: 'media',
          timestamp: new Date(),
          acciones: ['Programar Compra', 'Marcar como Resuelto']
        });
      }
    });

    // Alertas de suministros
    suministros.forEach(suministro => {
      const alertaId = `suministro-${suministro.id}`;
      if (alertasResueltas.has(alertaId)) return;

      if (suministro.cantidad === 0) {
        alertasList.push({
          id: alertaId,
          tipo: 'error',
          titulo: `Suministro Agotado: ${suministro.nombre}`,
          descripcion: 'Este suministro está agotado.',
          categoria: 'Suministros',
          prioridad: 'alta',
          timestamp: new Date(),
          acciones: ['Comprar', 'Buscar Alternativa', 'Marcar como Resuelto']
        });
      } else if (suministro.cantidad <= suministro.minimo) {
        alertasList.push({
          id: alertaId,
          tipo: 'warning',
          titulo: `Stock Bajo: ${suministro.nombre}`,
          descripcion: `Stock actual: ${suministro.cantidad} unidades. Mínimo: ${suministro.minimo} unidades`,
          categoria: 'Suministros',
          prioridad: 'media',
          timestamp: new Date(),
          acciones: ['Reabastecer', 'Marcar como Resuelto']
        });
      }
    });

    return alertasList.sort((a, b) => {
      // Ordenar por prioridad y luego por timestamp
      const prioridadOrder = { 'alta': 3, 'media': 2, 'baja': 1 };
      if (prioridadOrder[a.prioridad] !== prioridadOrder[b.prioridad]) {
        return prioridadOrder[b.prioridad] - prioridadOrder[a.prioridad];
      }
      return new Date(b.timestamp) - new Date(a.timestamp);
    });
  }, [sabores, ingredientes, suministros, alertasResueltas, configuracion]);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Panel de Alertas Original (como componente adicional) */}
      <div className="">
        <AlertasPanel 
          sabores={sabores} 
          ingredientes={ingredientes} 
          suministros={suministros} 
        />
      </div>
    </div>
  );
};
