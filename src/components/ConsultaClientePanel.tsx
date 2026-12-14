"use client";

import { INFRA_LABELS, formatInfraValor } from "@/lib/data";
import type { Cliente } from "@/lib/types";

export function ConsultaClientePanel({ cliente }: { cliente: Cliente }) {
  const entries = Object.entries(cliente.consultaInfra).filter(
    ([, v]) => v !== undefined && String(v).trim() !== "",
  );

  return (
    <section className="panel" aria-labelledby="consulta-title">
      <div className="panel-head">
        <h2 id="consulta-title">Consulta Cliente — infraestrutura</h2>
        <p>
          Dados já cadastrados para <strong>{cliente.nome}</strong>. Quando
          existirem, o Assessment / Mapeamento da necessidade usa esses valores
          como pré-preenchimento.
        </p>
      </div>

      <div className="cliente-meta">
        <div>
          <span className="meta-label">Razão social</span>
          <strong>{cliente.nome}</strong>
        </div>
        <div>
          <span className="meta-label">CNPJ</span>
          <strong>{cliente.cnpj}</strong>
        </div>
        <div>
          <span className="meta-label">Executivo</span>
          <strong>{cliente.executivo}</strong>
        </div>
      </div>

      {entries.length === 0 ? (
        <div className="empty-state" role="status">
          <p>Nenhuma informação de infraestrutura na Consulta Cliente.</p>
          <p className="muted">
            No Mapeamento da necessidade os campos ficarão em branco para
            preenchimento manual.
          </p>
        </div>
      ) : (
        <ul className="consulta-grid">
          {entries.map(([campo, valor]) => (
            <li key={campo} className="consulta-item">
              <span className="meta-label">
                {INFRA_LABELS[campo] ?? campo}
              </span>
              <strong>{formatInfraValor(campo, String(valor))}</strong>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
