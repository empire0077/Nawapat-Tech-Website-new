import type { Language } from '@/i18n/dictionaries';
import { CONTACT_EMAIL } from './contact';
import { CONSENT_KEY } from './analytics';

/*
 * Privacy policy text for /privacy and /th/privacy.
 * When what the site collects changes (a new tracker, a form, a new provider),
 * update this file and the lastUpdated date.
 */

export type PrivacyBlock = { heading: string; paragraphs?: string[]; items?: string[] };

/** '|' in title marks where a line may break (Thai has no spaces between words). */
type PrivacyText = { title: string; lastUpdated: string; intro: string; sections: PrivacyBlock[]; cookieButton: string };

export const privacy: Record<Language, PrivacyText> = {
  en: {
    title: 'Privacy Policy',
    lastUpdated: 'Last updated 25 December 2026',
    intro:
      'This policy explains what personal data nawapat.tech collects, why it is collected, who processes it, and the rights you have under Thailand’s Personal Data Protection Act B.E. 2562 (2019) (PDPA).',
    cookieButton: 'Open cookie settings',
    sections: [
      {
        heading: 'Who is responsible',
        paragraphs: [
          `Dr. Nawapat Thamchob runs this website and is the data controller for the personal data described here. You can reach him at ${CONTACT_EMAIL}.`,
        ],
      },
      {
        heading: 'What is collected and why',
        items: [
          'Visitor statistics without cookies (Vercel Web Analytics): the pages you view, the site that referred you, your country, and your device type, browser and operating system. The figures are aggregated, no cookies are set, and they are not used to identify you. Legal basis: legitimate interest in understanding how the site is used.',
          'Google Analytics 4, only if you accept: Google Analytics sets cookies (_ga and _ga_*) and records the pages you view, time on page, scrolling, clicks on the booking and email links, your approximate location, your device and browser, and a random identifier. Legal basis: your consent. Nothing is sent to Google Analytics if you decline or make no choice.',
          `Your cookie choice: stored in your own browser (localStorage key "${CONSENT_KEY}") so the banner does not ask again. It is not sent to this site.`,
          'Emails you send: your name, email address and whatever you write. Used to reply and to discuss the work you ask about. Legal basis: steps taken at your request before any agreement, and legitimate interest in answering enquiries.',
          'Booking a call: the booking page is run by Google Calendar. The name, email address, time and notes you enter go to Google and to Dr. Nawapat so the meeting can be arranged, and may include a Google Meet link.',
          'Hosting: the site is hosted by Vercel Inc., which may record technical data such as IP address, browser and request time to deliver the site and keep it secure.',
        ],
      },
      {
        heading: 'Service providers and transfers abroad',
        paragraphs: [
          'Vercel Inc. (hosting and cookie-free statistics) and Google LLC (Google Analytics and Google Calendar) process data on this site’s behalf. Both may store data on servers outside Thailand, under their own safeguards for international transfers. Their policies: vercel.com/legal/privacy-policy and policies.google.com/privacy.',
        ],
      },
      {
        heading: 'What this site does not do',
        items: [
          'It does not sell or rent personal data.',
          'It does not show advertising or use your data to target ads.',
          'It does not have accounts, sign-in or forms that collect data on the site itself.',
        ],
      },
      {
        heading: 'How long data is kept',
        items: [
          'Emails: as long as needed to answer you and carry out any work agreed, then deleted when no longer needed or when you ask.',
          'Google Analytics: user-level and event-level data is kept for 2 months, the shortest period Google Analytics allows, then deleted by Google. Totals in standard reports (such as page views per day) are not tied to individual visitors.',
          'Cookie-free statistics: as aggregated figures under Vercel’s retention rules.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: ['Under the PDPA you may:'],
        items: [
          'ask for access to, or a copy of, your personal data;',
          'ask for it to be corrected, deleted, or its use restricted;',
          'object to processing based on legitimate interest;',
          'ask for your data in a portable format where the law allows;',
          'withdraw consent to Google Analytics at any time with the “Cookie settings” link at the bottom of every page (this does not affect processing that happened before);',
          'complain to the Office of the Personal Data Protection Committee (PDPC), pdpc.or.th.',
        ],
      },
      {
        heading: 'How to make a request',
        paragraphs: [
          `Email ${CONTACT_EMAIL} and say which right you want to use. You will get a reply within 30 days.`,
        ],
      },
      {
        heading: 'Security',
        paragraphs: ['Every page is served over HTTPS. Access to the accounts that hold this data is limited to Dr. Nawapat.'],
      },
      {
        heading: 'Changes to this policy',
        paragraphs: ['When this policy changes, the new version is published on this page with a new date at the top.'],
      },
    ],
  },
  th: {
    title: 'นโยบาย|ความเป็นส่วนตัว',
    lastUpdated: 'ปรับปรุงล่าสุด 25 ธันวาคม 2569',
    intro:
      'นโยบายนี้อธิบายว่า nawapat.tech เก็บข้อมูลส่วนบุคคลอะไร เพื่ออะไร ใครเป็นผู้ประมวลผล และสิทธิของคุณตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)',
    cookieButton: 'เปิดการตั้งค่าคุกกี้',
    sections: [
      {
        heading: 'ผู้ควบคุมข้อมูล',
        paragraphs: [
          `ดร. นวภัทร์ ธรรมชอบ เป็นผู้ดูแลเว็บไซต์นี้และเป็นผู้ควบคุมข้อมูลส่วนบุคคลตามที่ระบุในนโยบายนี้ ติดต่อได้ที่ ${CONTACT_EMAIL}`,
        ],
      },
      {
        heading: 'ข้อมูลที่เก็บและวัตถุประสงค์',
        items: [
          'สถิติผู้เข้าชมแบบไม่ใช้คุกกี้ (Vercel Web Analytics): หน้าที่คุณเปิด เว็บที่พาคุณมา ประเทศ ประเภทอุปกรณ์ เบราว์เซอร์ และระบบปฏิบัติการ เป็นตัวเลขรวม ไม่ใช้คุกกี้ และไม่ใช้ระบุตัวคุณ ฐานทางกฎหมาย: ประโยชน์โดยชอบด้วยกฎหมายในการทำความเข้าใจการใช้งานเว็บไซต์',
          'Google Analytics 4 เฉพาะเมื่อคุณกดยอมรับ: Google Analytics จะตั้งคุกกี้ (_ga และ _ga_*) และบันทึกหน้าที่คุณเปิด ระยะเวลาที่อยู่ในหน้า การเลื่อนหน้า การคลิกลิงก์นัดเวลาคุยและอีเมล ตำแหน่งโดยประมาณ อุปกรณ์และเบราว์เซอร์ และรหัสสุ่ม ฐานทางกฎหมาย: ความยินยอมของคุณ หากคุณไม่ยอมรับหรือยังไม่ได้เลือก จะไม่มีข้อมูลส่งไปยัง Google Analytics',
          `ตัวเลือกเรื่องคุกกี้ของคุณ: เก็บไว้ในเบราว์เซอร์ของคุณเอง (localStorage ชื่อ "${CONSENT_KEY}") เพื่อไม่ให้ถามซ้ำ และไม่ได้ส่งมายังเว็บไซต์`,
          'อีเมลที่คุณส่งมา: ชื่อ ที่อยู่อีเมล และเนื้อหาที่คุณเขียน ใช้เพื่อตอบกลับและหารือเรื่องที่คุณสอบถาม ฐานทางกฎหมาย: การดำเนินการตามคำขอของคุณก่อนเข้าทำสัญญา และประโยชน์โดยชอบด้วยกฎหมายในการตอบคำถาม',
          'การนัดเวลาคุย: หน้านัดหมายให้บริการโดย Google Calendar ชื่อ อีเมล เวลา และหมายเหตุที่คุณกรอกจะส่งไปยัง Google และ ดร. นวภัทร์ เพื่อจัดการนัดหมาย และอาจมีลิงก์ Google Meet',
          'การโฮสต์เว็บไซต์: เว็บไซต์โฮสต์โดย Vercel Inc. ซึ่งอาจบันทึกข้อมูลทางเทคนิค เช่น IP address เบราว์เซอร์ และเวลาที่เข้าใช้ เพื่อให้บริการเว็บไซต์และรักษาความปลอดภัย',
        ],
      },
      {
        heading: 'ผู้ให้บริการและการส่งข้อมูลไปต่างประเทศ',
        paragraphs: [
          'Vercel Inc. (โฮสต์เว็บไซต์และสถิติแบบไม่ใช้คุกกี้) และ Google LLC (Google Analytics และ Google Calendar) ประมวลผลข้อมูลแทนเว็บไซต์นี้ ทั้งสองรายอาจเก็บข้อมูลบนเซิร์ฟเวอร์นอกประเทศไทย ภายใต้มาตรการคุ้มครองการส่งข้อมูลระหว่างประเทศของแต่ละราย อ่านนโยบายได้ที่ vercel.com/legal/privacy-policy และ policies.google.com/privacy',
        ],
      },
      {
        heading: 'สิ่งที่เว็บไซต์นี้ไม่ทำ',
        items: [
          'ไม่ขายหรือให้เช่าข้อมูลส่วนบุคคล',
          'ไม่แสดงโฆษณา และไม่ใช้ข้อมูลของคุณเพื่อยิงโฆษณา',
          'ไม่มีระบบสมาชิก การล็อกอิน หรือแบบฟอร์มเก็บข้อมูลบนเว็บไซต์',
        ],
      },
      {
        heading: 'ระยะเวลาการเก็บข้อมูล',
        items: [
          'อีเมล: เก็บเท่าที่จำเป็นเพื่อตอบกลับและดำเนินงานที่ตกลงกัน แล้วลบเมื่อไม่จำเป็นหรือเมื่อคุณขอ',
          'Google Analytics: ข้อมูลระดับผู้ใช้และระดับเหตุการณ์เก็บไว้ 2 เดือน ซึ่งเป็นระยะสั้นที่สุดที่ Google Analytics ให้ตั้งได้ หลังจากนั้น Google จะลบข้อมูล ส่วนยอดรวมในรายงานมาตรฐาน (เช่น จำนวนการเปิดหน้าต่อวัน) ไม่ผูกกับผู้เข้าชมรายบุคคล',
          'สถิติแบบไม่ใช้คุกกี้: เก็บเป็นตัวเลขรวมตามเงื่อนไขของ Vercel',
        ],
      },
      {
        heading: 'สิทธิของคุณ',
        paragraphs: ['ตาม PDPA คุณมีสิทธิ:'],
        items: [
          'ขอเข้าถึงหรือขอสำเนาข้อมูลส่วนบุคคลของคุณ',
          'ขอแก้ไข ลบ หรือระงับการใช้ข้อมูล',
          'คัดค้านการประมวลผลที่อาศัยประโยชน์โดยชอบด้วยกฎหมาย',
          'ขอรับข้อมูลในรูปแบบที่นำไปใช้ต่อได้ ในกรณีที่กฎหมายกำหนด',
          'ถอนความยินยอมสำหรับ Google Analytics ได้ทุกเมื่อผ่านลิงก์ “ตั้งค่าคุกกี้” ท้ายทุกหน้า (ไม่กระทบการประมวลผลที่เกิดขึ้นก่อนหน้า)',
          'ร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส.) pdpc.or.th',
        ],
      },
      {
        heading: 'วิธียื่นคำขอ',
        paragraphs: [`ส่งอีเมลมาที่ ${CONTACT_EMAIL} พร้อมระบุสิทธิที่ต้องการใช้ คุณจะได้รับคำตอบภายใน 30 วัน`],
      },
      {
        heading: 'ความปลอดภัย',
        paragraphs: ['ทุกหน้าของเว็บไซต์ใช้ HTTPS และสิทธิเข้าถึงบัญชีที่เก็บข้อมูลเหล่านี้จำกัดเฉพาะ ดร. นวภัทร์'],
      },
      {
        heading: 'การเปลี่ยนแปลงนโยบาย',
        paragraphs: ['เมื่อมีการเปลี่ยนแปลง นโยบายฉบับใหม่จะเผยแพร่ที่หน้านี้พร้อมวันที่ปรับปรุงด้านบน'],
      },
    ],
  },
};
