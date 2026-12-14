"use client";

import { modalidadeLiberaPergunta } from "@/lib/liberacao";
import type { Cliente } from "@/lib/types";

export function ContratoPanel({ cliente }: { cliente: Cliente }) {
  return (
    <section className="panel" aria-labelledby="contrato-title">
      <div className="panel-head">
        <h2 id="contrato-title">Visão do contrato</h2>
        <p>
          Módulos em <strong>MANUT</strong>, <strong>LUT</strong> ou{" "}
          <strong>CDU</strong> liberam automaticamente as perguntas de migração
          no QIC.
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

      <ul className="modulo-list">
        {cliente.modulos.map((m) => {
          const libera = modalidadeLiberaPergunta(m.modalidade);
          return (
            <li
              key={`${m.codigo}-${m.modalidade}`}
              className={libera ? "modulo-row libera" : "modulo-row"}
            >
              <div>
                <strong>{m.nome}</strong>
                <span className="modulo-code">{m.codigo}</span>
              </div>
              <div className="modulo-right">
                <span className="badge modalidade">{m.modalidade}</span>
                <span className={libera ? "badge ok" : "badge muted"}>
                  {libera ? "Libera pergunta" : "Não libera"}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
