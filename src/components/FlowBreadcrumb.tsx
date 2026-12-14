import Link from "next/link";

const STEPS = [
  { href: "/consulta", label: "Consulta clientes" },
  { href: "/assessment", label: "Qualificações" },
  { href: "/assessment", label: "Assessment" },
  { href: "/assessment#mapeamento", label: "Mapeamento da necessidade" },
] as const;

export function FlowBreadcrumb({ current }: { current: string }) {
  return (
    <nav className="breadcrumb" aria-label="Fluxo Consulta → Assessment">
      <ol>
        {STEPS.map((step, index) => {
          const active = step.label === current;
          return (
            <li key={`${step.label}-${index}`} className={active ? "active" : undefined}>
              {active ? (
                <span aria-current="page">{step.label}</span>
              ) : (
                <Link href={step.href}>{step.label}</Link>
              )}
              {index < STEPS.length - 1 ? (
                <span className="sep" aria-hidden="true">
                  →
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
