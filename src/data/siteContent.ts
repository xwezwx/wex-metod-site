import type { EncoderId } from '../utils/showcaseLogic';

export const SITE_CONFIG = {
  version: '1.0.4',
  downloadUrl: 'https://github.com/xwezwx/wex-metod-site/releases/download/v1.0.4/Wex.Metod.exe',
  telegramUrl: 'https://t.me/WexXStudio',
  telegramHandle: 't.me/WexXStudio',
  logoSrc: '/assets/aistudio/logo_a57b667f.png',
  previewSrc: '/assets/aistudio/edit-preview_c027019c.jpg',
};

export const NAV_ITEMS = [
  { href: '#showcase', id: 'showcase', label: 'Обзор' },
  { href: '#how', id: 'how', label: 'Процесс' },
  { href: '#features', id: 'features', label: 'Возможности' },
  { href: '#faq', id: 'faq', label: 'Вопросы' },
] as const;

export const SPEC_ITEMS = [
  { label: 'Разрешение', value: '1080p / 1440p / 4K' },
  { label: 'Частота кадров', value: 'Оригинал / 60 / 120 FPS' },
  { label: 'Битрейт', value: '15–200 Мбит/с' },
  { label: 'Обработка', value: 'Локально на ПК' },
] as const;

export interface EncoderOption {
  id: EncoderId;
  name: string;
  selectLabel: string;
  note: string;
}

export const ENCODER_OPTIONS: EncoderOption[] = [
  {
    id: 'cpu',
    name: 'Процессор CPU (Лучший вариант)',
    selectLabel: 'Процессор CPU (Лучший вариант)',
    note: 'Максимальная чёткость на выходе',
  },
  {
    id: 'amd',
    name: 'Видеокарта AMD',
    selectLabel: 'Видеокарта AMD',
    note: 'Быстрая обработка на GPU AMD',
  },
  {
    id: 'nvidia',
    name: 'Видеокарта NVIDIA',
    selectLabel: 'Видеокарта NVIDIA',
    note: 'Быстрая обработка на GPU NVIDIA',
  },
  {
    id: 'amd_intel',
    name: 'Видеокарта AMD/Intel',
    selectLabel: 'Видеокарта AMD/Intel',
    note: 'Быстрая обработка на GPU AMD / Intel',
  },
];

export const WORKFLOW_STEPS = [
  {
    index: '01',
    title: 'Добавь видео',
    description:
      'Перетащи файл в окно или выбери с диска. Можно добавить сразу несколько роликов — они обработаются по очереди.',
  },
  {
    index: '02',
    title: 'Выбери настройки под исходник',
    description:
      'Ставь параметры не выше исходного файла: 35 Мбит/с хватит почти всегда, а 60/120 FPS и 50+ Мбит/с нужны только если исходник не ниже.',
  },
  {
    index: '03',
    title: 'Запусти обработку',
    description:
      'Готовый ролик сохранится рядом с исходником или в выбранной папке сохранения.',
  },
  {
    index: '04',
    title: 'Загрузи в TikTok Studio',
    description:
      'Выбери «Кто может видеть эту публикацию» → Только я, дождись проверки качества после обработки и затем опубликуй.',
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
  hasTelegramLink?: boolean;
  defaultOpen?: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Это бесплатно и без ограничений?',
    answer:
      'Да. Нет подписок, водяных знаков, дневных лимитов и скрытых платных функций.',
    defaultOpen: true,
  },
  {
    question: 'Почему важно загружать с компьютера, а не с телефона?',
    answer:
      'Мобильное приложение TikTok пережимает видео ещё до отправки на сервер. Через TikTok Studio в браузере на ПК подготовленный файл проходит без повторного сжатия.',
  },
  {
    question: 'Windows Defender показывает предупреждение при запуске. Это нормально?',
    answer:
      'Да, так система реагирует на независимые программы без платного сертификата издателя. Нажми «Подробнее», а затем «Выполнить в любом случае».',
  },
  {
    question: 'Где брать обновления и куда писать при ошибках?',
    answer: 'Все свежие версии, заметки по настройке под TikTok и помощь доступны в нашем Telegram.',
    hasTelegramLink: true,
  },
];
