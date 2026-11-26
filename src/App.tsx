import { useContext, useEffect, useState } from "react";
import { emptyBoard, gameContext } from "./context";
import { SplashScreen, SettingsScreen, GameScreen, ResultsScreen } from "@/screens";
import type { AppState, Players, SavedGame } from "@/types";

const defaultPlayers: Players = {
  x: { name: "Игрок 1", color: "#e76f51" },
  o: { name: "Игрок 2", color: "#457b9d" },
};

export default function App() {
  const [appState, updateAppState] = useState<AppState>("idle");
  const [players, setPlayers] = useState<Players>(defaultPlayers);
  const [hasSavedGame, setHasSavedGame] = useState(false);
  const { updateBoard, updateStatus } = useContext(gameContext);

  useEffect(() => {
    const savedPlayers = localStorage.getItem("xo__players");
    if (savedPlayers) setPlayers(JSON.parse(savedPlayers));
    const savedGame = localStorage.getItem("xo__game");
    if (savedGame) setHasSavedGame((JSON.parse(savedGame) as SavedGame).board.some(Boolean));
  }, []);

  const startNewGame = () => {
    localStorage.removeItem("xo__game");
    updateBoard(emptyBoard());
    updateStatus("x-move");
    setHasSavedGame(false);
    updateAppState("settings");
  };

  const continueGame = () => {
    const savedGame = localStorage.getItem("xo__game");
    if (!savedGame) return;
    const game = JSON.parse(savedGame) as SavedGame;
    updateBoard(game.board);
    updateStatus(`${game.move}-move`);
    updateAppState("progress");
  };

  return {
    idle: <SplashScreen hasSavedGame={hasSavedGame} onContinue={continueGame} onNewGame={startNewGame} />,
    settings: <SettingsScreen players={players} setPlayers={setPlayers} updateAppState={updateAppState} />,
    progress: <GameScreen players={players} updateAppState={updateAppState} />,
    results: <ResultsScreen players={players} updateAppState={updateAppState} />,
  }[appState];
}
