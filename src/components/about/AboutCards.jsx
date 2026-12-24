import Reveal from "../common/Reveal";

export default function AboutCards({ items, grid = "aq-offer-grid" }) {
  return (
    <div className={grid}>
      {items.map((x) => (
        <Reveal key={x.title}>
          <div className="aq-offer"><h3>{x.title}</h3><p>{x.text}</p></div>
        </Reveal>
      ))}
    </div>
  );
}
