import { Leaf, Battery, Bike } from "lucide-react";

export function Hero() {
  return (
    <div className="bg-gradient-to-br from-green-50 to-blue-50 py-16 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-green-100 p-4 rounded-full">
            <Leaf className="w-16 h-16 text-green-600" />
          </div>
        </div>
        <h1 className="text-green-800 mb-4">
          Impact Environnemental des Trottinettes Électriques
        </h1>
        <p className="text-gray-700 max-w-3xl mx-auto mb-8">
          Les trottinettes électriques réduisent-elles vraiment la pollution en ville ou créent-elles de nouveaux problèmes environnementaux ?
        </p>
        <div className="flex flex-wrap justify-center gap-8 mt-12">
          <div className="flex items-center gap-3">
            <Bike className="w-8 h-8 text-blue-600" />
            <div className="text-left">
              <div className="text-gray-900">15-20 g CO₂/km</div>
              <div className="text-sm text-gray-600">Trottinette électrique</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Battery className="w-8 h-8 text-orange-600" />
            <div className="text-left">
              <div className="text-gray-900">2-3 ans</div>
              <div className="text-sm text-gray-600">Durée de vie moyenne</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
