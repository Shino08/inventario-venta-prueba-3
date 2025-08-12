// Función para generar ID de venta
export const generateSaleId = () => {
  return '#' + String(Date.now()).slice(-6);
};

// Función para calcular descuentos
export const calculateDiscount = (subtotal, customerType) => {
  const discountRates = {
    regular: 0,
    frecuente: 0.05,
    vip: 0.10
  };
  
  return subtotal * (discountRates[customerType] || 0);
};

// Función para calcular impuestos
export const calculateTax = (amount) => {
  return amount * 0.10;
};

// Función para calcular totales
export const calculateOrderTotals = (cart, customerType) => {
  const subtotal = cart.reduce((sum, item) => sum + item.precioTotal, 0);
  const descuento = calculateDiscount(subtotal, customerType);
  const impuestos = calculateTax(subtotal - descuento);
  const total = subtotal - descuento + impuestos;

  return {
    subtotal,
    descuento,
    impuestos,
    total
  };
};

// Función para formatear fecha
export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Función para filtrar ventas por fecha
export const filterSalesByDate = (sales, startDate, endDate) => {
  return sales.filter(sale => {
    const saleDate = new Date(sale.fecha);
    const start = startDate ? new Date(startDate) : null;
    const end = endDate ? new Date(endDate) : null;

    if (start && end) {
      return saleDate >= start && saleDate <= end;
    } else if (start) {
      return saleDate >= start;
    } else if (end) {
      return saleDate <= end;
    }
    return true;
  });
};

// Función para obtener productos más vendidos
export const getTopProducts = (sales, limit = 5) => {
  const productCount = sales.reduce((acc, sale) => {
    sale.productos.forEach(product => {
      acc[product.sabor] = (acc[product.sabor] || 0) + product.cantidad;
    });
    return acc;
  }, {});

  return Object.entries(productCount)
    .sort(([,a], [,b]) => b - a)
    .slice(0, limit);
};
