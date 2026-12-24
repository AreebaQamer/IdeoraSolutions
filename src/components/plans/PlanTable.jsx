import Reveal from "../common/Reveal";
import { plans, planRows } from "../../data/plans";

export default function PlanTable({ active }) {
  return (
    <Reveal>
      <div className="aq-table-wrap">
        <table className="aq-table">
          <thead>
            <tr>
              <th scope="col">Compare</th>
              {plans.map((p) => (
                <th scope="col" key={p.slug} className={active === p.slug ? "on" : ""}>
                  <a href={"/plans/" + p.slug}><span aria-hidden="true">{p.icon}</span> {p.name}</a>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {planRows.map(([label, key]) => (
              <tr key={key}>
                <th scope="row">{label}</th>
                {plans.map((p) => <td key={p.slug} className={active === p.slug ? "on" : ""}>{p[key]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}
