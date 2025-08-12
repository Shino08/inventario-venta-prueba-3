const getEstadoClass = (estado) => {
  switch(estado) {
    case "En Stock": return "bg-green-600";
    case "Bajo Stock": return "bg-yellow-600";
    case "Agotado": return "bg-red-600";
    default: return "bg-gray-600";
  }
};

const getColorClass = (color) => {
  const colorMap = {
    amber: "from-amber-600 to-amber-800",
    yellow: "from-yellow-200 to-yellow-400",
    pink: "from-pink-400 to-pink-600",
    green: "from-green-400 to-green-600",
    orange: "from-orange-300 to-orange-500",
    purple: "from-purple-500 to-purple-700"
  };
  return colorMap[color] || "from-gray-400 to-gray-600";
};

const getTextColorClass = (color) => {
  return (color === "yellow" || color === "orange") ? "text-gray-800" : "text-white";
};

const getTipoEmoji = (tipo) => {
  const emojiMap = {
    'Envases': '📦',
    'Utensilios': '🥄',
    'Equipos': '⚙️',
    'Limpieza': '🧽',
    'Decoración': '🎨'
  };
  return emojiMap[tipo] || '📋';
};

const calcularEstado = (cantidad, minimo = 0, tipo = 'sabor') => {
  if (cantidad === 0) return 'Agotado';
  
  if (tipo === 'sabor') {
    return cantidad > 5 ? 'En Stock' : 'Bajo Stock';
  }
  
  return cantidad > minimo ? 'En Stock' : 'Bajo Stock';
};

const exportarInventario = (sabores, ingredientes, suministros) => {
  const data = {
    sabores,
    ingredientes,
    suministros,
    fecha: new Date().toISOString(),
    version: '1.0'
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `inventario_${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

const generarReporteStock = (sabores, ingredientes, suministros) => {
  return {
    fecha: new Date().toLocaleDateString('es-ES'),
    resumen: {
      totalSabores: sabores.length,
      saboresEnStock: sabores.filter(s => s.estado === 'En Stock').length,
      saboresBajoStock: sabores.filter(s => s.estado === 'Bajo Stock').length,
      saboresAgotados: sabores.filter(s => s.estado === 'Agotado').length,
      
      totalIngredientes: ingredientes.length,
      ingredientesEnStock: ingredientes.filter(i => i.estado === 'En Stock').length,
      ingredientesBajoStock: ingredientes.filter(i => i.estado === 'Bajo Stock').length,
      ingredientesAgotados: ingredientes.filter(i => i.estado === 'Agotado').length,
      
      totalSuministros: suministros.length,
      suministrosEnStock: suministros.filter(s => s.estado === 'En Stock').length,
      suministrosBajoStock: suministros.filter(s => s.estado === 'Bajo Stock').length,
      suministrosAgotados: suministros.filter(s => s.estado === 'Agotado').length
    },
    detalles: {
      sabores,
      ingredientes,
      suministros
    }
  };
};

export {
  getEstadoClass,
  getColorClass,
  getTextColorClass,
  getTipoEmoji,
  calcularEstado,
  exportarInventario,
  generarReporteStock
};
