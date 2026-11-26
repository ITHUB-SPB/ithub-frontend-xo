import xIcon from "@/assets/x.svg";
import oIcon from "@/assets/o.svg";
import classes from "./legend.module.css";
import type { Move, Players, GameStatus } from "@/types";

export default function Legend({ players, status }: { players: Players; status: GameStatus }) {
  const move = status.endsWith("move") ? status[0] as Move : null;
  return <section className={classes.legend}>{(["x", "o"] as Move[]).map((key) => <section key={key} className={classes.legend__item} style={{ opacity: move && move !== key ? 0.45 : 1, backgroundColor: players[key].color }}><img src={key === "x" ? xIcon : oIcon} className={classes.legend__icon} alt={key} /><span>{players[key].name}</span>{move === key && <small>Ход игрока</small>}</section>)}</section>;
}
