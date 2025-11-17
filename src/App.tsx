import Header from "./components/Header";
import ComingSoon from "./components/ComingSoon";

export default function App() {
  return (
    <div className="text-cream min-h-screen relative">
      <Header />
      <div className="pt-16 relative">
        <ComingSoon />
      </div>
    </div>
  );
}

