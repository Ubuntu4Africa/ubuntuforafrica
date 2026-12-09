'use client'

import { useLocale } from 'next-intl'
import {
  CONTACT_EMAIL,
  RECEIPT_EMAIL,
  VOLUNTEER_EMAIL,
  mailto,
} from '@/lib/site-config'

export default function KontaktClientPage() {
  const locale = useLocale()
  const t = (de: string, en: string) => locale === 'en' ? en : de

  return (
    <>
      <section className="py-32 bg-[#212529] text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-[#f7a900] text-sm font-semibold uppercase tracking-widest mb-4">
            {t('Wir freuen uns von dir zu hören', 'We look forward to hearing from you')}
          </p>
          <h1 className="text-5xl font-bold mb-6 md:text-6xl">{t('Kontakt', 'Contact')}</h1>
          <p className="text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
            {t(
              'Ob Fragen zum Freiwilligenprogramm, zur Spende oder einfach Interesse an unserer Arbeit – wir antworten gerne.',
              'Whether you have questions about the volunteer programme, donations or simply want to learn more about our work – we are happy to respond.'
            )}
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-4xl px-6 space-y-12">
          {/* Kein Formular: Anfragen kommen direkt per Mail, damit sie
              im Postfach auffallen (Wunsch des Vereins, Dez. 2026). */}
          <div>
            <p className="text-[#11aed1] text-sm font-semibold uppercase tracking-widest mb-4">
              {t('Direkt erreichen', 'Direct contact')}
            </p>
            <h2 className="text-3xl font-bold text-[#212529] mb-6">
              {t('Kontaktinformationen', 'Contact information')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: '📧',
                  label: t('E-Mail (Allgemein)', 'Email (General)'),
                  value: CONTACT_EMAIL,
                  href: mailto(CONTACT_EMAIL),
                },
                {
                  icon: '📧',
                  label: t('E-Mail (Freiwillige & Praktikum)', 'Email (Volunteers & internships)'),
                  value: VOLUNTEER_EMAIL,
                  href: mailto(VOLUNTEER_EMAIL),
                },
                {
                  icon: '🧾',
                  label: t('E-Mail (Spendenquittung)', 'Email (Donation receipt)'),
                  value: RECEIPT_EMAIL,
                  href: mailto(RECEIPT_EMAIL, locale === 'en' ? 'Donation receipt' : 'Spendenquittung'),
                },
                {
                  icon: '📍',
                  label: t('Projektstandort', 'Project location'),
                  value: 'Imizamo Yethu, Hout Bay, Cape Town, South Africa',
                },
                {
                  icon: '🏛️',
                  label: t('Vereinssitz', 'Registered office'),
                  value: t(
                    'Hamburg (eingetragener gemeinnütziger Verein)',
                    'Hamburg, Germany (registered non-profit association)'
                  ),
                },
              ].map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#11aed1]/10 flex items-center justify-center text-xl shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-0.5">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-[#212529] font-semibold hover:text-[#11aed1] transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-[#212529] font-semibold">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
