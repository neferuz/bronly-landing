import type { Metadata } from 'next';
import { Onest, Golos_Text, Wix_Madefor_Display, Manrope, Commissioner } from 'next/font/google';
import styles from './page.module.css';

/*
 * Scratch page for picking the display face. Not linked from anywhere and
 * excluded from indexing. Delete once the typeface is settled.
 */

export const metadata: Metadata = {
  title: 'Font lab',
  robots: { index: false, follow: false },
};

/* next/font only accepts inline literals here, so every call repeats itself. */
const onest = Onest({
  subsets: ['cyrillic', 'latin'],
  weight: ['700', '800'],
  variable: '--f-onest',
  display: 'swap',
});
const golos = Golos_Text({
  subsets: ['cyrillic', 'latin'],
  weight: ['700', '800'],
  variable: '--f-golos',
  display: 'swap',
});
const madefor = Wix_Madefor_Display({
  subsets: ['cyrillic', 'latin'],
  weight: ['700', '800'],
  variable: '--f-madefor',
  display: 'swap',
});
const manrope = Manrope({
  subsets: ['cyrillic', 'latin'],
  weight: ['700', '800'],
  variable: '--f-manrope',
  display: 'swap',
});
const commissioner = Commissioner({
  subsets: ['cyrillic', 'latin'],
  weight: ['700', '800'],
  variable: '--f-commissioner',
  display: 'swap',
});

const CANDIDATES = [
  {
    id: 'onest',
    name: 'Onest',
    note: 'Сейчас стоит. Нейтральный плотный гротеск, ближе всего к референсам.',
  },
  {
    id: 'golos',
    name: 'Golos Text',
    note: 'Paratype. Кириллица родная, чуть теплее и человечнее.',
  },
  {
    id: 'madefor',
    name: 'Wix Madefor Display',
    note: 'Самый «продуктовый», крепкие широкие формы.',
  },
  {
    id: 'manrope',
    name: 'Manrope',
    note: 'Тот же, что в тексте. Один шрифт на всё — строже и тише.',
  },
  {
    id: 'commissioner',
    name: 'Commissioner',
    note: 'Суше и уже, больше воздуха между словами.',
  },
];

export default function FontLab() {
  const scope = [onest, golos, madefor, manrope, commissioner]
    .map((font) => font.variable)
    .join(' ');

  return (
    <main className={`${styles.page} ${scope}`}>
      <header className={styles.head}>
        <h1 className={styles.pageTitle}>Выбор дисплейного шрифта</h1>
        <p className={styles.pageNote}>
          Один и тот же заголовок в пяти начертаниях. Скажи номер, поставлю его на сайт.
        </p>
      </header>

      {CANDIDATES.map((candidate, index) => (
        <section key={candidate.id} className={styles.row}>
          <div className={styles.meta}>
            <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
            <span className={styles.name}>{candidate.name}</span>
            <span className={styles.note}>{candidate.note}</span>
          </div>

          <div className={styles.sample} data-font={candidate.id}>
            <h2 className={styles.title}>
              Запись клиентов
              <br />
              прямо в{' '}
              <span className={styles.marker}>
                <span className={styles.markerInk}>Telegram</span>
              </span>
            </h2>

            <p className={styles.small}>
              Онлайн-запись, CRM и рассылки в одном мини-приложении. 24/7 · 1200 записей
            </p>
          </div>
        </section>
      ))}
    </main>
  );
}
