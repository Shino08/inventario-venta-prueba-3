import {StatCard} from './StatCard';

export const StatsCards = ({ stats }) => {
  const cardsData = [
    {
      title: 'Ventas Hoy',
      value: stats.ventasHoy,
      icon: '💰',
      bgColor: 'bg-blue-600',
      textColor: 'text-blue-100'
    },
    {
      title: 'Ingresos Diarios',
      value: `$${stats.ingresosDiarios}`,
      icon: '📈',
      bgColor: 'bg-green-600',
      textColor: 'text-green-100'
    },
    {
      title: 'Sabores Disponibles',
      value: `${stats.saboresDisponibles}/${stats.totalSabores}`,
      icon: '🍦',
      bgColor: 'bg-purple-600',
      textColor: 'text-purple-100'
    },
    {
      title: 'Alertas',
      value: stats.ingredientesBajoStock + stats.suministrosAgotados,
      icon: '⚠️',
      bgColor: 'bg-orange-600',
      textColor: 'text-orange-100'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cardsData.map((card, index) => (
        <StatCard
          key={index}
          title={card.title}
          value={card.value}
          icon={card.icon}
          bgColor={card.bgColor}
          textColor={card.textColor}
        />
      ))}
    </div>
  );
};