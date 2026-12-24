import useSpotlight from "../../hooks/useSpotlight";

export default function AboutCard({ children }) {
  const spotlight = useSpotlight();
  return <div className={`aq-about-card ${spotlight.className}`} onMouseMove={spotlight.onMouseMove}>{children}</div>;
}
