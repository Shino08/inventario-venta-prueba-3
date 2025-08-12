import { Outlet } from 'react-router-dom';
import { HeaderInventory } from './HeaderInventory';
import { TabNavigation } from '../Layout/TabNavigation';

export const InventarioLayout = () => {
  return (
    <>
      <HeaderInventory title="Inventario" />
      <TabNavigation />
      <Outlet />
    </>
  );
};


