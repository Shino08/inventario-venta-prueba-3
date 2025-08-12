import { Outlet } from 'react-router-dom';
import { HeaderInventory } from './HeaderInventory';
import { TabNavigation } from '../../layout/TabNavigation';

export const InventarioLayout = () => {
  return (
    <>
      <HeaderInventory title="Inventario" />
      <TabNavigation />
      <Outlet />
    </>
  );
};


