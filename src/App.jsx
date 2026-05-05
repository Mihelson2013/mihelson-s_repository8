import AuthGate from "./Components/AuthGate";
import Planner from "./Components/Planner";

export default function App() {
  return (
    <AuthGate>
      <Planner />
    </AuthGate>
  );
}
