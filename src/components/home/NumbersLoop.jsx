import LoopNumber from "./LoopNumber";
import { homeNumbers } from "../../data/home";

export default function NumbersLoop() {
  return (
    <section className="aq-section">
      <div className="aq-wrap aq-x-numbers">
        {homeNumbers.map((n) => (
          <div key={n.label}>
            <LoopNumber value={n.value} />
            <span>{n.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
