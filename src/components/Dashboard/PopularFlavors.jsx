import {FlavorItem} from './FlavorItem';

export const PopularFlavors = ({ sabores }) => {
  return (
    <div className="bg-dark-card p-6 rounded-lg">
      <h3 className="text-xl font-bold mb-4">Sabores más Populares</h3>
      <div className="space-y-3">
        {sabores.slice(0, 5).map((sabor, index) => (
          <FlavorItem
            key={sabor.id}
            sabor={sabor}
            ventas={Math.floor(Math.random() * 100) + 10}
            position={index + 1}
          />
        ))}
      </div>
      {sabores.length === 0 && (
        <div className="text-center text-gray-400 py-8">
          <p>No hay sabores disponibles</p>
        </div>
      )}
    </div>
  );
};