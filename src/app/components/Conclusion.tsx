import { CheckCircle, XCircle, AlertCircle } from "lucide-react";

export function Conclusion() {
  return (
    <section className="py-16 px-4 bg-gradient-to-br from-blue-50 to-green-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-center text-blue-800 mb-8">
          Conclusion du projet
        </h2>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <p className="text-gray-700 mb-6 leading-relaxed">
            Les trottinettes électriques peuvent réduire l'empreinte carbone si elles <strong>remplacent la voiture</strong> et si leur <strong>durée de vie est suffisamment longue</strong> (au moins 3-5 ans). Cependant, la réalité actuelle montre des limites importantes.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-green-900 mb-2">Avantages écologiques</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Émissions 10x inférieures à une voiture (18 vs 192g CO₂/km)</li>
                  <li>• Pas d'émissions directes lors de l'utilisation</li>
                  <li>• Réduit la congestion urbaine si bien utilisées</li>
                </ul>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-red-900 mb-2">Problèmes environnementaux</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Batteries au lithium : extraction polluante, durée de vie courte (2-3 ans)</li>
                  <li>• Taux de recyclage très faible (5% seulement)</li>
                  <li>• 40% des trajets remplacent la marche (impact négatif)</li>
                  <li>• Durée de vie des trottinettes en location : seulement 18 mois</li>
                </ul>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-orange-900 mb-2">Conditions pour être écologique</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Doit remplacer des trajets en voiture uniquement</li>
                  <li>• Durée de vie minimum de 5 ans</li>
                  <li>• Recharge avec électricité renouvelable</li>
                  <li>• Recyclage efficace des batteries (objectif : 90%)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-blue-900 text-white rounded-lg p-6 text-center">
          <p className="text-lg">
            <strong>Verdict :</strong> Les trottinettes électriques <em>peuvent</em> être écologiques, mais une <strong>mauvaise gestion des batteries</strong> et un <strong>usage inadapté</strong> limitent actuellement leurs bénéfices environnementaux.
          </p>
        </div>

        <div className="mt-8 text-center text-sm text-gray-600">
          <p>Un projet éducatif pour mieux comprendre l'impact environnemental de nos choix de mobilité urbaine 🌱</p>
        </div>
      </div>
    </section>
  );
}
