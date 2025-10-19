import { Button } from "@/components/ui/button";
import { APP_LOGO, APP_TITLE } from "@/const";
import { useLocation } from "wouter";

/**
 * Home page for the YOMIH-like fighting game.
 * @returns {JSX.Element} The home page component.
 */
export default function Home() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-gray-800">
      <main className="text-center">
        <h1 className="text-5xl font-bold text-white mb-4">YOMIH-like Fighting Game</h1>
        <p className="text-xl text-gray-300 mb-8">A turn-based fighting game prototype featuring simultaneous turn planning and strategic depth.</p>
        <Button 
          onClick={() => navigate('/game')} 
          className="px-8 py-3 text-lg"
        >
          Start Game
        </Button>
      </main>
    </div>
  );
}
