// Prova Analista-Tributário RFB 2027 (FGV): dias até a prova, trilho com as datas do edital e as matérias do dia da semana-modelo do sistema de estudos.
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    main: (label, action, args, o = {}) => Button({ action, args }, pill(label, ground, { height: 40, padding: { horizontal: 16 }, background: ink, ...o })),
    quiet: (label, action, args, o = {}) => Button({ action, args }, pill(label, ink, { height: 32, padding: { horizontal: 12 }, border: { color: { color: ink, opacity: 0.2 }, width: 1 }, ...o })),
    round: (icon, label, action, args, o = {}) => Button({ action, args }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o })),
    tile: (name, o = {}) => Icon(name, { font: 20, color: accent, width: 36, height: 36, background: well, cornerRadius: 12, ...o }),
    hero: (label, value, font = 34, o = {}) => VStack({ align: "leading", spacing: 2 }, t(label, 15, "regular", { color: gray }), t(value, font, "bold", { contentTransition: "numericText", accentable: true, ...o })),
    pair: (title, line, font = 15, o = {}) => VStack({ align: "leading", spacing: font > 13 ? 6 : 4, maxWidth: "infinity", frameAlign: "leading" }, t(title, font, "semibold", o), line ? t(line, font, "regular", { color: gray, ...o }) : null),
    chip: (value, font = 15, o = {}) => t(value, font, "bold", { color: ground, background: accent, cornerRadius: 10, height: 36, padding: { horizontal: 8 }, ...o }),
    box: (o, ...kids) => VStack({ align: "leading", spacing: 6, padding: 12, background: well, cornerRadius: 16, ...o }, kids),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };
const count = (n, one, many = one + "s") => n + " " + (+n === 1 ? one : many);
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });

const P = (light, dark) => ({ light, dark }), LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const { t, second, hero, pair, chip, accent: ACC, ground: GROUND, muted: MUTED, root: base } = system({ ground: P("#C0D4FE", "#152448"), well: P("#A8C4FE", "#21335E"), ink: P("#111E3B", "#ECF2FE"), gray: P("#111E3BBF", "#ECF2FEB8"), accent: P("#1B3D9C", "#ADC7FF"), muted: P("#111E3BB8", "#ECF2FE9E") });
const TRACK = P("#1B3D9C33", "#ADC7FF40");

// Datas do edital (fixas: a prova acontece uma vez)
const INI = dayAt(2026, 12, 21), FIM = dayAt(2027, 2, 4), DARF = dayAt(2027, 2, 5), LOC = dayAt(2027, 3, 15), PROVA = dayAt(2027, 3, 21);
const SIM = [dayAt(2027, 2, 20), dayAt(2027, 2, 27), dayAt(2027, 3, 6), dayAt(2027, 3, 13)];
const MES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"], DIA = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
const dm = d => { const p = partsOf(d); return p.n + " " + MES[p.month - 1]; }, wdm = d => DIA[partsOf(d).weekday] + ", " + dm(d);

// Semana-modelo do sistema de estudos: [nome, nome curto, tempo, o que fazer]
const TEO = "teoria + questões", QST = "só questões";
const WEEK = [
  [["Específicas mistas", "Específicas", "2h", QST], ["Básicas", "Básicas", "1h", QST], ["Caderno de erros", "Caderno de erros", "1h", "e revisões de 7 e 30 dias"]],
  [["Aduaneira", "Aduaneira", "2h", TEO], ["Português", "Português", "1h", TEO], ["Constitucional", "Constitucional", "1h", TEO]],
  [["Legislação Tributária", "Leg. Tributária", "2h", TEO], ["Fluência", "Fluência", "1h", TEO], ["Previdenciário", "Previdenciário", "1h", TEO]],
  [["Direito Tributário", "Dir. Tributário", "2h", TEO], ["Raciocínio lógico", "RLM", "1h", TEO], ["Contabilidade", "Contabilidade", "1h", TEO]],
  [["Aduaneira e Contabilidade", "Adu. e Contab.", "2h", "1h30 + 30 min"], ["Contabilidade", "Contabilidade", "1h", TEO], ["Administrativo", "Administrativo", "1h", TEO]],
  [["Dir. Trib. e Leg. Trib.", "Tributárias", "2h", "1h + 1h"], ["Português e Fluência", "Port. e Fluência", "1h", "30 + 30 min"], ["Adm. Pública e Inglês", "AP e Inglês", "1h", "30 + 30 min"]],
  [["Aduaneira e Leg. Trib.", "Questões Adu./LT", "2h", "questões do que viu"], ["DirTrib, Prev e Contab.", "Questões DT/Prev", "1h", QST], ["Discursiva", "Discursiva", "1h", "1 texto com correção"]],
];
const plan = d => {
  if (d > PROVA) return [];
  if (d === PROVA) return [["Manhã: básicas e discursiva", "Manhã", "8h", "portão fecha 7h30"], ["Tarde: específicas", "Tarde", "15h", "portão fecha 14h30"]];
  if (d === PROVA - 1) return [["Descanso", "Descanso", "0h", "véspera da prova, sem estudo"]];
  if (SIM.includes(d)) return [["Simulado FGV", "Simulado FGV", "4h", "no tempo da prova"]];
  const w = WEEK[partsOf(d).weekday].slice();
  if (SIM.includes(d - 1)) w[0] = ["Correção do simulado", "Correção simulado", "2h", "refaça o que errou"];
  if (partsOf(d).weekday === 6 && d < dayAt(2027, 1, 9)) w[2] = ["Mais Dir. Tributário", "Mais DirTrib", "1h", QST];
  return w;
};
const next = d => d < INI ? ["Inscrição abre", wdm(INI), "Inscrição", "Inscrição: " + dm(INI)] : d <= FIM ? ["Inscrição aberta", "até " + dm(FIM) + ", 16h", "Inscrição", "Inscrição: " + dm(FIM)]
  : d <= DARF ? ["Pague a taxa", "DARF até " + dm(DARF), "Taxa DARF", "DARF até " + dm(DARF)] : d <= LOC ? ["Locais de prova", d === LOC ? "saem hoje" : "saem " + dm(LOC), "Locais", d === LOC ? "Locais saem hoje" : "Locais: " + dm(LOC)]
  : d <= PROVA ? ["Prova", d === PROVA ? "hoje, 8h e 15h" : wdm(PROVA), "Prova", d === PROVA ? "Hoje, 8h e 15h" : "Prova: " + dm(PROVA)] : ["Prova feita", wdm(PROVA), "Prova", "Prova feita"];
const DATES = [["Inscrição", INI, FIM, "16h"], ["Taxa (DARF)", DARF, DARF], ["Locais de prova", LOC, LOC], ["Prova", PROVA, PROVA, "8h e 15h"]];
const stateOf = (d, a, b) => d > b ? "passou" : d >= a ? (a === b ? "hoje" : "aberta") : a - d === 1 ? "amanhã" : "em " + (a - d) + " dias";

const track = (w, d, h = 10) => { const s = Math.max(0, Math.min(1, (d - INI) / (PROVA - INI))), at = x => (x - INI) / (PROVA - INI);
  return ZStack({ align: "topLeading", width: w, height: h, label: "Caminho até a prova, " + Math.round(s * 100) + "%" },
    Capsule({ fill: TRACK, width: w, height: h }), Capsule({ fill: ACC, width: Math.max(h, s * w), height: h, hidden: s === 0 }),
    [FIM, LOC].map(x => Circle({ fill: d >= x ? GROUND : ACC, width: 6, height: 6, offset: { x: at(x) * w - 3, y: (h - 6) / 2 } }))); };

widget = {
  layout: 2,
  initialState: {}, refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },
  actions: {},
  render(ctx) {
    const f = ctx.family, d = dayOf(ctx.now, ctx.timeZone), n = PROVA - d, ev = next(d), sd = d < INI ? INI : d, rows = plan(sd);
    const root = { ...base, align: "leading", spacing: 0 }, gap = min => Spacer({ minLength: min, maxHeight: min }), fill = () => Spacer({ minLength: 0 });
    const big = (font = 34) => n > 0 ? hero("Receita em", count(n, "dia"), font, { minScale: 0.8 }) : n === 0 ? hero("Prova da Receita", "Hoje", font) : hero("Prova foi em", dm(PROVA), font, { minScale: 0.8 });
    const dayLabel = d < INI ? "Começa " + wdm(INI) : rows.length ? (d === PROVA ? "Hoje, a prova" : "Matérias de hoje, " + DIA[partsOf(d).weekday]) : "Depois da prova";
    const rowsBlock = (font = 15) => VStack({ align: "leading", spacing: 0, ...LEFT }, t(dayLabel, 17, "semibold"), gap(8), rows.length ? rows.map(([name, , time, what]) =>
      HStack({ height: font > 13 ? 56 : 48, ...LEFT }, pair(name, time + " · " + what, font))) : second("Gabarito e resultado saem pela FGV"));
    const top = () => HStack({ align: "top", spacing: 12, ...LEFT }, big(), fill(), VStack({ align: "trailing", spacing: 4 }, t(ev[0], 13, "semibold"), second(ev[1], 13)));
    const list = (h, font = 15) => List({ id: "datas", spacing: 0 }, Header({ height: 32 }, t("Cronograma", 17, "semibold", { minScale: 0.8, ...LEFT })),
      DATES.map(r => [r, d > r[2]]).sort((a, b) => a[1] - b[1]).map(([[name, a, b, time], past]) =>
        HStack({ spacing: 8, height: h, ...LEFT }, pair(name, (a === b ? wdm(a) : dm(a) + " a " + dm(b)) + (time ? ", " + time : ""), font, past ? { color: MUTED } : {}),
          t(stateOf(d, a, b), font, past ? "regular" : "semibold", { color: past ? MUTED : ACC, fixedSize: true }))));
    if (f === "small") return VStack(root, big(28), fill(), track(122, d), gap(8), t(ev[2], 13, "semibold"), gap(4), second(ev[1], 13));
    if (f === "medium") return VStack(root, HStack({ align: "top", spacing: 10, ...LEFT },
      VStack({ align: "leading", spacing: 0, width: 156 }, big(), gap(6), t(ev[3], 15, "semibold")),
      VStack({ align: "leading", spacing: 6, maxWidth: "infinity", frameAlign: "leading" }, second(d < INI ? "Seg, 21 dez" : rows.length ? "Hoje, " + DIA[partsOf(d).weekday] : "Depois da prova", 13),
        rows.length ? rows.map(r => t(r[1], 13, "semibold")) : t("Prova feita", 13, "semibold"))), fill(), track(302, d, 12));
    if (f === "extraWide") return HStack({ ...root, align: "top", spacing: 32 },
      VStack({ align: "leading", spacing: 0, ...FULL }, top(), gap(12), track(335, d), gap(16), rowsBlock(), fill()),
      VStack({ align: "leading", spacing: 0, ...FULL }, list(Math.floor((ctx.height - 40 - 32) / 4))));
    if (f !== "extraLarge") return VStack(root, top(), gap(12), track(302, d), gap(16), rowsBlock(), fill());
    return VStack(root, top(), gap(12), track(302, d), gap(16), rowsBlock(13), gap(12), list(Math.floor((ctx.height - 40 - 285 - 32) / 4), 13));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const n = PROVA - dayOf(ctx.now, ctx.timeZone);
      return VStack({ spacing: 0 }, Text(n >= 0 ? "Prova" : "Prova", { font: 13 }), Text(n > 0 ? String(n) : n === 0 ? "hoje" : "feita", { font: 20, weight: "bold", lineLimit: 1, minScale: 0.6 }), n > 0 ? Text("dias", { font: 13, color: "secondary" }) : null); },
    rectangular: ctx => { const d = dayOf(ctx.now, ctx.timeZone), n = PROVA - d, r = plan(d < INI ? INI : d);
      return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text("Prova Receita", { font: 15, weight: "semibold" }),
        Text(n > 1 ? "em " + n + " dias" : n === 1 ? "amanhã" : n === 0 ? "hoje, 8h e 15h" : "foi em " + dm(PROVA), { font: 15, lineLimit: 1, minScale: 0.6 }),
        Text(r.length ? (d < INI ? "Seg: " : "Hoje: ") + r[0][1] : "Prova feita", { font: 15, color: "secondary", lineLimit: 1, minScale: 0.6 })); },
    inline: ctx => { const n = PROVA - dayOf(ctx.now, ctx.timeZone); return Text(n > 1 ? "Receita em " + n + " dias" : n === 1 ? "Prova Receita amanhã" : n === 0 ? "Prova Receita hoje" : "Prova Receita feita"); },
  },
};
