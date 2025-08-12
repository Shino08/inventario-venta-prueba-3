import { Link, useLocation } from 'react-router-dom';

export const TabNavigation = () => {
  const location = useLocation();

  const tabs = [
    { id: 'sabores', label: 'Sabores', path: '/inventario/sabores' },
    { id: 'ingredientes', label: 'Ingredientes', path: '/inventario/ingredientes' },
    { id: 'suministros', label: 'Suministros', path: '/inventario/suministros' },
    { id: 'alertas', label: 'Alertas de Stock', path: '/inventario/alertas' }
  ];

  return (
    <div className="bg-dark-bg sticky top-0 z-30 border-b border-gray-600 px-8 mt-2">
      <div className="flex space-x-8">
        {tabs.map((tab) => (
          <Link
            key={tab.id}
            to={tab.path}
            className={`pb-4 px-2 border-b-2 font-semibold tab-button transition-colors ${
              location.pathname === tab.path
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>
    </div>
  );
};


