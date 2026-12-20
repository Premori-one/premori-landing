// Interface wording shared by the header, sections and footer, per language.
// Page copy (headline, service descriptions, bios) lives in src/pages.
export type Lang = 'ko' | 'ja' | 'en';

export const localeLabels: Record<Lang, { full: string; short: string }> = {
  ko: { full: '한국어', short: 'KO' },
  ja: { full: '日本語', short: 'JA' },
  en: { full: 'English', short: 'EN' },
};

export const ui = {
  ko: {
    menu: '메뉴',
    language: '언어',
    nav: { services: '서비스', company: '회사 정보', team: '팀', contact: '문의' },
    ctaContact: '문의하기',
    ctaServices: '서비스 보기',
    live: '운영 중',
    coming: '준비 중',
    visit: '사이트 보기',
    emailLabel: '문의',
    contactLine: '제휴나 취재, 그 밖의 문의는 메일로 보내 주세요.',
  },
  ja: {
    menu: 'メニュー',
    language: '言語',
    nav: { services: 'サービス', company: '会社概要', team: 'チーム', contact: 'お問い合わせ' },
    ctaContact: 'お問い合わせ',
    ctaServices: 'サービスを見る',
    live: '運営中',
    coming: '準備中',
    visit: 'サイトを見る',
    emailLabel: '連絡先',
    contactLine: '提携・取材・その他のお問い合わせは、メールでご連絡ください。',
  },
  en: {
    menu: 'Menu',
    language: 'Language',
    nav: { services: 'Services', company: 'Company', team: 'Team', contact: 'Contact' },
    ctaContact: 'Contact us',
    ctaServices: 'Our services',
    live: 'Live',
    coming: 'Coming soon',
    visit: 'Visit site',
    emailLabel: 'Contact',
    contactLine: 'For partnerships, press, or anything else, send us an email.',
  },
} as const;

export const sectionIds = ['services', 'company', 'team', 'contact'] as const;
