import type { AccountListing } from "@/data/accounts";

// Ordem de preferência: o que mais diz sobre a conta em poucas letras
const PATTERNS: [RegExp, (m: RegExpMatchArray) => string][] = [
  // [ \t] e não \s: sem isso o número da linha de cima ("Perfection 648") grudava no "BP" da de baixo
  [/\b(\d{3})[ \t]*BP\b|B\.P\.:[ \t]*(\d{3})/i, (m) => `${m[1] ?? m[2]} BP`],
  [/Rune Points:?[ \t]*([\d.]+)/i, (m) => `Rune Points ${m[1]}`],
  // Perfection da conta (dados antigos chamavam de "Mythsoul"); aceita "648 Perfection" também
  [/(?:Perfection|Myth[ \t]?soul):?[ \t]*(\d+)|(\d{3})[ \t]*Perfection/i, (m) => `Perfection ${m[1] ?? m[2]}`],
];

/**
 * Fatos curtos para o card e as legendas ("488 BP", "Rune Points 421.700"), tirados do texto
 * dos atributos. Pula o que o título já diz. Sem padrão reconhecido, devolve lista vazia.
 */
export function getHighlights(account: AccountListing, max = 2): string[] {
  const text = account.sections.flatMap((s) => s.items).join("\n");
  const out: string[] = [];
  for (const [pattern, format] of PATTERNS) {
    const match = text.match(pattern);
    if (!match) continue;
    const fact = format(match);
    const number = fact.match(/[\d.]+/)?.[0];
    if (number && account.title.includes(number)) continue;
    out.push(fact);
    if (out.length >= max) break;
  }
  return out;
}
