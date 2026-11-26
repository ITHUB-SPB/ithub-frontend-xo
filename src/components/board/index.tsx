import { useContext } from "react";
import { gameContext } from "@/context";
import type { Move } from "@/types";
import classes from "./board.module.css";

export default function Board({ currentMove, onMove }: { currentMove: Move; onMove: (index: number) => void }) {
  const { board } = useContext(gameContext);
  return <main className={classes.board}>{board.map((field, index) => <button key={index} className={classes.field} disabled={Boolean(field)} onClick={() => onMove(index)}>{field?.toUpperCase()}</button>)}</main>;
}
