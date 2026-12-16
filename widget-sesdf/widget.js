// Contagem para o concurso SES-DF 2026, Nutricionista (Cebraspe). Datas do cronograma do edital nº 1, de 15/12/2026.
const EDITAL = [2026, 12, 15], PROVA = [2027, 5, 2];
// [título, início, fim (ou null), parada no trilho]
const DATAS = [
  ["Isenção da taxa", [2027, 1, 18], [2027, 1, 25], true],
  ["Inscrições", [2027, 2, 17], [2027, 3, 9], true],
  ["Pagamento da taxa", [2027, 3, 11], null, false],
  ["Locais de prova", [2027, 4, 19], null, true],
  ["Prova, à tarde", PROVA, null, false],
  ["Gabarito preliminar", [2027, 5, 4], null, false],
  ["Notas objetivas", [2027, 6, 4], null, false],
  ["Resultado final", [2027, 12, 3], null, false],
];
const MES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o });
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    hero: (label, value, font = 34, o = {}) => VStack({ align: "leading", spacing: 2 }, t(label, 15, "regular", { color: gray }), t(value, font, "bold", { contentTransition: "numericText", accentable: true, ...o })),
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

const P = (light, dark) => ({ light, dark });
const S = system({ ground: P("#C0D4FE", "#152448"), well: P("#A8C4FE", "#21335E"), ink: P("#111E3B", "#ECF2FE"), gray: P("#111E3BBF", "#ECF2FEB8"), accent: P("#1B3D9C", "#ADC7FF"), muted: P("#111E3BB8", "#ECF2FE9E") });
const { t, second, hero, box, root: base } = S;
const LEFT = { maxWidth: "infinity", frameAlign: "leading" };

const fmt = day => { const p = partsOf(day); return p.n + " " + MES[p.month - 1]; };
const emDias = n => (n === 0 ? "hoje" : n === 1 ? "amanhã" : "em " + count(n, "dia"));

// Cada data com seu estado de hoje: d = dias até o início, aberta = dentro do período, passou.
const linha = today => DATAS.map(([titulo, ini, fim, parada]) => {
  const a = dayAt(...ini), b = fim ? dayAt(...fim) : a, d = a - today;
  const passou = today > b, aberta = !passou && today >= a && fim;
  const quando = fim ? fmt(a) + " – " + fmt(b) : fmt(a);
  const estado = passou ? "passou" : aberta ? (b === today ? "último dia" : "aberta até " + fmt(b)) : emDias(d);
  return { titulo, a, b, passou, aberta, parada, quando, estado };
});

// O que vem a seguir, fora a própria prova.
const proximo = itens => {
  const p = itens.find(i => !i.passou && i.titulo !== "Prova, à tarde" && i.titulo !== "Isenção da taxa");   // ela pediu as inscrições; a isenção fica nas linhas
  if (!p) return { label: "Resultado final", value: "já saiu" };
  if (p.titulo === "Inscrições") return p.aberta ? { label: "Inscrições abertas", value: p.b === p.a ? "último dia" : "até " + fmt(p.b) } : { label: "Inscrições", value: p.estado };
  if (p.titulo === "Pagamento da taxa") return { label: "Pagar a taxa", value: p.a === p.b && p.a - 0 === p.a && p.estado === "hoje" ? "hoje" : "até " + fmt(p.a) };
  return { label: p.titulo, value: p.aberta ? "até " + fmt(p.b) : p.estado };
};

widget = {
  layout: 2,
  initialState: {},
  refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },
  actions: {},
  render(ctx) {
    const f = ctx.family, today = dayOf(ctx.now, ctx.timeZone), prova = dayAt(...PROVA), n = prova - today;
    const itens = linha(today), nx = proximo(itens), first = itens.findIndex(i => !i.passou);
    const value = n > 0 ? count(n, "dia") : n === 0 ? "Hoje" : "Feita";
    const W = ctx.width - 40;

    // O trilho: do edital à prova; a parte cheia é o tempo que já passou, as paradas são datas reais.
    const trilho = (w, h) => {
      const start = dayAt(...EDITAL), span = prova - start, pos = day => Math.min(Math.max((day - start) / span, 0), 1), d = h + 8;
      const stops = itens.filter(i => i.parada).map(i => i.a).concat(prova);
      return ZStack({ align: "topLeading", width: w, height: d, frameAlign: "topLeading", label: n > 0 ? count(n, "dia") + " até a prova" : "Prova " + fmt(prova) },
        Capsule({ fill: { color: S.ink, opacity: 0.18 }, width: w, height: h, offset: { x: 0, y: (d - h) / 2 } }),
        Capsule({ fill: S.accent, width: Math.max(h, pos(today) * w), height: h, offset: { x: 0, y: (d - h) / 2 } }),
        stops.map(s => Circle({ fill: s <= today ? S.accent : P("#7F95C6", "#4D628F"), width: s === prova ? d : d - 4, height: s === prova ? d : d - 4,
          offset: { x: Math.min(Math.max(pos(s) * w - d / 2, 0), w - d) + (s === prova ? 0 : 2), y: s === prova ? 0 : 2 } })));
    };
    const insc = (o = {}) => VStack({ align: "trailing", spacing: 2, ...o }, second(nx.label, 15, { minScale: 0.8 }), t(nx.value, 20, "semibold", { minScale: 0.8 }));
    const root = { ...base, align: "leading", spacing: 0 };
    const big = hero("Prova SES-DF", value, n > 99 && f === "medium" ? 34 : 34, { minScale: 0.8 });

    if (f === "small") return VStack(root, big, Spacer({ minLength: 6 }), trilho(122, 6), Spacer({ minLength: 6 }),
      second(nx.label, 13, { minScale: 0.85 }), t(nx.value, 15, "semibold", { minScale: 0.8, padding: { top: 2 } }));

    if (f === "medium") return VStack(root, HStack({ align: "top", spacing: 12 }, big, Spacer({ minLength: 0 }), insc()), Spacer({ minLength: 8 }),
      trilho(W, 14), Spacer({ minLength: 0, maxHeight: 8 }), HStack({ spacing: 0 }, second(fmt(dayAt(...EDITAL)) + ", edital", 13), Spacer({ minLength: 8 }), second(fmt(prova) + ", prova", 13)));

    const row = (i, k, h, wide) => {
      const next = k === first, color = i.passou ? S.muted : next ? S.accent : S.ink;
      const words = wide
        ? HStack({ spacing: 8, ...LEFT }, t(i.titulo, 13, "semibold", { color, ...LEFT }), second(i.quando, 13, { color: i.passou ? S.muted : S.gray, fixedSize: true }))
        : VStack({ align: "leading", spacing: 4, ...LEFT }, t(i.titulo, 13, "semibold", { color }), second(i.quando, 13, { color: i.passou ? S.muted : S.gray }));
      return HStack({ spacing: 8, height: h, maxWidth: "infinity" }, words, t(i.estado, 13, "semibold", { color, width: 104, textAlign: "trailing", frameAlign: "trailing", minScale: 0.8 }));
    };
    // Datas que já passaram vão para o fim.
    const order = itens.map((i, k) => [i, k]).sort((x, y) => x[0].passou - y[0].passou || x[1] - y[1]);
    const list = (h, wide) => List({ id: "datas", spacing: 0 }, Header({ height: 32 }, t("Cronograma", 17, "semibold", { minScale: 0.8, ...LEFT })), order.map(([i, k]) => row(i, k, h, wide)));
    const head = HStack({ align: "top", spacing: 12 }, big, Spacer({ minLength: 0 }), insc());
    const xl = f === "extraLarge", d = xl ? 14 : 10, top = 62 + 12 + d + 8 + 12;
    const fact = (label, v) => VStack({ align: "leading", spacing: 4, maxWidth: "infinity", frameAlign: "leading" }, second(label, 13), t(v, 15, "semibold"));
    const facts = (o = {}) => box({ spacing: 12, maxWidth: "infinity", margin: { horizontal: -4 }, ...o },
      HStack({ spacing: 12 }, fact("Vagas", "30"), fact("Reserva", "220"), fact("Salário", "R$ 4.191")),
      HStack({ spacing: 12 }, fact("Carga", "20 h"), fact("Taxa", "R$ 108"), fact("Redações", "500 lidas")));

    if (f === "extraWide") {
      const col = (702 - 32) / 2;
      return HStack({ ...root, align: "top", spacing: 32 },
        VStack({ align: "leading", spacing: 0, width: col, maxHeight: "infinity" }, head, Spacer({ minLength: 16 }), trilho(col, 13), Spacer({ minLength: 16 }),
          facts({ cornerRadius: "concentric", margin: 0 })),
        VStack({ align: "leading", spacing: 0, width: col, maxHeight: "infinity" }, list((318 - 32) / DATAS.length, true)));
    }
    const extra = xl ? 112 + 16 : 0, h = Math.floor((ctx.height - 40 - top - extra - 32) / (xl ? 5 : 4));
    return VStack(root, head, Spacer({ minLength: 12, maxHeight: 12 }), trilho(W, d), Spacer({ minLength: 12, maxHeight: 12 }),
      xl ? facts() : null, xl ? Spacer({ minLength: 16, maxHeight: 16 }) : null, list(h, false));
  },
  lockScreen: {
    circular: ctx => { const n = dayAt(...PROVA) - dayOf(ctx.now, ctx.timeZone);
      return VStack({ spacing: 0 }, Text("Prova", { font: 13, lineLimit: 1, minScale: 0.6 }), Text(n > 0 ? String(n) : n === 0 ? "Hoje" : "Feita", { font: 20, weight: "bold", lineLimit: 1, minScale: 0.6 }), Text(n > 0 ? (n === 1 ? "dia" : "dias") : "", { font: 13, lineLimit: 1, color: "secondary", hidden: n <= 0 })); },
    rectangular: ctx => { const today = dayOf(ctx.now, ctx.timeZone), n = dayAt(...PROVA) - today, nx = proximo(linha(today));
      return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
        Text("Prova SES-DF", { font: 15, weight: "semibold", lineLimit: 1 }),
        Text(n > 0 ? emDias(n) : n === 0 ? "hoje, à tarde" : "feita em " + fmt(dayAt(...PROVA)), { font: 15, lineLimit: 1, minScale: 0.6 }),
        Text(nx.label + " " + nx.value, { font: 15, lineLimit: 1, minScale: 0.6, color: "secondary" })); },
    inline: ctx => { const n = dayAt(...PROVA) - dayOf(ctx.now, ctx.timeZone); return Text(n > 1 ? "Prova em " + n + " dias" : n === 1 ? "Prova amanhã" : n === 0 ? "Prova hoje" : "Prova SES-DF feita"); },
  },
  extraWide: ctx => widget.render(ctx),
};
