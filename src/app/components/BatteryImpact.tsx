import { Battery, AlertTriangle, Zap, Trash2 } from "lucide-react";

export function BatteryImpact() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-blue-800 mb-4">
          Les batteries : un vrai problème écologique
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Les batteries au lithium représentent l'impact environnemental le plus important des trottinettes
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-red-50 border-2 border-red-200 rounded-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-8 h-8 text-red-600" />
              <h3 className="text-red-900">Problèmes majeurs</h3>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <span className="text-red-600 mt-1">•</span>
                <span className="text-gray-700"><strong>Extraction du lithium :</strong> Consomme énormément d'eau (500 000 litres par tonne) et détruit les écosystèmes</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600 mt-1">•</span>
                <span className="text-gray-700"><strong>Durée de vie courte :</strong> 2-3 ans en moyenne, seulement 500-1000 cycles de charge</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600 mt-1">•</span>
                <span className="text-gray-700"><strong>Recyclage insuffisant :</strong> Seulement 5% des batteries lithium-ion sont recyclées</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600 mt-1">•</span>
                <span className="text-gray-700"><strong>Risques d'incendie :</strong> Les batteries endommagées peuvent s'enflammer</span>
              </li>
            </ul>
          </div>

          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-8 h-8 text-green-600" />
              <h3 className="text-green-900">Solutions possibles</h3>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-1">✓</span>
                <span className="text-gray-700"><strong>Batteries amovibles :</strong> Faciliter le remplacement et la maintenance</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-1">✓</span>
                <span className="text-gray-700"><strong>Seconde vie :</strong> Réutiliser les batteries à 80% de capacité pour d'autres usages</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-1">✓</span>
                <span className="text-gray-700"><strong>Améliorer le recyclage :</strong> Développer des filières de récupération du lithium</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-1">✓</span>
                <span className="text-gray-700"><strong>Technologies alternatives :</strong> Rechercher des batteries sans lithium</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-gray-100 rounded-lg p-8">
          <div className="flex items-center gap-3 mb-4">
            <Battery className="w-8 h-8 text-blue-600" />
            <h3 className="text-gray-900">Chiffres clés</h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl text-blue-600 mb-2">15 kg</div>
              <div className="text-sm text-gray-600">Poids moyen d'une batterie de trottinette</div>
            </div>
            <div className="text-center">
              <div className="text-3xl text-blue-600 mb-2">50%</div>
              <div className="text-sm text-gray-600">Part de l'impact carbone total du cycle de vie</div>
            </div>
            <div className="text-center">
              <div className="text-3xl text-blue-600 mb-2">3-5h</div>
              <div className="text-sm text-gray-600">Temps de recharge complet</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
