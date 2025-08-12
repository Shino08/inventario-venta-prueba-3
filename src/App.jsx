import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './layout/Layout'
import { Dashboard } from './page/DashboardPage';
import { SalesPage } from './page/SalesPage';
// import { Personal } from './components/Personal/Personal';
import { InventarioLayout } from './components/Inventory/InventoryLayout';
import { SaboresPage } from './page/SaboresPage';
import { IngredientesPage } from './page/IngredientesPage';
import { SuministrosPage } from './page/SuministroPage';
import { AlertasPage } from './page/AlertasPage';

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

        <Route path="ventas" element={<SalesPage />}>
          <Route index element={<Navigate to="sabores" replace />} />

        </Route>
        
        {/* Ruta 404 */}
        <Route path="*" element={<div className="p-8"><h1>Página no encontrada</h1></div>} />
      </Route>
    </Routes>
  );
};