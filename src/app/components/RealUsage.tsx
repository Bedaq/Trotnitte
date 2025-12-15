import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { MapPin, TrendingUp, Users } from "lucide-react";

const replacementData = [
  { name: 'Remplace la marche', value: 40, color: '#ef4444' },
  { name: 'Remplace le vélo', value: 25, color: '#f97316' },
  { name: 'Remplace les transports en commun', value: 20, color: '#f59e0b' },
  { name: 'Remplace la voiture', value: 15, color: '#10b981' }
];

export function RealUsage() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-blue-800 mb-4">
          Usage réel en ville
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Quelle mode de transport la trottinette remplace-t-elle vraiment ?
        </p>

        <div className="grid lg:grid-cols-2 gap-8 items-center mb-12">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-gray-900 mb-6 text-center">Ce que remplace la trottinette</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={replacementData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {replacementData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <h4 className="text-red-900">Problème principal</h4>
              </div>
              <p className="text-sm text-gray-700">
                <strong>40% remplacent la marche</strong> - Ces trajets courts auraient pu être faits à pied, donc impact environnemental négatif
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <h4 className="text-green-900">Impact positif</h4>
              </div>
              <p className="text-sm text-gray-700">
                <strong>15% remplacent la voiture</strong> - C'est seulement dans ce cas que la trottinette a un réel bénéfice écologique
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="w-8 h-8 text-blue-600" />
              <h3 className="text-gray-900">Distance moyenne</h3>
            </div>
            <div className="text-3xl text-blue-600 mb-2">2,5 km</div>
            <p className="text-sm text-gray-600">
              Les trajets sont généralement très courts, souvent inférieurs à 3 km
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-8 h-8 text-orange-600" />
              <h3 className="text-gray-900">Utilisation</h3>
            </div>
            <div className="text-3xl text-orange-600 mb-2">4-5x</div>
            <p className="text-sm text-gray-600">
              Nombre moyen de trajets par trottinette et par jour en location
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-8 h-8 text-green-600" />
              <h3 className="text-gray-900">Durée de vie</h3>
            </div>
            <div className="text-3xl text-green-600 mb-2">18 mois</div>
            <p className="text-sm text-gray-600">
              Pour les trottinettes en libre-service vs 3-5 ans en usage privé
            </p>
          </div>
        </div>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h4 className="text-blue-900 mb-3">💡 Conclusion sur l'usage</h4>
          <p className="text-gray-700">
            Les trottinettes électriques ne sont écologiques que si elles <strong>remplacent réellement la voiture</strong> et si elles ont une <strong>durée de vie suffisamment longue</strong> (minimum 3 ans). L'usage actuel montre que leur bénéfice environnemental est limité car elles remplacent souvent des modes de transport déjà écologiques (marche, vélo).
          </p>
        </div>
      </div>
    </section>
  );
}
