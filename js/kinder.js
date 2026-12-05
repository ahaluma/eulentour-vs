// Mehrere Kinder je Gerät (docs/eltern.md#kinder). Ein Eintrag in daten.profile ist { stand, minuten? }: der
// Lernstand des Kindes und seine Spielzeit. Rein: kein DOM, kein Speicher.
import { istNeubauStand } from './lernstand.js';

export const KINDER_MAX = 6;

export const nameVon = (kind) => kind?.stand?.profil.name ?? '';
export const geschlechtVon = (kind) => kind?.stand?.profil.geschlecht ?? null;
export const alterVon = (kind) => kind?.stand?.profil.alter ?? null;
export const figurVon = (kind) => kind?.stand?.profil.figur ?? 'smiley';

// Was von einem gelesenen Eintrag brauchbar ist, oder null. Versteht auch Einträge aus dem gemeinsamen Stand der
// alten Eulentour (Vorschule und Schule in einer Seite): Ein Schulkind, das schon bei der Eule gespielt hat, kommt
// mit diesem Lernstand als Kind wie jedes andere. Sein Notenheft gehört zur Schule (eulentour-gs) und fällt hier weg.
export function pruefeKind(kind) {
  if (!kind || typeof kind !== 'object' || !istNeubauStand(kind.stand)) return null;
  const { stand, minuten } = kind;
  delete stand.profil.schulkind;
  return minuten == null ? { stand } : { stand, minuten };
}

// Alle brauchbaren Kinder eines gelesenen Stands.
export function kinderAus(daten) {
  return (Array.isArray(daten?.profile) ? daten.profile : []).map(pruefeKind).filter(Boolean).slice(0, KINDER_MAX);
}
