import { Hero } from "./components/Hero";
import { LifecycleSection } from "./components/LifecycleSection";
import { ComparisonChart } from "./components/ComparisonChart";
import { BatteryImpact } from "./components/BatteryImpact";
import { RealUsage } from "./components/RealUsage";
import { CityMap } from "./components/CityMap";
import { CarbonCalculator } from "./components/CarbonCalculator";
import { Solutions } from "./components/Solutions";
import { Quiz } from "./components/Quiz";
import { Conclusion } from "./components/Conclusion";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <LifecycleSection />
      <ComparisonChart />
      <BatteryImpact />
      <RealUsage />
      <CityMap />
      <CarbonCalculator />
      <Solutions />
      <Quiz />
      <Conclusion />
    </div>
  );
}