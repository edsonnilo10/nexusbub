import { describe, expect, it } from "vitest";
import { getPostgraduate2027Schedule } from "./postgraduate2027";

describe("Ecocardiografia Fetal — matriz unificada de 2027", () => {
  const course = {
    name: "Pós-Graduação em Ecocardiografia Fetal",
    mnemonic: "PG US ECOF",
    type: "pos_graduacao" as const,
  };

  it("mantém o primeiro módulo de São Paulo em 6–7 de agosto", () => {
    expect(getPostgraduate2027Schedule({ ...course, unit: "sao_paulo" })?.dates[0])
      .toBe("06 A 07/08/27");
  });

  it("usa 6–8 de agosto somente para o primeiro módulo de Brasília", () => {
    const schedule = getPostgraduate2027Schedule({ ...course, unit: "brasilia" });
    expect(schedule?.dates[0]).toBe("06 A 08/08/27");
    expect(schedule?.dates).toHaveLength(11);
    expect(schedule?.dates[10]).toBe("02/06/28");
  });
});