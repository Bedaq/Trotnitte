import { Factory, Truck, Battery, Recycle } from "lucide-react";

const lifecycleStages = [
  {
    icon: Factory,
    title: "Extraction & Fabrication",
    description: "Extraction du lithium, aluminium et terres rares. Production en Asie avec fort impact carbone.",
    impact: "Élevé",
    color: "red"
  },
  {
    icon: Truck,
    title: "Transport",
    description: "Acheminement depuis les usines vers les villes. Transport maritime et routier.",
    impact: "Moyen",
    color: "orange"
  },
  {
    icon: Battery,
    title: "Utilisation",
    description: "Recharge électrique quotidienne. Impact dépend de la source d'énergie (renouvelable ou non).",
    impact: "Faible",
    color: "yellow"
  },
  {
    icon: Recycle,
    title: "Fin de vie",
    description: "Recyclage des batteries et matériaux. Actuellement, seulement 5% des batteries sont recyclées.",
    impact: "Élevé",
    color: "red"
  }
];

export function LifecycleSection() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-blue-800 mb-4">
          Cycle de vie d'une trottinette électrique
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Analyse complète depuis l'extraction des matières premières jusqu'au recyclage
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {lifecycleStages.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <div key={index} className="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow">
                <div className={`bg-${stage.color}-100 w-14 h-14 rounded-full flex items-center justify-center mb-4`}>
                  <Icon className={`w-7 h-7 text-${stage.color}-600`} />
                </div>
                <h3 className="text-gray-900 mb-2">{stage.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{stage.description}</p>
                <div className={`inline-block px-3 py-1 rounded-full text-sm bg-${stage.color}-100 text-${stage.color}-800`}>
                  Impact: {stage.impact}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
