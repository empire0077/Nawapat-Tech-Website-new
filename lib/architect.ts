import type { Language } from '@/i18n/dictionaries';

/*
 * Content of the /architect page in both languages.
 * Optional fields (institution, year, org, venue, href) render only when filled in,
 * so missing facts never show as blanks.
 */

type Text = Record<Language, string>;

/** year: graduation year, Gregorian for English and Buddhist era for Thai. */
export type Credential = { degree: Text; institution?: Text; year?: Text };

export type Transformation = {
  title: string;
  /** Plain-language explanation of the title's jargon. */
  plain: Text;
  scope: Text;
  /** The measured outcome; set in large figures. */
  result: Text;
  resultNote?: Text;
  org?: Text;
  year?: string;
  /** Shown as a badge on the home-page showcase. Defaults to deployed. */
  status?: 'deployed' | 'development';
  /** Public demo of the system, linked from the showcase and the /architect table. */
  demo?: string;
};

export type Publication = {
  kind: 'book' | 'article';
  title: string;
  /** Language of the title, for screen readers and line breaking. */
  titleLang: Language;
  /** Translation or one-line summary in each language. */
  summary?: Text;
  venue?: string;
  year?: string;
  href?: string;
};

/** URL anchor for a programme row on /architect, e.g. 'rpa-center-of-excellence'. */
export function projectId(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export const architect = {
  name: { en: 'Dr. Nawapat Thamchob', th: 'ดร. นวภัทร์ ธรรมชอบ' } as Text,
  role: {
    en: 'Senior Enterprise Architect & AI Strategist',
    th: 'สถาปนิกองค์กรอาวุโส และนักวางกลยุทธ์ AI',
  } as Text,
  thesis: {
    en: 'Connecting technology, business and communication to build enterprise digital ecosystems.',
    th: 'เชื่อมโยงมิติของเทคโนโลยี ธุรกิจ และการสื่อสาร เพื่อสถาปนาระบบนิเวศดิจิทัลระดับองค์กร',
  } as Text,
  proof: {
    en: ['50+ AI cohorts taught', '40+ automation cohorts', '20+ automated processes'],
    th: ['อบรมด้าน AI มากกว่า 50 รุ่น', 'ด้าน Automation มากกว่า 40 รุ่น', 'ระบบอัตโนมัติมากกว่า 20 ระบบ'],
  } as Record<Language, string[]>,

  credentials: [
    {
      degree: { en: 'Ph.D. in Communication Arts', th: 'ปริญญาเอก นิเทศศาสตร์' },
      institution: { en: 'Dhurakij Pundit University', th: 'มหาวิทยาลัยธุรกิจบัณฑิตย์' },
      year: { en: '2019', th: '2562' },
    },
    {
      degree: { en: 'MBA in International Marketing', th: 'บริหารธุรกิจมหาบัณฑิต สาขาการตลาดระหว่างประเทศ' },
      institution: { en: 'Stamford International University', th: 'มหาวิทยาลัยนานาชาติแสตมฟอร์ด' },
      year: { en: '2007', th: '2550' },
    },
    {
      degree: { en: 'B.B.A. in Computer & Finance', th: 'บริหารธุรกิจบัณฑิต สาขาคอมพิวเตอร์และการเงิน' },
      institution: { en: 'Dhurakij Pundit University', th: 'มหาวิทยาลัยธุรกิจบัณฑิตย์' },
      year: { en: '1997', th: '2540' },
    },
  ] as Credential[],

  transformations: [
    {
      title: 'RPA Center of Excellence',
      plain: { en: 'Robotic process automation programme', th: 'ศูนย์กลางระบบอัตโนมัติด้วยซอฟต์แวร์โรบอต' },
      scope: {
        en: 'Drew up the automation master plan and built more than 20 automated processes.',
        th: 'วางแผนแม่บทและสร้างระบบอัตโนมัติกว่า 20 ระบบ',
      },
      result: { en: '300+ hrs', th: '300+ ชม.' },
      resultNote: { en: 'of manual work removed each year', th: 'ภาระงานที่ลดลงต่อปี' },
    },
    {
      title: 'Competency 360 System',
      plain: { en: '360° staff competency assessment', th: 'ระบบประเมินสมรรถนะบุคลากรแบบ 360 องศา' },
      scope: {
        en: 'Built a fully digital organisational competency assessment.',
        th: 'พัฒนาระบบประเมินสมรรถนะองค์กรแบบดิจิทัล 100%',
      },
      result: { en: '2 wks → 2 days', th: '2 สัปดาห์ → 2 วัน' },
      resultNote: { en: 'assessment cycle time', th: 'ระยะเวลารอบการประเมิน' },
    },
    {
      title: 'SCADA & SAP Automation',
      plain: { en: 'Industrial control data connected to ERP', th: 'เชื่อมข้อมูลระบบควบคุมอุตสาหกรรมเข้ากับ ERP' },
      scope: {
        en: 'Architected automated SCADA data pipelines and an integrated SAP system.',
        th: 'วางสถาปัตยกรรมท่อส่งข้อมูล SCADA อัตโนมัติและระบบ SAP แบบบูรณาการ',
      },
      result: { en: 'Integrated', th: 'บูรณาการ' },
      resultNote: { en: 'operational and enterprise data', th: 'ข้อมูลปฏิบัติการกับข้อมูลองค์กร' },
    },
    {
      title: 'AI Prompt Hub',
      plain: { en: 'Shared library of AI prompts', th: 'คลังคำสั่ง AI ที่ใช้ร่วมกันทั้งองค์กร' },
      scope: {
        en: 'Built a central platform for the organisation’s prompt knowledge.',
        th: 'พัฒนาแพลตฟอร์มคลังองค์ความรู้ Prompt ส่วนกลางระดับองค์กร',
      },
      result: { en: 'Org-wide', th: 'ทั้งองค์กร' },
      resultNote: { en: 'one central prompt library', th: 'คลัง Prompt กลางแห่งเดียว' },
      demo: 'https://prompthub.nawapat.tech',
    },
    {
      title: 'AI Readiness Assessment Platform',
      plain: {
        en: 'Measures how ready each public-sector employee is to work with AI',
        th: 'ประเมินความพร้อมด้าน AI ของบุคลากรภาครัฐรายบุคคล',
      },
      scope: {
        en: 'Designed a multi-agency assessment platform with scenario-based questions, repeat measurement and personal reports; the first rollout covers about 3,500 staff.',
        th: 'ออกแบบแพลตฟอร์มประเมินที่รองรับหลายหน่วยงาน ใช้ข้อสอบสถานการณ์จำลอง วัดซ้ำได้ และมีรายงานรายบุคคล รอบแรกครอบคลุมบุคลากรราว 3,500 คน',
      },
      result: { en: 'L1–L5', th: 'L1–L5' },
      resultNote: { en: 'individual readiness levels · in development', th: 'ระดับความพร้อมรายบุคคล · กำลังพัฒนา' },
      status: 'development',
      demo: 'https://aiready.nawapat.tech',
    },
  ] as Transformation[],

  /** Projects featured on the home-page showcase, in display order (titles from transformations). */
  showcase: [
    'AI Readiness Assessment Platform',
    'Competency 360 System',
    'RPA Center of Excellence',
    'AI Prompt Hub',
  ],

  publications: [
    {
      kind: 'book',
      title: 'The Practical Guide to Building AI within Business Process',
      titleLang: 'en',
      summary: { en: 'Applying the 5-dimension framework', th: 'ประยุกต์ใช้กรอบการทำงาน 5 มิติ' },
      href: '/frameworks/5-dimension',
    },
    {
      kind: 'article',
      title: 'การเปลี่ยนเป็นทำงานแบบดิจิทัลด้วยเทคโนโลยี RPA',
      titleLang: 'th',
      summary: { en: 'Moving to digital work with RPA technology', th: 'การเปลี่ยนผ่านสู่การทำงานแบบดิจิทัลด้วย RPA' },
      venue: 'PEACON & Innovation',
    },
    {
      kind: 'article',
      // U+2011 non-breaking hyphen keeps "K‑Means" on one line.
      title: 'Determining Distribution Centers Locations Using Weighted K\u2011Means Clustering',
      titleLang: 'en',
      summary: { en: 'Locating distribution centres with clustering', th: 'การหาตำแหน่งศูนย์กระจายสินค้าด้วยการจัดกลุ่มข้อมูล' },
    },
  ] as Publication[],

  courses: {
    ai: '50+',
    automation: '40+',
  },
};

export const architectText = {
  en: {
    book: 'Book a call',
    email: 'Email',
    credentials: 'Education',
    transformations: 'Enterprise transformations',
    transformationsIntro: 'Selected programmes, with the outcome each one delivered.',
    colInitiative: 'Initiative',
    colScope: 'What was built',
    colResult: 'Result',
    demo: 'Try the live demo',
    newTab: '(opens in a new tab)',
    publications: 'Thought leadership & publications',
    publicationsIntro: 'Writing on applied AI, automation and enterprise analytics.',
    kind: { book: 'Book', article: 'Research article' },
    read: 'Read the framework',
    courses: 'Advanced specialised courses',
    coursesBody:
      'Designs and teaches advanced courses that build AI and automation capability in organisations across Thailand.',
    aiCohorts: 'AI cohorts',
    automationCohorts: 'automation cohorts',
    ctaTitle: 'Have a transformation in mind?',
    ctaBody: 'Book a conversation to walk through your architecture and where AI fits.',
  },
  th: {
    book: 'นัดเวลาคุย',
    email: 'ส่งอีเมล',
    credentials: 'การศึกษา',
    transformations: 'ผลงานการเปลี่ยนผ่านองค์กร',
    transformationsIntro: 'โครงการที่คัดมา พร้อมผลลัพธ์ที่แต่ละโครงการสร้างได้',
    colInitiative: 'โครงการ',
    colScope: 'สิ่งที่สร้าง',
    colResult: 'ผลลัพธ์',
    demo: 'ลองใช้งานตัวอย่างจริง',
    newTab: '(เปิดในแท็บใหม่)',
    publications: 'ผลงานเขียนและงานวิจัย',
    publicationsIntro: 'งานเขียนด้าน AI ประยุกต์ ระบบอัตโนมัติ และการวิเคราะห์ข้อมูลองค์กร',
    kind: { book: 'หนังสือ', article: 'บทความวิจัย' },
    read: 'อ่านกรอบการทำงาน',
    courses: 'หลักสูตรเฉพาะทางขั้นสูง',
    coursesBody:
      'ผู้ออกแบบและบรรยายหลักสูตรเฉพาะทางขั้นสูงด้าน Artificial Intelligence และ Automation ขับเคลื่อนศักยภาพบุคลากรระดับประเทศ',
    aiCohorts: 'รุ่น ด้าน AI',
    automationCohorts: 'รุ่น ด้าน Automation',
    ctaTitle: 'มีโจทย์การเปลี่ยนผ่านในองค์กรอยู่ไหม?',
    ctaBody: 'นัดเวลาคุยเพื่อไล่ดูสถาปัตยกรรมขององค์กรคุณ และจุดที่ AI ช่วยได้',
  },
} as const;
