import { useState } from "react";
import { Calculator, Car, Bike, Bus, Footprints } from "lucide-react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

const transportData = {
  scooter: { name: "Trottinette électrique", co2: 18, icon: Bike, color: "blue" },
  car: { name: "Voiture", co2: 192, icon: Car, color: "red" },
  bike: { name: "Vélo", co2: 5, icon: Bike, color: "green" },
  bus: { name: "Bus", co2: 45, icon: Bus, color: "orange" },
  walk: { name: "Marche", co2: 0, icon: Footprints, color: "green" }
};

export function CarbonCalculator() {
  const [distance, setDistance] = useState<string>("5");
  const [frequency, setFrequency] = useState<string>("5");
  const [transport, setTransport] = useState<string>("car");
  const [showResults, setShowResults] = useState(false);

  const handleCalculate = () => {
    setShowResults(true);
  };

  const calculateEmissions = (transportType: string) => {
    const dist = parseFloat(distance) || 0;
    const freq = parseFloat(frequency) || 0;
    const dailyEmissions = dist * transportData[transportType as keyof typeof transportData].co2 * freq;
    const yearlyEmissions = dailyEmissions * 250; // 250 jours ouvrables
    return {
      daily: dailyEmissions,
      yearly: yearlyEmissions / 1000 // en kg
    };
  };

  const scooterEmissions = calculateEmissions("scooter");
  const currentEmissions = calculateEmissions(transport);
  const savedEmissions = currentEmissions.yearly - scooterEmissions.yearly;

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-100 p-4 rounded-full">
              <Calculator className="w-12 h-12 text-blue-600" />
            </div>
          </div>
          <h2 className="text-blue-800 mb-2">Calculateur d'empreinte carbone</h2>
          <p className="text-gray-600">
            Calculez combien de CO₂ vous pourriez économiser en utilisant une trottinette électrique
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <Label htmlFor="distance">Distance par trajet (km)</Label>
              <Input
                id="distance"
                type="number"
                min="0"
                step="0.5"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                className="mt-2"
                placeholder="5"
              />
            </div>

            <div>
              <Label htmlFor="frequency">Trajets par semaine</Label>
              <Input
                id="frequency"
                type="number"
                min="0"
                step="1"
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                className="mt-2"
                placeholder="5"
              />
            </div>
          </div>

          <div className="mb-6">
            <Label htmlFor="transport">Moyen de transport actuel</Label>
            <Select value={transport} onValueChange={setTransport}>
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="car">🚗 Voiture</SelectItem>
                <SelectItem value="bus">🚌 Bus</SelectItem>
                <SelectItem value="bike">🚴 Vélo</SelectItem>
                <SelectItem value="walk">🚶 Marche</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={handleCalculate}
            className="w-full bg-blue-600 hover:bg-blue-700 mb-6"
          >
            Calculer l'impact
          </Button>

          {showResults && (
            <div className="space-y-6">
              <div className="border-t pt-6">
                <h3 className="text-gray-900 mb-4">Résultats</h3>
                
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Avec {transportData[transport as keyof typeof transportData].name}</div>
                    <div className="text-2xl text-red-600">{currentEmissions.yearly.toFixed(1)} kg CO₂</div>
                    <div className="text-xs text-gray-500 mt-1">par an</div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Avec trottinette électrique</div>
                    <div className="text-2xl text-blue-600">{scooterEmissions.yearly.toFixed(1)} kg CO₂</div>
                    <div className="text-xs text-gray-500 mt-1">par an</div>
                  </div>
                </div>

                {savedEmissions > 0 ? (
                  <div className="bg-green-50 border-2 border-green-300 rounded-lg p-6 text-center">
                    <div className="text-green-900 mb-2">✓ Économie annuelle</div>
                    <div className="text-4xl text-green-600 mb-2">{savedEmissions.toFixed(1)} kg</div>
                    <p className="text-sm text-gray-700">
                      En passant à la trottinette électrique, vous économiseriez <strong>{savedEmissions.toFixed(1)} kg de CO₂ par an</strong>, 
                      soit l'équivalent de {(savedEmissions / 2.5).toFixed(0)} arbres plantés ! 🌳
                    </p>
                  </div>
                ) : savedEmissions < 0 ? (
                  <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6 text-center">
                    <div className="text-red-900 mb-2">⚠ Impact négatif</div>
                    <div className="text-4xl text-red-600 mb-2">{Math.abs(savedEmissions).toFixed(1)} kg</div>
                    <p className="text-sm text-gray-700">
                      La trottinette électrique polluerait <strong>plus</strong> que votre moyen de transport actuel. 
                      Il est préférable de continuer avec {transportData[transport as keyof typeof transportData].name.toLowerCase()} ! 🚴
                    </p>
                  </div>
                ) : (
                  <div className="bg-gray-50 border-2 border-gray-300 rounded-lg p-6 text-center">
                    <p className="text-sm text-gray-700">
                      L'impact est similaire. Continuez avec votre mode de transport actuel !
                    </p>
                  </div>
                )}

                <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="text-blue-900 text-sm mb-2">💡 Rappel important</h4>
                  <p className="text-xs text-gray-700">
                    Ces calculs ne prennent en compte que les émissions d'utilisation. 
                    L'impact total inclut aussi la fabrication, le transport et le recyclage de la trottinette. 
                    Pour un réel bénéfice écologique, la trottinette doit être utilisée pendant au moins 3-5 ans.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
