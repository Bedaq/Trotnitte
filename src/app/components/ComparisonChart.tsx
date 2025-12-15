import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  {
    name: 'Trottinette électrique',
    co2PerKm: 18,
    color: '#3b82f6'
  },
  {
    name: 'Vélo classique',
    co2PerKm: 5,
    color: '#10b981'
  },
  {
    name: 'Transports en commun',
    co2PerKm: 45,
    color: '#f59e0b'
  },
  {
    name: 'Scooter thermique',
    co2PerKm: 85,
    color: '#ef4444'
  },
  {
    name: 'Voiture',
    co2PerKm: 192,
    color: '#dc2626'
  }
];

export function ComparisonChart() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-blue-800 mb-4">
          Comparaison des émissions de CO₂
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Grammes de CO₂ émis par kilomètre parcouru
        </p>
        
        <div className="bg-white rounded-lg p-6 shadow-md">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-15} textAnchor="end" height={100} />
              <YAxis label={{ value: 'g CO₂ / km', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="co2PerKm" fill="#3b82f6" name="Émissions CO₂" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="text-green-800 mb-2">✓ Meilleur que la voiture</div>
            <p className="text-sm text-gray-700">
              La trottinette émet <strong>90% moins de CO₂</strong> qu'une voiture individuelle
            </p>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
            <div className="text-orange-800 mb-2">⚠ Plus polluant que le vélo</div>
            <p className="text-sm text-gray-700">
              Le vélo reste le champion avec seulement <strong>5g CO₂/km</strong>
            </p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="text-blue-800 mb-2">ℹ Contexte important</div>
            <p className="text-sm text-gray-700">
              L'impact dépend de la <strong>source d'électricité</strong> et de la durée de vie
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
