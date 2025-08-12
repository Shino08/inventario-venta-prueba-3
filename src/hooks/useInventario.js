import { useState, useEffect } from 'react';

export const useInventario = () => {
  const [sabores, setSabores] = useState([
    {
      id: 1,
      nombre: "Chocolate Clásico",
      descripcion: "El sabor clásico que nunca falla.",
      cantidad: 15.2,
      color: "amber",
      emoji: "🍫",
      imagen: "https://d41chssnpqdne.cloudfront.net/user_upload_by_module/chat_bot/files/155025492/HwpnFBPHAJ6p7w5w.png",
      estado: "En Stock"
    },
    {
      id: 2,
      nombre: "Vainilla Francesa",
      descripcion: "Vainilla cremosa con un toque francés.",
      cantidad: 3.8,
      color: "yellow",
      emoji: "🍦",
      imagen: "",
      estado: "Bajo Stock"
    },
    {
      id: 3,
      nombre: "Fresa Silvestre",
      descripcion: "Fresa fresca con un toque silvestre.",
      cantidad: 12.5,
      color: "pink",
      emoji: "🍓",
      imagen: "",
      estado: "En Stock"
    },
    {
      id: 4,
      nombre: "Limón Italiano",
      descripcion: "Limón refrescante con un toque italiano.",
      cantidad: 0.0,
      color: "green",
      emoji: "🍋",
      imagen: "",
      estado: "Agotado"
    }
  ]);

  const [ingredientes, setIngredientes] = useState([
    {
      id: 1,
      nombre: "Leche Entera",
      categoria: "Lácteos",
      cantidad: 50.5,
      unidad: "L",
      minimo: 10,
      estado: "En Stock"
    },
    {
      id: 2,
      nombre: "Azúcar",
      categoria: "Endulzantes",
      cantidad: 2.3,
      unidad: "kg",
      minimo: 5,
      estado: "Bajo Stock"
    },
    {
      id: 3,
      nombre: "Fresas Frescas",
      categoria: "Frutas",
      cantidad: 0,
      unidad: "kg",
      minimo: 2,
      estado: "Agotado"
    }
  ]);

  const [suministros, setSuministros] = useState([
    {
      id: 1,
      nombre: "Vasos Plásticos 200ml",
      tipo: "Envases",
      cantidad: 150,
      minimo: 50,
      descripcion: "Vasos desechables para helado",
      estado: "En Stock"
    },
    {
      id: 2,
      nombre: "Cucharas Plásticas",
      tipo: "Utensilios",
      cantidad: 25,
      minimo: 100,
      descripcion: "Cucharas desechables",
      estado: "Bajo Stock"
    },
    {
      id: 3,
      nombre: "Servilletas",
      tipo: "Limpieza",
      cantidad: 0,
      minimo: 20,
      descripcion: "Servilletas de papel",
      estado: "Agotado"
    }
  ]);

const updateEstados = () => {
    setSabores(prev => prev.map(sabor => ({
      ...sabor,
      estado: sabor.cantidad > 5 ? 'En Stock' : sabor.cantidad > 0 ? 'Bajo Stock' : 'Agotado'
    })));

    setIngredientes(prev => prev.map(ingrediente => ({
      ...ingrediente,
      estado: ingrediente.cantidad > ingrediente.minimo ? 'En Stock' : 
              ingrediente.cantidad > 0 ? 'Bajo Stock' : 'Agotado'
    })));

    setSuministros(prev => prev.map(suministro => ({
      ...suministro,
      estado: suministro.cantidad > suministro.minimo ? 'En Stock' : 
              suministro.cantidad > 0 ? 'Bajo Stock' : 'Agotado'
    })));
  };

  // Funciones CRUD para sabores
  const agregarSabor = (datos) => {
    const nuevoSabor = {
      id: Math.max(...sabores.map(s => s.id)) + 1,
      ...datos,
      cantidad: parseFloat(datos.cantidad),
      estado: parseFloat(datos.cantidad) > 5 ? 'En Stock' : 
              parseFloat(datos.cantidad) > 0 ? 'Bajo Stock' : 'Agotado'
    };
    setSabores(prev => [...prev, nuevoSabor]);
  };

  const actualizarSabor = (id, datos) => {
    setSabores(prev => prev.map(sabor => 
      sabor.id === id ? {
        ...sabor,
        ...datos,
        cantidad: parseFloat(datos.cantidad),
        estado: parseFloat(datos.cantidad) > 5 ? 'En Stock' : 
                parseFloat(datos.cantidad) > 0 ? 'Bajo Stock' : 'Agotado'
      } : sabor
    ));
  };

  const eliminarSabor = (id) => {
    setSabores(prev => prev.filter(sabor => sabor.id !== id));
  };

  // Funciones CRUD para ingredientes
  const agregarIngrediente = (datos) => {
    const nuevoIngrediente = {
      id: Math.max(...ingredientes.map(i => i.id)) + 1,
      ...datos,
      cantidad: parseFloat(datos.cantidad),
      minimo: parseFloat(datos.minimo),
      estado: parseFloat(datos.cantidad) > parseFloat(datos.minimo) ? 'En Stock' : 
              parseFloat(datos.cantidad) > 0 ? 'Bajo Stock' : 'Agotado'
    };
    setIngredientes(prev => [...prev, nuevoIngrediente]);
  };

  const actualizarIngrediente = (id, datos) => {
    setIngredientes(prev => prev.map(ingrediente => 
      ingrediente.id === id ? {
        ...ingrediente,
        ...datos,
        cantidad: parseFloat(datos.cantidad),
        minimo: parseFloat(datos.minimo),
        estado: parseFloat(datos.cantidad) > parseFloat(datos.minimo) ? 'En Stock' : 
                parseFloat(datos.cantidad) > 0 ? 'Bajo Stock' : 'Agotado'
      } : ingrediente
    ));
  };

  const eliminarIngrediente = (id) => {
    setIngredientes(prev => prev.filter(ingrediente => ingrediente.id !== id));
  };

  // Funciones CRUD para suministros
  const agregarSuministro = (datos) => {
    const nuevoSuministro = {
      id: Math.max(...suministros.map(s => s.id)) + 1,
      ...datos,
      cantidad: parseInt(datos.cantidad),
      minimo: parseInt(datos.minimo),
      estado: parseInt(datos.cantidad) > parseInt(datos.minimo) ? 'En Stock' : 
              parseInt(datos.cantidad) > 0 ? 'Bajo Stock' : 'Agotado'
    };
    setSuministros(prev => [...prev, nuevoSuministro]);
  };

  const actualizarSuministro = (id, datos) => {
    setSuministros(prev => prev.map(suministro => 
      suministro.id === id ? {
        ...suministro,
        ...datos,
        cantidad: parseInt(datos.cantidad),
        minimo: parseInt(datos.minimo),
        estado: parseInt(datos.cantidad) > parseInt(datos.minimo) ? 'En Stock' : 
                parseInt(datos.cantidad) > 0 ? 'Bajo Stock' : 'Agotado'
      } : suministro
    ));
  };

  const eliminarSuministro = (id) => {
    setSuministros(prev => prev.filter(suministro => suministro.id !== id));
  };

  useEffect(() => {
    updateEstados();
  }, [sabores, ingredientes, suministros]);

  return {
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
    eliminarSuministro,
    updateEstados
  };
};