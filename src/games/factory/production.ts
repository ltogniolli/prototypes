type Properties = { temp: number; press: number; conc: number; instab: number };
type Batch = Properties & { isRaw: boolean; tags: string[] };
type Line = { queue: string[]; base: Batch | null };
type Module = {
  id: string;
  time: number;
  eff: Partial<Properties>;
  halveTime?: boolean;
  hotLeft: number;
  hasResidue?: boolean;
  consec: number;
  storedTag?: string | null;
};
type ProductionState = { mode: string; event: { id: string }; modules: Module[]; relics: { id: string }[] };

export function simulateLine(
  line: Line,
  state: ProductionState,
  mutations: Record<string, { name: string }>,
) {
  let temp = state.mode === 'real' && state.event.id === 'calor' ? 1 : 0;
  let press = 0,
    conc = 0,
    instab = 0;
  let tags: string[] = [];
  let dur = 0;
  let hasEter = false;
  let usedHot = false,
    usedCold = false;
  let aroma = null;

  if (line.base) {
    if (line.base.isRaw) {
      conc += 4;
    } else {
      temp = line.base.temp;
      press = line.base.press;
      conc = line.base.conc;
      instab = line.base.instab;
      tags = [...line.base.tags];
    }
  }

  for (const mId of line.queue) {
    const m = state.modules.find((x) => x.id === mId);
    if (!m) continue;
    if (m.halveTime) hasEter = true;
    let t = m.time;
    if (state.mode === 'tutorial') t = Math.min(t, 2.0);
    dur += t;

    let dT = m.eff.temp || 0,
      dP = m.eff.press || 0,
      dC = m.eff.conc || 0,
      dI = m.eff.instab || 0;
    if (dT >= 2) usedHot = true;
    if (dT <= -2) usedCold = true;

    if (m.id === 'caldeira' && m.hotLeft > 0) dT = 3;
    if (m.id === 'injetor' && temp >= 2) dI += 2;
    if (m.id === 'redutor' && m.hasResidue) dC += 1;
    if (m.id === 'centrifuga' && m.consec >= 1) dT += 1;
    if (m.id === 'infusor' && m.storedTag && !tags.includes(m.storedTag)) {
      tags.push(m.storedTag);
      aroma = m.storedTag;
    }

    temp += dT;
    press += dP;
    conc += dC;
    instab += dI;
  }

  if (state.relics.some((r) => r.id === 'choque') && usedHot && usedCold) press += 3;
  if (hasEter) dur = dur * 0.5;

  press = Math.max(0, press);
  conc = Math.max(0, conc);
  instab = Math.max(0, instab);

  let muts: (keyof typeof import('./catalog.ts').MUTATIONS)[] = [];
  let isRaw = false;
  if (press >= 6 && instab >= 6) {
    muts.push('EstouroDeLote');
    isRaw = true;
  } else {
    if (temp <= -4) muts.push('Cristalizado');
    if (temp >= 4 && conc >= 4) {
      muts.push('Caramelizado');
      press = 0;
    }
    if (press >= 6 && temp <= -1) muts.push('EspumaDensa');
    if (instab >= 6 && conc >= 4) muts.push('ElixirVolatil');
  }

  const finalTags = [...tags];
  muts.forEach((k) => {
    const nm = mutations[k].name;
    if (!finalTags.includes(nm)) finalTags.push(nm);
  });

  return {
    temp,
    press,
    conc,
    instab,
    tags: finalTags,
    muts,
    isRaw,
    aroma,
    dur: Math.max(1.5, Number(dur.toFixed(1))),
  };
}
