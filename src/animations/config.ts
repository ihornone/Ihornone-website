/**
 * Єдиний центр конфігурації анімацій сайту («мова руху» в стилі Apple).
 * Змінюйте тривалості, зсуви, easing чи stagger тут — вони оновляться по всьому проєкту.
 */

export const DURATIONS = {
  /** Мікроінтеракції: hover, tap, дрібні переходи (0.2с) */
  micro: 0.2,
  /** Швидка поява компактних елементів і переходів сторінок (0.4с) */
  fast: 0.4,
  /** Базова поява секцій, заголовків, карток (0.7с) */
  base: 0.7,
  /** Повільна, акцентована поява головних візуалів (0.85с) */
  slow: 0.85,
} as const

export const EASING = {
  /** Основна крива в стилі Apple: швидкий старт, довге м'яке гальмування */
  apple: [0.22, 1, 0.36, 1] as const,
  /** Спокійна крива для виходу елементів */
  exit: [0.4, 0, 1, 1] as const,
} as const

export const STAGGER = {
  /** Послівна поява заголовка (0.06с) */
  words: 0.06,
  /** Сітки карток і списки (0.08с) */
  fast: 0.08,
  /** Послідовність елементів у Hero та секціях (0.12с) */
  base: 0.12,
  /** Повільніший акцентний каскад (0.15с) */
  slow: 0.15,
} as const

/** Початкова затримка перед появою першої дитини у stagger-контейнері */
export const DELAY_CHILDREN = 0.1

export const DISTANCES = {
  /** Легкий зсув для переходів сторінок та дрібних елементів */
  sm: 14,
  /** Стандартний зсув для появи блоків при скролі (32px) */
  md: 32,
  /** Зсув для слайдів збоку (slideLeft / slideRight) */
  lg: 36,
} as const

export const SPRING = {
  /** М'яка пружина без відскоку для плавних переходів */
  gentle: {
    type: 'spring' as const,
    stiffness: 240,
    damping: 30,
    mass: 0.9,
  },
  /** Чітка пружина для індикатора активного пункту меню (layoutId) */
  indicator: {
    type: 'spring' as const,
    stiffness: 380,
    damping: 34,
  },
  /** Плавне згладжування прогрес-бару скролу */
  progress: {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  },
} as const

export const VIEWPORT = {
  /** Стандартний тригер появи секцій при скролі */
  default: { once: true, amount: 0.2 } as const,
  /** Ранній тригер для високих секцій, щоб не чекати прокрутки великого блоку */
  eager: { once: true, amount: 0.1 } as const,
} as const

export const INTERACTIONS = {
  buttonHover: { scale: 1.03 },
  buttonTap: { scale: 0.97 },
  cardHover: { y: -4 },
  transition: {
    duration: DURATIONS.micro,
    ease: EASING.apple,
  },
} as const
