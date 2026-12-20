import type { Lang } from './ui';

// The Japanese and Korean entities are separate companies. These details match
// what class.koikoi.one's legal pages and alphaevolution.club already publish; change
// them there too if they ever change here.
export const email = 'contact@premori.net';

interface Row {
  label: string;
  /** A list is joined with spaces, and lines break between its parts first. */
  value: string | string[];
  /** Set when the value is written in another language than the page. */
  lang?: Lang;
  /** English name shown before the original-script name, when supplied. */
  englishName?: string;
}

interface Entity {
  heading: string;
  rows: Row[];
}

const JP_NAME = '株式会社プレモリ';
const JP_ADDRESS = ['〒160-0022', '東京都新宿区新宿二丁目13番10号', '武蔵野ビル5階'];
const KR_NAME = '주식회사 프레모리';
const KR_ADDRESS = ['서울특별시 강남구 논현로157길 15,', '3층 301-117호(신사동)'];
const JP_CORP_NO = '6011101106200';
const KR_REG_NO = '448-81-04056';

export const entities: Record<Lang, Entity[]> = {
  ko: [
    {
      heading: '일본 법인',
      rows: [
        { label: '회사명', value: JP_NAME, lang: 'ja' },
        { label: '대표자', value: '황규하' },
        { label: '법인번호', value: JP_CORP_NO },
        { label: '주소', value: JP_ADDRESS, lang: 'ja' },
      ],
    },
    {
      heading: '한국 법인',
      rows: [
        { label: '회사명', value: KR_NAME },
        { label: '대표자', value: '황규하' },
        { label: '사업자등록번호', value: KR_REG_NO },
        { label: '주소', value: KR_ADDRESS },
      ],
    },
  ],
  ja: [
    {
      heading: '日本法人',
      rows: [
        { label: '会社名', value: JP_NAME },
        { label: '代表者', value: 'ファン ギュハ' },
        { label: '法人番号', value: JP_CORP_NO },
        { label: '所在地', value: JP_ADDRESS },
      ],
    },
    {
      heading: '韓国法人',
      rows: [
        { label: '会社名', value: KR_NAME, lang: 'ko' },
        { label: '代表者', value: 'ファン ギュハ' },
        { label: '事業者登録番号', value: KR_REG_NO },
        { label: '所在地', value: KR_ADDRESS, lang: 'ko' },
      ],
    },
  ],
  en: [
    {
      heading: 'Japanese company',
      rows: [
        { label: 'Company name', englishName: 'Premori Inc.', value: JP_NAME, lang: 'ja' },
        { label: 'Representative', value: 'Kyuha Hwang' },
        { label: 'Corporate number', value: JP_CORP_NO },
        { label: 'Address', value: ['5F Musashino Bldg.,', '2-13-10 Shinjuku, Shinjuku-ku,', 'Tokyo 160-0022, Japan'] },
      ],
    },
    {
      heading: 'Korean company',
      rows: [
        { label: 'Company name', englishName: 'Premori Inc.', value: KR_NAME, lang: 'ko' },
        { label: 'Representative', value: 'Kyuha Hwang' },
        { label: 'Business registration no.', value: KR_REG_NO },
        { label: 'Address', value: ['Unit 301-117, 3F,', '15 Nonhyeon-ro 157-gil,', 'Gangnam-gu, Seoul,', 'Republic of Korea'] },
      ],
    },
  ],
};
