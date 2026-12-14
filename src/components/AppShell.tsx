"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAssessment } from "@/context/AssessmentContext";

const NAV = [
  { href: "/consulta", label: "Consulta clientes" },
  { href: "/executivo", label: "Executivo" },
  { href: "/assessment", label: "Assessment" },
  { href: "/", label: "Visão geral" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { cliente, clientes, setClienteId } = useAssessment();

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-block">
          <Link href="/" className="brand">
            QIC Assessment
          </Link>
          <p className="brand-tag">
            Melhoria 372 · contrato + pré-preenchimento da Consulta
          </p>
        </div>

        <nav className="nav" aria-label="Principal">
          {NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? "nav-link active" : "nav-link"}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <label className="cliente-picker">
          <span>Cliente</span>
          <select
            value={cliente.id}
            onChange={(e) => setClienteId(e.target.value)}
            aria-label="Selecionar cliente"
          >
            {clientes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome}
              </option>
            ))}
          </select>
        </label>
      </header>

      <main className="main">{children}</main>
    </div>
  );
}
