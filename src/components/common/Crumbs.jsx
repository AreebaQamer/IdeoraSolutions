export default function Crumbs({ items }) {
  return (
    <nav className="aq-crumbs" aria-label="Breadcrumb">
      {items.map((it, i) => (
        <span key={it.label}>
          {it.href ? <a href={it.href}>{it.label}</a> : <span aria-current="page">{it.label}</span>}
          {i < items.length - 1 && <em>/</em>}
        </span>
      ))}
    </nav>
  );
}
