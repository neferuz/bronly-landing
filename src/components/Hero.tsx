"use client";

import Image from 'next/image';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import styles from './Hero.module.css';

const PROOF = ['Без скачивания приложений', 'Уведомления в Telegram', 'Фиксированная подписка'];

const FACES = [
  { src: '/images/audiences/barbershop.jpg', alt: 'Барбершоп' },
  { src: '/images/audiences/salon.jpg', alt: 'Салон красоты' },
  { src: '/images/audiences/clinic.jpg', alt: 'Клиника' },
  { src: '/images/audiences/nail.jpg', alt: 'Nail-студия' },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const stack: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
  };

  const item: Variants = {
    hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
  };

  const panel: Variants = {
    hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, x: 24 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        {/* ── Left: the message ── */}
        <motion.div className={styles.copy} variants={stack} initial="hidden" animate="visible">
          <motion.h1 className={styles.title} variants={item}>
            Запись клиентов
            <br />
            прямо в <span className={styles.accent}>Telegram</span>
          </motion.h1>

          <motion.p className={styles.lede} variants={item}>
            Онлайн-запись, CRM и рассылки в одном мини-приложении. Клиенту не нужно ничего
            скачивать.
          </motion.p>

          <motion.ul className={styles.proof} variants={item}>
            {PROOF.map((point) => (
              <li key={point}>
                <Check size={16} strokeWidth={2.5} aria-hidden="true" />
                {point}
              </li>
            ))}
          </motion.ul>

          <motion.div className={styles.actions} variants={item}>
            <a href="#cta" className={styles.primary}>
              Получить демо
              <ArrowRight size={17} strokeWidth={2.25} aria-hidden="true" />
            </a>
            <a href="#altegio-alternative" className={styles.secondary}>
              Тестовый доступ
            </a>
          </motion.div>

          <motion.div className={styles.social} variants={item}>
            <ul className={styles.faces}>
              {FACES.map((face) => (
                <li key={face.src}>
                  <Image
                    src={face.src}
                    alt={face.alt}
                    width={36}
                    height={36}
                    className={styles.face}
                  />
                </li>
              ))}
            </ul>
            <p className={styles.socialText}>
              Барбершопы, салоны, клиники, студии и фитнес
              <br />
              <span>уже принимают записи через Bronly</span>
            </p>
          </motion.div>
        </motion.div>

        {/* ── Right: the orange plane ── */}
        <motion.div className={styles.panel} variants={panel} initial="hidden" animate="visible">
          <div className={styles.panelInner}>
            <div className={styles.shot}>
              <Image
                src="/images/audiences/barbershop.jpg"
                alt="Мастер принимает клиента по записи"
                fill
                priority
                sizes="(max-width: 1040px) 100vw, 46vw"
                className={styles.shotImage}
              />
            </div>

            <div className={styles.panelFoot}>
              <div className={styles.panelStat}>
                <span className={styles.panelValue}>24/7</span>
                <span className={styles.panelLabel}>запись без администратора</span>
              </div>
              <div className={styles.panelDivider} aria-hidden="true" />
              <div className={styles.panelStat}>
                <span className={styles.panelValue}>0</span>
                <span className={styles.panelLabel}>приложений скачивать</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
