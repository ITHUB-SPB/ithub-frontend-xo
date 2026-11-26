import { useContext, useEffect, useMemo, useState, type Dispatch, type SetStateAction } from "react";
import type { AppState, Board, Move, Players } from "@/types";
import { gameContext } from "@/context";
import { BoardComponent, LegendComponent } from "@/components";
import classes from "./game.module.css";

const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const winner = (board: Board) => lines.find(([a,b,c]) => board[a] && board[a] === board[b] && board[a] === board[c]);

export default function GameScreen({ players, updateAppState }: { players: Players; updateAppState: Dispatch<SetStateAction<AppState>> }) {
  const { board, status, updateBoard, updateStatus } = useContext(gameContext);
  const currentMove = status.endsWith("move") ? status[0] as Move : "x";
  const [seconds, setSeconds] = useState(10);
  const winningLine = useMemo(() => winner(board), [board]);

  useEffect(() => {
    if (winningLine || !board.includes(null)) return;
    const timer = window.setInterval(() => setSeconds((value) => value - 1), 1000);
    return () => window.clearInterval(timer);
  }, [currentMove, winningLine, board]);

  const finish = (nextBoard: Board, move: Move) => {
    const line = winner(nextBoard);
    const nextStatus = line ? `${move}-wins` as const : nextBoard.every(Boolean) ? "draw" as const : `${move === "x" ? "o" : "x"}-move` as const;
    updateStatus(nextStatus);
    if (line || nextStatus === "draw") { localStorage.removeItem("xo__game"); updateAppState("results"); }
    else localStorage.setItem("xo__game", JSON.stringify({ move: nextStatus[0], board: nextBoard }));
  };

  const play = (index: number) => {
    if (board[index] || winningLine) return;
    const next = [...board]; next[index] = currentMove; updateBoard(next); setSeconds(10); finish(next, currentMove);
  };

  useEffect(() => {
    if (seconds > 0 || winningLine || !board.includes(null)) return;
    const free = board.map((cell, index) => cell ? -1 : index).filter((index) => index >= 0);
    play(free[Math.floor(Math.random() * free.length)]);
  }, [seconds]);

  const reset = () => { if (window.confirm("Начать новую игру?")) { localStorage.removeItem("xo__game"); updateStatus("x-move"); updateBoard(Array(9).fill(null)); updateAppState("settings"); } };
  return <main className={classes.main}><h1>XO</h1><div><LegendComponent players={players} status={status} /><BoardComponent currentMove={currentMove} onMove={play} /><p>Время хода: {seconds} сек.</p></div><button onClick={reset}>Начать заново</button></main>;
}
