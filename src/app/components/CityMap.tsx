import { useState } from "react";
import { MapPin, TrendingUp, TrendingDown, Users } from "lucide-react";

const cityData = [
  {
    name: "Paris",
    country: "France",
    scooters: 15000,
    dailyTrips: 75000,
    avgLifespan: "18 mois",
    impact: "moyen",
    details: "15 000 trottinettes, 40% remplacent la marche",
    position: { top: "35%", left: "48%" }
  },
  {
    name: "Berlin",
    country: "Allemagne",
    scooters: 12000,
    dailyTrips: 60000,
    avgLifespan: "20 mois",
    impact: "moyen",
    details: "Bonne infrastructure cyclable, 25% remplacent le vélo",
    position: { top: "32%", left: "52%" }
  },
  {
    name: "Madrid",
    country: "Espagne",
    scooters: 10000,
    dailyTrips: 45000,
    avgLifespan: "16 mois",
    impact: "faible",
    details: "Usage principalement touristique",
    position: { top: "42%", left: "46%" }
  },
  {
    name: "Londres",
    country: "Royaume-Uni",
    scooters: 8000,
    dailyTrips: 35000,
    avgLifespan: "22 mois",
    impact: "bon",
    details: "Réglementation stricte, meilleure durabilité",
    position: { top: "33%", left: "46%" }
  },
  {
    name: "Copenhague",
    country: "Danemark",
    scooters: 3000,
    dailyTrips: 12000,
    avgLifespan: "24 mois",
    impact: "bon",
    details: "Ville très cyclable, usage limité mais efficace",
    position: { top: "28%", left: "51%" }
  },
  {
    name: "Barcelone",
    country: "Espagne",
    scooters: 9000,
    dailyTrips: 40000,
    avgLifespan: "17 mois",
    impact: "moyen",
    details: "Forte adoption, mais problème de durabilité",
    position: { top: "44%", left: "48%" }
  }
];

export function CityMap() {
  const [selectedCity, setSelectedCity] = useState<typeof cityData[0] | null>(null);

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "bon": return "bg-green-500";
      case "moyen": return "bg-orange-500";
      case "faible": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  const getImpactIcon = (impact: string) => {
    switch (impact) {
      case "bon": return <TrendingUp className="w-4 h-4" />;
      case "faible": return <TrendingDown className="w-4 h-4" />;
      default: return <Users className="w-4 h-4" />;
    }
  };

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-indigo-100 p-4 rounded-full">
              <MapPin className="w-12 h-12 text-indigo-600" />
            </div>
          </div>
          <h2 className="text-indigo-800 mb-2">Carte interactive : Usage en Europe</h2>
          <p className="text-gray-600">
            Cliquez sur une ville pour voir les détails d'utilisation des trottinettes
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-blue-100 to-green-100 rounded-lg p-8 relative" style={{ minHeight: "500px" }}>
              {/* Carte stylisée de l'Europe */}
              <div className="relative w-full h-full">
                {cityData.map((city, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedCity(city)}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all hover:scale-125 ${
                      selectedCity?.name === city.name ? "scale-125 z-10" : ""
                    }`}
                    style={city.position}
                  >
                    <div className="relative">
                      <div className={`w-4 h-4 rounded-full ${getImpactColor(city.impact)} animate-pulse`}></div>
                      <div className={`absolute top-0 left-0 w-4 h-4 rounded-full ${getImpactColor(city.impact)} opacity-30`}></div>
                      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                        <span className="text-xs font-medium text-gray-800 bg-white px-2 py-1 rounded shadow-sm">
                          {city.name}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Légende */}
              <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-md p-4">
                <div className="text-sm text-gray-900 mb-2">Impact écologique</div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-xs text-gray-600">Bon</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                    <span className="text-xs text-gray-600">Moyen</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-xs text-gray-600">Faible</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            {selectedCity ? (
              <div className="bg-white border-2 border-indigo-200 rounded-lg p-6 sticky top-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-900">{selectedCity.name}</h3>
                  <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-white text-sm ${getImpactColor(selectedCity.impact)}`}>
                    {getImpactIcon(selectedCity.impact)}
                    {selectedCity.impact}
                  </div>
                </div>

                <div className="text-sm text-gray-600 mb-6">{selectedCity.country}</div>

                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-xs text-gray-600 mb-1">Nombre de trottinettes</div>
                    <div className="text-2xl text-indigo-600">{selectedCity.scooters.toLocaleString()}</div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-xs text-gray-600 mb-1">Trajets quotidiens</div>
                    <div className="text-2xl text-indigo-600">{selectedCity.dailyTrips.toLocaleString()}</div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-xs text-gray-600 mb-1">Durée de vie moyenne</div>
                    <div className="text-2xl text-indigo-600">{selectedCity.avgLifespan}</div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="text-xs text-blue-900 mb-1">📍 Détails</div>
                  <p className="text-sm text-gray-700">{selectedCity.details}</p>
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-6 flex items-center justify-center text-center" style={{ minHeight: "400px" }}>
                <div>
                  <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">
                    Sélectionnez une ville sur la carte pour voir les statistiques d'utilisation
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 grid sm:grid-cols-3 gap-4">
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 text-center">
            <div className="text-2xl text-indigo-600 mb-1">57 000</div>
            <div className="text-sm text-gray-600">Trottinettes en Europe</div>
          </div>
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 text-center">
            <div className="text-2xl text-indigo-600 mb-1">267 000</div>
            <div className="text-sm text-gray-600">Trajets quotidiens</div>
          </div>
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 text-center">
            <div className="text-2xl text-indigo-600 mb-1">18,5 mois</div>
            <div className="text-sm text-gray-600">Durée de vie moyenne</div>
          </div>
        </div>
      </div>
    </section>
  );
}
