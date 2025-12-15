import { useState } from "react";
import { CheckCircle, XCircle, HelpCircle } from "lucide-react";
import { Button } from "./ui/button";

const questions = [
  {
    question: "Combien de grammes de CO₂ une trottinette électrique émet-elle par kilomètre ?",
    options: ["5g", "18g", "50g", "100g"],
    correct: 1,
    explanation: "Une trottinette électrique émet environ 18g de CO₂/km, ce qui est bien moins qu'une voiture (192g) mais plus qu'un vélo (5g)."
  },
  {
    question: "Quelle est la durée de vie moyenne d'une trottinette en libre-service ?",
    options: ["6 mois", "18 mois", "3 ans", "5 ans"],
    correct: 1,
    explanation: "Les trottinettes en libre-service ont une durée de vie de seulement 18 mois en moyenne, contre 3-5 ans pour un usage privé."
  },
  {
    question: "Quel pourcentage de batteries de trottinettes sont actuellement recyclées ?",
    options: ["5%", "25%", "50%", "75%"],
    correct: 0,
    explanation: "Seulement 5% des batteries lithium-ion sont recyclées, ce qui représente un énorme problème environnemental."
  },
  {
    question: "Dans quel cas la trottinette électrique a-t-elle un réel bénéfice écologique ?",
    options: ["Quand elle remplace la marche", "Quand elle remplace le vélo", "Quand elle remplace la voiture", "Dans tous les cas"],
    correct: 2,
    explanation: "La trottinette n'a un bénéfice écologique que si elle remplace la voiture. Malheureusement, seulement 15% des trajets remplacent la voiture."
  },
  {
    question: "Combien d'eau faut-il pour extraire une tonne de lithium ?",
    options: ["5 000 litres", "50 000 litres", "500 000 litres", "5 millions de litres"],
    correct: 2,
    explanation: "L'extraction du lithium nécessite environ 500 000 litres d'eau par tonne, ce qui a un impact majeur sur les écosystèmes."
  }
];

export function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleAnswerClick = (index: number) => {
    if (showExplanation) return;
    
    setSelectedAnswer(index);
    setShowExplanation(true);
    
    if (index === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setQuizCompleted(false);
  };

  if (quizCompleted) {
    const percentage = (score / questions.length) * 100;
    return (
      <section className="py-16 px-4 bg-purple-50">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="flex justify-center mb-6">
              {percentage >= 80 ? (
                <div className="bg-green-100 p-4 rounded-full">
                  <CheckCircle className="w-16 h-16 text-green-600" />
                </div>
              ) : (
                <div className="bg-orange-100 p-4 rounded-full">
                  <HelpCircle className="w-16 h-16 text-orange-600" />
                </div>
              )}
            </div>
            <h2 className="text-gray-900 mb-4">Quiz terminé !</h2>
            <div className="text-5xl font-bold text-purple-600 mb-4">
              {score}/{questions.length}
            </div>
            <p className="text-gray-700 mb-6">
              {percentage >= 80 
                ? "Excellent ! Vous maîtrisez bien le sujet de l'impact environnemental des trottinettes. 🎉"
                : percentage >= 60
                ? "Pas mal ! Vous avez de bonnes connaissances mais quelques points à approfondir. 👍"
                : "Il y a encore des choses à apprendre ! Relisez les sections ci-dessus. 📚"}
            </p>
            <Button onClick={handleRestart} className="bg-purple-600 hover:bg-purple-700">
              Recommencer le quiz
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const question = questions[currentQuestion];

  return (
    <section className="py-16 px-4 bg-purple-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-purple-100 p-4 rounded-full">
              <HelpCircle className="w-12 h-12 text-purple-600" />
            </div>
          </div>
          <h2 className="text-purple-800 mb-2">Quiz : Testez vos connaissances</h2>
          <p className="text-gray-600">
            Question {currentQuestion + 1} sur {questions.length}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-6">
            <div className="flex gap-1 mb-6">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 flex-1 rounded ${
                    index < currentQuestion
                      ? "bg-green-500"
                      : index === currentQuestion
                      ? "bg-purple-500"
                      : "bg-gray-200"
                  }`}
                />
              ))}
            </div>
            <h3 className="text-gray-900 mb-6">{question.question}</h3>
          </div>

          <div className="space-y-3 mb-6">
            {question.options.map((option, index) => {
              const isCorrect = index === question.correct;
              const isSelected = index === selectedAnswer;
              
              let className = "w-full text-left p-4 rounded-lg border-2 transition-all ";
              
              if (showExplanation) {
                if (isCorrect) {
                  className += "border-green-500 bg-green-50";
                } else if (isSelected && !isCorrect) {
                  className += "border-red-500 bg-red-50";
                } else {
                  className += "border-gray-200 bg-gray-50";
                }
              } else {
                className += isSelected
                  ? "border-purple-500 bg-purple-50"
                  : "border-gray-200 hover:border-purple-300 hover:bg-purple-50";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerClick(index)}
                  disabled={showExplanation}
                  className={className}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-gray-900">{option}</span>
                    {showExplanation && isCorrect && (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                    {showExplanation && isSelected && !isCorrect && (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {showExplanation && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-700">
                <strong>Explication :</strong> {question.explanation}
              </p>
            </div>
          )}

          {showExplanation && (
            <Button
              onClick={handleNext}
              className="w-full bg-purple-600 hover:bg-purple-700"
            >
              {currentQuestion < questions.length - 1 ? "Question suivante" : "Voir le résultat"}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
