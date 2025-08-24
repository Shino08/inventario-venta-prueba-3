
export const TabNavigationSales = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'registro', label: 'Registro de Ventas' },
    { id: 'historial', label: 'Historial' },
    { id: 'reportes', label: 'Reportes' },
    { id: 'analisis', label: 'Análisis' }
  ];

  return (
    <div className="flex space-x-8 mb-8 border-b border-gray-600">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`pb-4 px-2 font-semibold transition-colors ${
            activeTab === tab.id
              ? 'border-b-2 border-blue-500 text-blue-400'
              : 'text-gray-400 hover:text-white border-b-2 border-transparent'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};