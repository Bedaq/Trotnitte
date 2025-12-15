import { Lightbulb, Sun, Wrench, BookOpen, Scale } from "lucide-react";

const solutions = [
  {
    icon: Wrench,
    title: "Allonger la durée de vie",
    suggestions: [
      "Concevoir des trottinettes plus robustes et réparables",
      "Développer un réseau de maintenance et de réparation",
      "Utiliser des matériaux plus durables",
      "Standardiser les pièces détachées"
    ]
  },
  {
    icon: Sun,
    title: "Énergies renouvelables",
    suggestions: [
      "Installer des stations de recharge solaires",
      "Utiliser de l'électricité 100% renouvelable",
      "Optimiser la consommation énergétique",
      "Développer des batteries plus efficaces"
    ]
  },
  {
    icon: BookOpen,
    title: "Sensibilisation",
    suggestions: [
      "Éduquer les utilisateurs sur l'usage responsable",
      "Promouvoir l'utilisation pour remplacer la voiture",
      "Encourager l'entretien régulier",
      "Informer sur l'impact environnemental réel"
    ]
  },
  {
    icon: Scale,
    title: "Réglementation",
    suggestions: [
      "Imposer des normes de durabilité minimales",
      "Créer une taxe sur les batteries non recyclées",
      "Obliger le recyclage en fin de vie",
      "Limiter le nombre de trottinettes en ville"
    ]
  }
];

export function Solutions() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-yellow-100 p-4 rounded-full">
              <Lightbulb className="w-12 h-12 text-yellow-600" />
            </div>
          </div>
          <h2 className="text-blue-800 mb-4">
            Solutions et améliorations
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comment rendre les trottinettes électriques réellement écologiques ?
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <div key={index} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-gray-900">{solution.title}</h3>
                </div>
                <ul className="space-y-2">
                  {solution.suggestions.map((suggestion, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span className="text-sm text-gray-700">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-8 border border-green-200">
          <h3 className="text-gray-900 mb-4">🎯 Objectifs à atteindre</h3>
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-4">
              <div className="text-2xl text-green-600 mb-2">5 ans</div>
              <div className="text-sm text-gray-600">Durée de vie minimum à viser</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="text-2xl text-blue-600 mb-2">90%</div>
              <div className="text-sm text-gray-600">Taux de recyclage des batteries</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="text-2xl text-orange-600 mb-2">-50%</div>
              <div className="text-sm text-gray-600">Réduction de l'empreinte carbone</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
