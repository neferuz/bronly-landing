import type { Metadata } from 'next';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import styles from './page.module.css';

/*
 * Scratch page for picking the header direction. Four genuinely different
 * compositions, not four skins of the same bar. Not linked from anywhere and
 * excluded from indexing. Delete once the direction is settled.
 */

export const metadata: Metadata = {
  title: 'Nav lab',
  robots: { index: false, follow: false },
};

const NAV = ['Для кого', 'Как работает', 'Возможности', 'Преимущества'];

function Stage({
  index,
  name,
  note,
  children,
}: {
  index: number;
  name: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <section className={styles.row}>
      <div className={styles.meta}>
        <span className={styles.index}>{String(index).padStart(2, '0')}</span>
        <span className={styles.name}>{name}</span>
        <span className={styles.note}>{note}</span>
      </div>

      {/* Mock hero card so each header is judged in its real context. */}
      <div className={styles.stage}>
        {children}
        <div className={styles.mock}>
          <h2 className={styles.mockTitle}>
            Запись клиентов
            <br />
            прямо в{' '}
            <span className={styles.marker}>
              <span className={styles.markerInk}>Telegram</span>
            </span>
          </h2>
        </div>
      </div>
    </section>
  );
}

export default function NavLab() {
  return (
    <main className={styles.page}>
      <header className={styles.head}>
        <h1 className={styles.pageTitle}>Выбор навбара</h1>
        <p className={styles.pageNote}>
          Четыре разных композиции на одном и том же экране. Скажи номер, доведу его до ума и
          поставлю на сайт.
        </p>
      </header>

      {/* 01 ── no container at all */}
      <Stage
        index={1}
        name="Тихая строка"
        note="Никакой плашки. Только хайрлайн снизу. Самый спокойный и дорогой вариант."
      >
        <div className={styles.quiet}>
          <span className={styles.quietLogo}>Bronly</span>
          <nav className={styles.quietNav}>
            {NAV.map((item) => (
              <a key={item} href="#0" className={styles.quietLink}>
                {item}
              </a>
            ))}
          </nav>
          <a href="#0" className={styles.quietCta}>
            Получить демо
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </Stage>

      {/* 02 ── dark capsule, width follows content */}
      <Stage
        index={2}
        name="Тёмная капсула"
        note="Чёрный островок по центру, ширина по содержимому. Максимальный контраст с белым."
      >
        <div className={styles.darkWrap}>
          <div className={styles.dark}>
            <span className={styles.darkLogo}>Bronly</span>
            <nav className={styles.darkNav}>
              {NAV.map((item) => (
                <a key={item} href="#0" className={styles.darkLink}>
                  {item}
                </a>
              ))}
            </nav>
            <a href="#0" className={styles.darkCta}>
              Демо
            </a>
          </div>
        </div>
      </Stage>

      {/* 03 ── two separate islands */}
      <Stage
        index={3}
        name="Два острова"
        note="Логотип и навигация живут отдельно, между ними воздух. Ломает привычную плашку."
      >
        <div className={styles.split}>
          <div className={styles.splitLogo}>
            <span className={styles.splitDot} aria-hidden="true" />
            Bronly
          </div>

          <div className={styles.splitIsland}>
            <nav className={styles.splitNav}>
              {NAV.map((item) => (
                <a key={item} href="#0" className={styles.splitLink}>
                  {item}
                </a>
              ))}
            </nav>
            <a href="#0" className={styles.splitCta} aria-label="Получить демо">
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </Stage>

      {/* 04 ── engineering grid */}
      <Stage
        index={4}
        name="Сетка"
        note="Разделители между пунктами, мелкий шрифт вразрядку. Строгий, чертёжный."
      >
        <div className={styles.gridNav}>
          <span className={styles.gridLogo}>Bronly</span>
          {NAV.map((item) => (
            <a key={item} href="#0" className={styles.gridLink}>
              {item}
            </a>
          ))}
          <a href="#0" className={styles.gridCta}>
            Демо
            <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </Stage>
    </main>
  );
}
