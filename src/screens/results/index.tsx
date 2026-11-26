import { useContext } from "react";
import type { AppState, Players } from "@/types";
import { gameContext } from "@/context";
import { BoardComponent } from "@/components";
import classes from "../splash/splash.module.css";

export default function ResultsScreen({ players, updateAppState }: { players: Players; updateAppState: (state: AppState) => void }) {
  const { board, status } = useContext(gameContext);
  const winner = status.endsWith("wins") ? players[status[0] as "x" | "o"].name : null;
  return <main className={classes.main}><h2>{winner ? `Победил игрок ${winner}!` : "Ничья"}</h2><BoardComponent currentMove="x" onMove={() => {}} /><button onClick={() => updateAppState("settings")}>Начать заново</button><span hidden>{board.length}</span></main>;
}
