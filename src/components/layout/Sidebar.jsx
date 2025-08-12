import { Link, useLocation } from 'react-router-dom';

export const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard', path: '/' },
    { id: 'ventas', icon: '💰', label: 'Ventas', path: '/ventas' },
    { id: 'inventario', icon: '📦', label: 'Inventario', path: '/inventario' },
    { id: 'personal', icon: '👥', label: 'Personal', path: '/personal' }
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="w-64 bg-dark-sidebar fixed h-full left-0 top-0 z-40 p-6 overflow-y-auto">
      <div className="flex items-center mb-8">
        <div className="w-8 h-8 bg-green-500 rounded mr-3 flex items-center justify-center">
          <span className="text-white font-bold">✓</span>
        </div>
        <h1 className="text-lg font-bold">Heladería Delicias</h1>
      </div>
      
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            className={`flex items-center px-4 py-3 rounded-lg transition-colors ${
              isActive(item.path)
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-dark-card'
            }`}
          >
            <span className="mr-3">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-8">
        <Link 
          to="/configuracion" 
          className="flex items-center px-4 py-3 text-gray-300 hover:bg-dark-card rounded-lg transition-colors"
        >
          <span className="mr-3">⚙️</span>
          Configuración
        </Link>
      </div>
    </div>
  );
};


