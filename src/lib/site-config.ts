/**
 * Zentrale Kontaktdaten der Website.
 *
 * Aktuell die einzige Quelle: `siteSettings.contactEmail` wird in
 * `siteSettingsQuery` zwar mitgeladen, aber von keiner Komponente ausgewertet.
 * Wer das auf CMS-Pflege umstellt, ersetzt die Importe hier durch den
 * geladenen Wert und behält diese Konstanten als Fallback.
 *
 * Adressen nicht direkt in Seiten schreiben, sondern immer von hier importieren.
 */

/** Allgemeine Kontaktadresse. Alias, wird an birgittaclatz@hotmail.com weitergeleitet. */
export const CONTACT_EMAIL = 'info@ubuntuforafrica.com'

/** Bewerbungen und Fragen von Freiwilligen. */
export const VOLUNTEER_EMAIL = 'volunteers.ubuntuforafrica@gmx.de'

/**
 * Spendenbescheinigungen. Die einzige Stelle, an der pauline.schmiel@gmail.com
 * richtig ist – so steht es im freigegebenen Spenden-Text und auf der alten
 * Website. Nicht durch info@ ersetzen (siehe GitHub #9).
 */
export const RECEIPT_EMAIL = 'pauline.schmiel@gmail.com'

/** Offizielle Social-Media-Profile (von ubuntuforafrica.com übernommen). */
export const SOCIAL = {
  instagram: 'https://www.instagram.com/ubuntuforafrica/',
  facebook: 'https://www.facebook.com/Ubuntu4AllGermany/',
} as const

/** Satzung als PDF, liegt in public/dokumente/. */
export const SATZUNG_PDF = '/dokumente/satzung.pdf'

/** `mailto:`-Link, optional mit vorbelegtem Betreff. */
export function mailto(address: string, subject?: string) {
  return subject
    ? `mailto:${address}?subject=${encodeURIComponent(subject)}`
    : `mailto:${address}`
}
