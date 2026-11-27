import { describe, it, expect } from "vitest";
import { syncClassDateInMessage } from "./whatsappDateSync";
import type { CourseFull, CourseClass } from "./courseHelpers";

const course: CourseFull = {
  id: "c1",
  slug: "avaliacao-multiparametrica-do-figado",
  name: "Avaliação Multiparamétrica do Fígado",
  type: "modular",
  unit: "brasilia",
  workload_hours: 25,
  workload_breakdown: "11h teóricas + 14h práticas, presencial",
  description: "Curso presencial.",
  highlights: null,
  price: null,
  installments: null,
  payment_methods: null,
  modality: "Presencial",
  cover_url: null,
  created_at: "",
  updated_at: "",
};

const janClass: CourseClass = {
  id: "cls-jan",
  course_id: "c1",
  start_date: "2027-01-22",
  end_date: "2027-01-24",
  status: "proxima",
  location: "Brasília",
  notes: null,
};

const julClass: CourseClass = {
  id: "cls-jul",
  course_id: "c1",
  start_date: "2027-07-09",
  end_date: "2027-07-11",
  status: "aguardando_confirmacao",
  location: "Brasília",
  notes: null,
};

describe("syncClassDateInMessage", () => {
  it("atualiza a data de uma mensagem completa já editada ao trocar a turma indicada", () => {
    const edited = [
      "*AVALIAÇÃO MULTIPARAMÉTRICA DO FÍGADO – NEXUS 2026*",
      "",
      "Texto personalizado pelo vendedor.",
      "",
      "🗓️ *Turma indicada:* 22 a 24 de Janeiro de 2027",
      "✅ _Confirmada_",
      "📍 Brasília",
      "",
      "*O QUE VOCÊ VAI DOMINAR*",
    ].join("\n");

    const updated = syncClassDateInMessage(edited, "wa_full", course, [janClass, julClass], julClass);

    expect(updated).toContain("NEXUS 2027");
    expect(updated).toContain("Texto personalizado pelo vendedor.");
    expect(updated).toContain("🗓️ *Turma indicada:* 09 a 11 de Julho de 2027");
    expect(updated).toContain("🟡 _Aguardando confirmação_");
    expect(updated).not.toContain("22 a 24 de Janeiro de 2027");
  });

  it("substitui bloco DATAS DAS TURMAS pela turma selecionada em mensagem completa editada", () => {
    const edited = [
      "*AVALIAÇÃO MULTIPARAMÉTRICA DO FÍGADO – NEXUS 2027*",
      "",
      "🗓️ *DATAS DAS TURMAS*",
      "",
      "✅ *22 a 24 de Janeiro de 2027*",
      "   _Confirmada_",
      "",
      "📍 *Local:* Escola NEXUS de Ultrassonografia – Brasília/DF",
      "",
      "*O QUE VOCÊ VAI DOMINAR*",
      "Meu texto customizado.",
    ].join("\n");

    const updated = syncClassDateInMessage(edited, "wa_full", course, [janClass, julClass], julClass);

    expect(updated).toContain("🗓️ *Turma indicada:* 09 a 11 de Julho de 2027");
    expect(updated).toContain("Meu texto customizado.");
    expect(updated).not.toContain("DATAS DAS TURMAS");
  });

  it("atualiza a data em mensagem curta editada", () => {
    const edited = [
      "*AVALIAÇÃO MULTIPARAMÉTRICA DO FÍGADO – NEXUS 2027*",
      "",
      "🗓️ *Turma indicada:* 22 a 24 de Janeiro de 2027",
      "✅ _Confirmada_",
      "",
      "Minha chamada especial.",
    ].join("\n");

    const updated = syncClassDateInMessage(edited, "wa_short", course, [janClass, julClass], julClass);

    expect(updated).toContain("09 a 11 de Julho de 2027");
    expect(updated).toContain("Minha chamada especial.");
  });
});