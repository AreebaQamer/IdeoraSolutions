import useCountUp from "../../hooks/useCountUp";

export default function HeroStat({ target, suffix = "", label }) {
  const value = useCountUp(target);
  return (
    <div className="aq-stat-item">
      <div className="aq-stat-number">{value}{suffix}</div>
      <div className="aq-stat-label">{label}</div>
    </div>
  );
}
