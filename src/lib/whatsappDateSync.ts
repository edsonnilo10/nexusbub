import {
  CourseFull,
  CourseClass,
  ClassStatus,
  formatClassDateRange,
  classStatusLabel,
  unitLabel,
} from "./courseHelpers";
import { classesBlock, referenceYear } from "./whatsappTemplates";

type SyncableWaKey = "wa_short" | "wa_full" | "wa_followup" | "wa_investment";

const statusEmoji = (status: ClassStatus | string): string => {
  switch (status) {
    case "atual": return "🟢";
    case "proxima": return "✅";
    case "aguardando_confirmacao": return "🟡";
    case "encerrada": return "⚪";
    default: return "📅";
  }
};

const locationFor = (course: CourseFull, cls: CourseClass | null): string => {
  if (cls?.location) return cls.location;
  return `Escola NEXUS de Ultrassonografia – ${unitLabel(course.unit)}/${course.unit === "brasilia" ? "DF" : "SP"}`;
};

const nextClass = (classes: CourseClass[]): CourseClass | null => {
  const ordered = [...classes].sort((a, b) => (a.start_date || "").localeCompare(b.start_date || ""));
  return (
    ordered.find((c) => c.status === "atual") ||
    ordered.find((c) => c.status === "proxima") ||
    ordered.find((c) => c.status === "aguardando_confirmacao") ||
    ordered[0] ||
    null
  );
};

const upcomingBlockForShort = (classes: CourseClass[]): string => {
  const today = new Date().toISOString().slice(0, 10);
  const seen = new Set<string>();
  const list = [...classes]
    .sort((a, b) => (a.start_date || "").localeCompare(b.start_date || ""))
    .filter((c) => {
      if (!c.start_date || c.status === "encerrada" || c.start_date < today) return false;
      const k = `${c.start_date}|${c.end_date || ""}|${c.status}|${c.location || ""}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  if (list.length === 0) return "";
  return [
    "🗓️ *Próximas turmas:*",
    ...list.slice(0, 3).map(
      (c) => `${statusEmoji(c.status)} ${formatClassDateRange(c.start_date, c.end_date)} _(${classStatusLabel(c.status)})_`,
    ),
  ].join("\n");
};

const selectedFullBlock = (course: CourseFull, cls: CourseClass): string => {
  const range = formatClassDateRange(cls.start_date, cls.end_date);
  return [
    `🗓️ *Turma indicada:* ${range}`,
    `${statusEmoji(cls.status)} _${classStatusLabel(cls.status)}_`,
    `📍 ${locationFor(course, cls)}`,
  ].join("\n");
};

const selectedShortBlock = (cls: CourseClass): string => {
  const range = formatClassDateRange(cls.start_date, cls.end_date);
  return [
    `🗓️ *Turma indicada:* ${range}`,
    `${statusEmoji(cls.status)} _${classStatusLabel(cls.status)}_`,
  ].join("\n");
};

const INDICATED_BLOCK_RE = /🗓️ \*(?:Turma indicada|Próxima turma):\*[^\n]*(?:\n[^\n]+)*/;
const DATAS_BLOCK_RE =
  /🗓️ \*DATAS DAS TURMAS\*[\s\S]*?(?=\n\n(?:\*O QUE|\*DIFERENCIAIS|🕒|💰|📚|🎓|📌|📍 \*Local:)|$)(?:\n\n📍 \*Local:\*[^\n]*)?/;
const UPCOMING_SHORT_RE = /🗓️ \*Próximas turmas:\*[^\n]*(?:\n[^\n]+)*/;

/**
 * Atualiza a data/turma dentro de uma mensagem já editada pelo usuário,
 * preservando todo o restante das edições feitas no texto.
 */
export const syncClassDateInMessage = (
  text: string,
  templateKey: SyncableWaKey,
  course: CourseFull,
  classes: CourseClass[],
  selectedClass: CourseClass | null,
): string => {
  const year = referenceYear(classes, selectedClass);
  let out = text.replace(/– NEXUS \d{4}/g, `– NEXUS ${year}`);

  if (templateKey === "wa_investment") {
    return out.replace(/\*Valor \d{4}:\*/g, `*Valor ${year}:*`);
  }

  if (templateKey === "wa_full") {
    if (selectedClass && selectedClass.start_date) {
      const block = selectedFullBlock(course, selectedClass);
      if (INDICATED_BLOCK_RE.test(out)) {
        return out.replace(INDICATED_BLOCK_RE, block);
      }
      if (DATAS_BLOCK_RE.test(out)) {
        return out.replace(DATAS_BLOCK_RE, block);
      }
      if (/_Datas a confirmar_/.test(out)) {
        return out.replace(/_Datas a confirmar_/, block);
      }
      return out;
    }

    if (INDICATED_BLOCK_RE.test(out)) {
      const cls = nextClass(classes);
      return out.replace(INDICATED_BLOCK_RE, `${classesBlock(classes)}\n\n📍 *Local:* ${locationFor(course, cls)}`);
    }
    return out;
  }

  if (templateKey === "wa_short") {
    if (selectedClass && selectedClass.start_date) {
      const block = selectedShortBlock(selectedClass);
      if (INDICATED_BLOCK_RE.test(out)) return out.replace(INDICATED_BLOCK_RE, block);
      if (UPCOMING_SHORT_RE.test(out)) return out.replace(UPCOMING_SHORT_RE, block);
      return out;
    }
    if (INDICATED_BLOCK_RE.test(out)) {
      const up = upcomingBlockForShort(classes);
      return up ? out.replace(INDICATED_BLOCK_RE, up) : out;
    }
    return out;
  }

  if (templateKey === "wa_followup") {
    const cls = selectedClass ?? nextClass(classes);
    if (!cls || !cls.start_date) return out;
    const label = selectedClass ? "Turma indicada" : "Próxima turma";
    const block = [
      `🗓️ *${label}:* ${formatClassDateRange(cls.start_date, cls.end_date)}`,
      `${statusEmoji(cls.status)} _${classStatusLabel(cls.status)}_`,
      `📍 ${locationFor(course, cls)}`,
    ].join("\n");
    if (INDICATED_BLOCK_RE.test(out)) return out.replace(INDICATED_BLOCK_RE, block);
    return out;
  }

  return out;
};