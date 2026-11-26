import logo from "@/assets/logo.png";
import x from "@/assets/x.svg";
import o from "@/assets/o.svg";
import classes from "./splash.module.css";

type SplashScreenProps = { hasSavedGame: boolean; onContinue: () => void; onNewGame: () => void };

export default function SplashScreen({ hasSavedGame, onContinue, onNewGame }: SplashScreenProps) {
  return <main className={classes.main}>
    <img src={x} className={classes.bgIconX} alt="" />
    <img src={o} className={classes.bgIconO} alt="" />
    <img onClick={onNewGame} className={classes.logo} src={logo} alt="Крестики-нолики" />
    {hasSavedGame && <section role="dialog" aria-label="Незавершенная игра">
      <p>Продолжить незавершенную игру?</p>
      <button onClick={onContinue}>Продолжить</button>
      <button onClick={onNewGame}>Новая игра</button>
    </section>}
  </main>;
}
