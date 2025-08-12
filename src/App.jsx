import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout'
import { Dashboard } from './components/page/DashboardPage';
// import { Ventas } from './components/Ventas/Ventas';
// import { Personal } from './components/Personal/Personal';
import { InventarioLayout } from './components/Inventory/InventoryLayout';
import { SaboresPage } from './components/page/SaboresPage';
import { IngredientesPage } from './components/page/IngredientesPage';
import { SuministrosPage } from './components/page/SuministroPage';
import { AlertasPage } from './components/page/AlertasPage';

export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        {/* <Route path="ventas" element={<Ventas />} /> */}
        {/* <Route path="personal" element={<Personal />} /> */}
        
        {/* Rutas anidadas para Inventario */}
        <Route path="inventario" element={<InventarioLayout />}>
          <Route index element={<Navigate to="sabores" replace />} />
          <Route path="sabores" element={<SaboresPage />} />
          <Route path="ingredientes" element={<IngredientesPage />} />
          <Route path="suministros" element={<SuministrosPage />} />
          <Route path="alertas" element={<AlertasPage />} />
        </Route>
        
        {/* Ruta 404 */}
        <Route path="*" element={<div className="p-8"><h1>Página no encontrada</h1></div>} />
      </Route>
    </Routes>
  );
};