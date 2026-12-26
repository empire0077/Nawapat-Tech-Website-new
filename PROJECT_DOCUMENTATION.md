# เอกสารสถาปัตยกรรมและคู่มือการพัฒนาเว็บไซต์ Nawapat Tech (`nawapat.tech`)

> เอกสารฉบับนี้จัดทำขึ้นจากการวิเคราะห์โค้ดเบสจริงทั้งหมดของโปรเจกต์ เพื่อใช้เป็น Reference หลักสำหรับการทำความเข้าใจแนวคิด การออกแบบ เทคโนโลยี โครงสร้างเนื้อหา และเป็นคู่มือในการดูแลรักษาและพัฒนาต่อยอดในอนาคต

---

## สารบัญ

1. [แนวคิดและสถาปัตยกรรมหลักของเว็บไซต์ (Website Concept)](#1-แนวคิดและสถาปัตยกรรมหลักของเว็บไซต์-website-concept)
2. [เทคโนโลยีและโครงสร้างระบบที่ใช้ (Technology Stack & Architecture)](#2-เทคโนโลยีและโครงสร้างระบบที่ใช้-technology-stack--architecture)
3. [Design System Template: โทนสี, ตัวอักษร, เลย์เอาต์, แอนิเมชัน และไอคอน](#3-design-system-template-โทนสี-ตัวอักษร-เลย์เอาต์-แอนิเมชัน-และไอคอน)
4. [โครงสร้างและเนื้อหาในแต่ละหน้า (Site Map & Page-by-Page Breakdown)](#4-โครงสร้างและเนื้อหาในแต่ละหน้า-site-map--page-by-page-breakdown)
5. [ข้อควรรู้ Technical Debt และแนวทางการพัฒนาต่อในอนาคต (Future Development Guide)](#5-ข้อควรรู้-technical-debt-และแนวทางการพัฒนาต่อในอนาคต-future-development-guide)

---

## 1. แนวคิดและสถาปัตยกรรมหลักของเว็บไซต์ (Website Concept)

### 1.1 วิสัยทัศน์และการวางตำแหน่งแบรนด์ (Core Positioning)
เว็บไซต์ **Nawapat Tech (`https://nawapat.tech`)** เป็นแพลตฟอร์มองค์ความรู้และตัวตนเชิงวิชาชีพของ **Dr. Nawapat Thamchob (ดร. นวภัทร์ ธรรมชอบ)** ในฐานะ **Senior Enterprise Architect & AI Strategist**

แนวคิดหลักที่ขับเคลื่อนทุกหน้าของเว็บไซต์คือการเปลี่ยนผ่านกระบวนทัศน์ทางเทคโนโลยีองค์กร:
> **"Stop Building Rigid Tracks. Start Building Living Ecosystems."**
> *(หยุดฝืนรันอนาคต บนสถาปัตยกรรมของเมื่อวาน — รื้อโครงสร้างที่ตายตัวเพื่อสร้าง "ระบบนิเวศที่มีชีวิต" ที่คิดและขยายตัวได้เอง)*

### 1.2 จาก Landing Page สู่ "Expert Knowledge Network"
จุดเด่นทางสถาปัตยกรรมสารสนเทศ (Information Architecture) ของเว็บไซต์นี้คือ **ไม่ได้ออกแบบเป็นแค่ Portfolio หรือ Landing Page ทั่วไป** แต่ถูกวางโครงสร้างให้เป็น **Knowledge Network (โครงข่ายองค์ความรู้)** รูปแบบเดียวกับเว็บไซต์องค์กรวิชาชีพ สถาบันวิจัย และผู้เชี่ยวชาญระดับสากล โดยมี 3 เสาหลักดังนี้:

1. **Knowledge Tree 4 เลเยอร์ (27 โหนดความรู้ที่มี URL เฉพาะตัว):**
   - **Enterprise Architecture (6 โหนด):** รากฐานโครงสร้างองค์กร (Business → Application → Data → Technology → Security → AI Architecture)
   - **Strategic Frameworks (5 โหนด):** กรอบกลยุทธ์และแบบจำลองเฉพาะตัว (5-Dimension, Organizational Pyramid, Foresight, Enterprise AI Lifecycle, Enterprise Intelligence Model)
   - **Artificial Intelligence Layer (8 โหนด):** การประยุกต์ใช้ AI เชิงปฏิบัติการตั้งแต่ Generative AI, Agentic AI, AI Governance จนถึง AI ROI
   - **Digital Transformation Layer (8 โหนด):** การเปลี่ยนผ่านสู่ดิจิทัลในภาคส่วนจริง (Government, Utilities, Smart Grid, SCADA, Automation, Citizen Development, Data Platform, Change Management)

2. **Connected Knowledge Highway (การเชื่อมโยงเนื้อหาแบบต่อเนื่อง):**
   ทุกบทความถูกเชื่อมเข้าหากันเป็นเครือข่ายผ่าน 3 กลไก:
   - **Sequential Flow (`prevSlug` ↔ `nextSlug`):** ลำดับการอ่านต่อเนื่องข้ามโหนดและข้ามหมวดหมู่
   - **Cross-Reference (`relatedSlugs`):** โหนดอ้างอิงที่เกี่ยวข้องเชิงบริบทใน Sidebar
   - **Logical Interconnection Pipeline:** เส้นทางหลักที่แสดงบนหน้าแรก (`Business Architecture` → `AI Architecture` → `Enterprise AI` → `Agentic AI` → `AI Governance` → `Digital Transformation` → `Enterprise Systems`)

3. **Two-Way Semantic Graph (Schema.org JSON-LD):**
   ออกแบบให้ Search Engine และ AI Crawler เข้าใจความสัมพันธ์ระหว่าง "ผู้เชี่ยวชาญ" กับ "คลังความรู้" แบบสองทาง:
   - หน้าบทความทุกหน้าฝัง `TechArticle` Schema ที่ระบุ `author` และ `publisher` ชี้ไปยัง Entity กลาง `https://nawapat.tech/#person`
   - หน้าแรกฝัง `Person` Schema (`@id: "https://nawapat.tech/#person"`) ที่ชี้กลับไปยัง URL ของบทความทั้งหมดทั้ง 27 หน้า เพื่อสร้าง Entity Authority ที่แข็งแกร่ง

4. **Bilingual Experience (รองรับ 2 ภาษา EN / TH):**
   - สลับภาษาได้ทันทีฝั่ง Client ผ่าน React Context (`LanguageProvider`) โดยค่าเริ่มต้นคือภาษาอังกฤษ (`en`) และอัปเดต `<html lang="...">` อัตโนมัติเพื่อ Accessibility และ SEO

---

## 2. เทคโนโลยีและโครงสร้างระบบที่ใช้ (Technology Stack & Architecture)

### 2.1 Core Tech Stack

| หมวดหมู่ | เทคโนโลยี / แพ็กเกจ | เวอร์ชัน | บทบาทและเหตุผลที่เลือกใช้ |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | `15.1.12` | จัดการ Routing, Dynamic Static Params (`generateStaticParams`) และ Static Site Export (`output: 'export'`) |
| **UI Library** | React / React DOM | `19.0.0` | สร้าง Component UI แบบ Modular และจัดการ Client State |
| **Language** | TypeScript | `^5` | เพิ่ม Type Safety ให้โครงสร้างข้อมูลบทความ (`Article`, `ArticleSection`) และ Dictionary (`Language`) |
| **Styling** | Tailwind CSS + PostCSS | `^4` | Utility-first CSS (`@import "tailwindcss";`) ผ่าน `@tailwindcss/postcss` |
| **Class Utilities** | `clsx` + `tailwind-merge` | `^2.1.1` / `^3.6.0` | รวมและแก้ปัญหา Class ชนกันใน `lib/utils.ts` (`cn()`) |
| **Animation** | `motion` (Framer Motion) | `^12.42.2` | ทำ Scroll-triggered Reveal (`FadeIn`) และ Scroll-linked Parallax (`Parallax`) |
| **Icons** | `lucide-react` | `^1.23.0` | ชุดไอคอนเส้นเรขาคณิตแบบ Minimalist ที่คมชัดและน้ำหนักเบา |
| **Linting** | ESLint + `eslint-config-next` | `^9` / `15.1.12` | ตรวจสอบคุณภาพโค้ดและป้องกัน Error พื้นฐาน |

> **หมายเหตุเกี่ยวกับ Dependencies ที่ติดตั้งไว้แต่ยังไม่ได้ใช้งานในโค้ดปัจจุบัน:**
> ใน `package.json` มีแพ็กเกจเพิ่มเติมที่ติดมากับ Template ได้แก่ `@google/genai`, `firebase-tools`, `react-hook-form`, `@hookform/resolvers`, `class-variance-authority`, `tw-animate-css` ซึ่งปัจจุบันยังไม่มีการ import ใช้งาน หากไม่ได้วางแผนใช้ในเร็วๆ นี้สามารถพิจารณาทำความสะอาดเพื่อลดขนาด `node_modules` ได้

### 2.2 โครงสร้างโฟลเดอร์ของโปรเจกต์ (Directory Structure)

```text
/
├── app/
│   ├── layout.tsx                       # Root Layout (Metadata กลาง, LanguageProvider, Navbar, Footer)
│   ├── globals.css                      # Tailwind v4 entry และ CSS Variables
│   ├── page.tsx                         # หน้าแรก (/) + Person JSON-LD + 5 Sections
│   ├── not-found.tsx                    # หน้า 404 แบบ 2 ภาษา (EN/TH)
│   ├── architect/
│   │   └── page.tsx                     # หน้าประวัติและผลงาน (/architect)
│   ├── enterprise-architecture/
│   │   └── [slug]/page.tsx              # Dynamic Static Route สำหรับ 6 บทความ EA
│   ├── frameworks/
│   │   └── [slug]/page.tsx              # Dynamic Static Route สำหรับ 5 บทความ Frameworks
│   ├── ai/
│   │   └── [slug]/page.tsx              # Dynamic Static Route สำหรับ 8 บทความ AI
│   └── digital-transformation/
│       └── [slug]/page.tsx              # Dynamic Static Route สำหรับ 8 บทความ DX
├── components/
│   ├── Navbar.tsx                       # แถบนำทาง Fixed Top + ปุ่มสลับภาษา TH/EN
│   ├── Footer.tsx                       # ส่วนท้ายเว็บไซต์พร้อม Logo และ Copyright
│   ├── Logo.tsx                         # Custom SVG Brand Mark ตัว "N" เชิงสถาปัตยกรรม
│   ├── KnowledgeExplorer.tsx            # Interactive Knowledge Network (Layered View & Flow Pathway)
│   ├── ArticleView.tsx                  # Template กลางสำหรับแสดงผลบทความทั้ง 27 หน้า + TechArticle Schema
│   ├── FadeIn.tsx                       # Motion wrapper สำหรับแอนิเมชันเข้าสู่หน้าจอ
│   ├── Parallax.tsx                     # Motion wrapper สำหรับ Scroll Parallax
│   └── DataNodes.tsx                    # SVG Pattern Overlay + Scan animation (ใช้ในหน้า /architect)
├── i18n/
│   ├── LanguageContext.tsx              # React Context จัดการสถานะภาษา ('en' | 'th')
│   └── dictionaries.ts                  # คำแปลข้อความหน้าแรกและเมนูทั้ง EN/TH
├── lib/
│   ├── articles.ts                      # Single Source of Truth ของบทความทั้ง 27 โหนด + Schema Generators
│   └── utils.ts                         # Helper function `cn()`
├── hooks/
│   └── use-mobile.ts                    # Custom Hook ตรวจจับ Viewport มือถือ (< 768px)
├── public/
│   ├── architect_portrait.svg           # ภาพ Portrait แบบลายเส้นสถาปัตยกรรม (Vector SVG)
│   ├── icon.svg                         # Favicon / Brand Icon
│   ├── robots.txt                       # กฎ Crawler ชี้ไปที่ https://nawapat.tech/sitemap.xml
│   └── sitemap.xml                      # แผนผังเว็บไซต์ (ต้องอัปเดตโดเมนและเพิ่ม 27 บทความ)
├── next.config.ts                       # ตั้งค่า output: 'export', distDir, unoptimized images
├── package.json                         # Scripts และ Dependencies
├── tsconfig.json                        # ตั้งค่า TypeScript และ Path Alias (`@/*`)
└── metadata.json                        # ข้อมูลเมตาของแอปพลิเคชัน
```

### 2.3 สถาปัตยกรรมการ Build และ Deployment
- **Static Site Generation (SSG):** `next.config.ts` ตั้งค่า `output: 'export'` และ `images: { unoptimized: true }` ทำให้ทุกหน้า (รวม 27 หน้าบทความที่สร้างผ่าน `generateStaticParams()`) ถูก Pre-render เป็นไฟล์ HTML/CSS/JS แบบ Static 100%
- **Build Directory Isolation:** แยก `distDir` ระหว่าง Development (`.next-dev`) และ Production (`.next`) เพื่อป้องกันความขัดแย้งเมื่อรัน `next dev` พร้อมกับ `next build`
- **Build Script (`package.json`):**
  ```bash
  next build && mkdir -p dist && rm -rf dist/* && cp -r out/. dist/
  ```
  ผลลัพธ์พร้อม Deploy จะถูกสร้างไว้ทั้งในโฟลเดอร์ `out/` และคัดลอกไปที่ `dist/`
- **ข้อได้เปรียบ:** โหลดเร็วมาก (CDN-ready), ไม่มีค่าใช้จ่ายฝั่ง Server Compute, ปลอดภัยจากการโจมตีระดับ Server-side

---

## 3. Design System Template: โทนสี, ตัวอักษร, เลย์เอาต์, แอนิเมชัน และไอคอน

### 3.1 บุคลิกภาพการออกแบบ (Visual Aesthetic)
**"Architectural Minimalism & Technical Blueprint"** — เรียบหรู สะอาดตา เน้นพื้นที่สีขาว (High Whitespace), เส้นกริดพิมพ์เขียวจางๆ (`blueprint-grid`), เส้นขอบบาง (`border-gray-100`), และใช้ Monospace Label เพื่อสื่อถึงความแม่นยำทางวิศวกรรมและสถาปัตยกรรมระบบ

### 3.2 โทนสี (Color Palette Template)

#### A. สีหลักและสีแบรนด์ (Brand & Surface Colors)
> **ข้อควรทราบสำคัญ:** ในโค้ด JSX มีการเรียกใช้ Custom Color Token ได้แก่ `onyx`, `slate` (แบบไม่ระบุเฉด), และ `navy` แต่ใน `app/globals.css` ปัจจุบันยังไม่ได้ประกาศใน `@theme` (ดูวิธีแก้ไขในหัวข้อ 5.2) ค่าสีมาตรฐานที่ออกแบบไว้สำหรับระบบนี้คือ:

| ชื่อ Token / Class | ค่าสีแนะนำ (Hex) | การใช้งานในเว็บไซต์ |
| :--- | :--- | :--- |
| **Pure Canvas** (`bg-white`) | `#FFFFFF` | พื้นหลังหลักของหน้าเว็บ, การ์ดเนื้อหา, Navbar (`bg-white/90 backdrop-blur-md`) |
| **Architectural Surface** (`bg-slate-50`) | `#F8FAFC` | พื้นหลัง Section สลับสี (Paradigm, Showcase, Capacity Building), กล่อง Author, กล่อง Graph Widget |
| **Hairline Border** (`border-gray-100` / `gray-200`) | `#F3F4F6` / `#E5E7EB` | เส้นแบ่ง Section, กรอบการ์ด, เส้น Blueprint Grid Overlay |
| **Onyx (Primary Ink)** (`text-onyx` / `bg-onyx`) | `#1A1A1A` | สีหัวข้อหลัก (`H1`–`H4`), ปุ่ม Primary CTA, Active Node, Logo (`#1A1A1A` ตรงกับ `public/icon.svg`) |
| **Slate (Secondary Ink)** (`text-slate`) | `#475569` | สีเนื้อความหลัก (Body Text), คำอธิบาย, Breadcrumb, Metadata Labels |
| **Muted Ink** (`text-slate-400`) | `#94A3B8` | ข้อความรองใน Headline (`headlineP2`), Reference ID (`REF_ID`) |
| **Deep Navy (Accent / Selection)** (`navy`) | `#0F172A` | สีตอนคลุมดำข้อความ (`selection:bg-navy selection:text-white`), Hover link, ลวดลาย `DataNodes` |

#### B. สีเชิงความหมาย (Semantic Status Colors)
| สถานะ | Class | ค่าสี (Hex) | ตำแหน่งที่ใช้งาน |
| :--- | :--- | :--- | :--- |
| **Legacy / Old World** | `text-red-500` / `bg-red-500` | `#EF4444` | จุดสถานะและหัวข้อการ์ด "The Old World (Rigid)" ในหน้าแรก |
| **Living Asset / Active / Deployed** | `text-emerald-600` / `bg-emerald-600` | `#059669` | จุดสถานะ `animate-ping`, ไอคอนการ์ด "The New World", ป้าย `DEPLOYED` ใน Showcase |

### 3.3 ตัวอักษรและลำดับขั้น (Typography Template)

| กลุ่มฟอนต์ | Tailwind Class | CSS Variable / Fallback | บทบาทการใช้งาน |
| :--- | :--- | :--- | :--- |
| **Primary Sans** | `font-sans` | `--font-geist-sans` (แนะนำคู่กับ `Noto Sans Thai` สำหรับภาษาไทย) | หัวข้อหลัก (Headings), เนื้อหาบทความ, ปุ่ม CTA, เมนูนำทาง |
| **Technical Mono** | `font-mono` | `--font-geist-mono` | ป้ายกำกับหมวดหมู่ (Uppercase `tracking-widest`), Breadcrumb, Node IDs (`NODE_01`, `SYS_NODES`, `REF_ID`), Metadata, เลข `404` |

#### ลำดับขนาดตัวอักษร (Type Scale)
- **Hero H1:** `text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1]`
- **Article H1:** `text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.15]`
- **Section H2:** `text-3xl md:text-4xl` (หรือ `md:text-5xl` ในส่วน Knowledge Network & Advisory) `font-medium tracking-tight`
- **Card / Subsection H3:** `text-lg` ถึง `text-xl font-medium tracking-tight`
- **Lead / Excerpt:** `text-base sm:text-lg md:text-xl text-slate font-light leading-relaxed`
- **Body Text:** `text-sm sm:text-base text-slate font-light leading-relaxed`
- **Eyebrow / Technical Badge:** `text-[9px]` – `text-xs font-mono uppercase tracking-widest`

### 3.4 โครงสร้างเลย์เอาต์และคอมโพเนนต์มาตรฐาน (Layout & UI Patterns)
- **Max Container Width:**
  - หน้า Landing & Architect: `max-w-screen-2xl mx-auto px-8 md:px-16 lg:px-24`
  - หน้าบทความ (`ArticleView`): `max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16` แบ่ง Grid 12 คอลัมน์ (`lg:col-span-8` เนื้อหาหลัก + `lg:col-span-4 lg:sticky lg:top-28` Knowledge Graph Sidebar)
- **Section Rhythm:** เว้นระยะแนวตั้งกว้าง `py-32` และสลับพื้นหลัง `bg-white` ↔ `bg-slate-50` คั่นด้วย `border-y border-gray-100`
- **Card Pattern:** พื้นหลัง `bg-white` หรือ `bg-slate-50`, ระยะขอบใน `p-8 sm:p-10 md:p-12`, เส้นขอบ `border border-gray-100`, เงา `shadow-sm hover:shadow-md`, Transition `transition-all duration-300`
- **Button Pattern:**
  - Primary CTA: สี่เหลี่ยมคมชัด ไม่มีมุมมน (`px-8 py-4 bg-onyx text-white hover:bg-slate text-sm font-medium tracking-wider uppercase`)
  - Secondary CTA: เส้นขอบบาง (`px-8 py-4 border border-gray-200 hover:border-onyx text-onyx hover:bg-slate-50`)

### 3.5 ระบบไอคอนและกราฟิก (Iconography & Visual Assets)

#### A. ชุดไอคอนหลัก (`lucide-react`)
ใช้ขนาดสม่ำเสมอ (`w-3.5 h-3.5` ใน Badge/Inline, `w-4 h-4` ถึง `w-5 h-5` ใน Card Icon Box `w-10 h-10`, `w-6 h-6` ใน Advisory Badge)

| หมวดการใช้งาน | รายชื่อไอคอนที่ใช้ |
| :--- | :--- |
| **Navigation & Traversal** | `ArrowRight`, `ArrowLeft`, `ChevronRight` |
| **Architecture & Systems** | `Layers`, `Network`, `Database`, `Cpu`, `BrainCircuit`, `Sliders`, `Workflow`, `Grid` |
| **Strategy & Innovation** | `Sparkles`, `TrendingUp`, `Activity`, `Globe`, `ShieldCheck` |
| **Credentials & Trust** | `GraduationCap`, `BookOpen`, `Award`, `Link2` |

#### B. Custom SVG Graphics
1. **`components/Logo.tsx`:** โลโก้ตัวอักษร **"N"** แบบเรขาคณิตสถาปัตยกรรม พร้อมเส้นขยายแนวแกน (`opacity: 0.3`) และจุดโหนดเชื่อมต่อ 4 จุด มีแอนิเมชันหมุน 180 องศา (`group-hover:rotate-180`, duration `800ms`, easing `cubic-bezier(0.22,1,0.36,1)`)
2. **`public/icon.svg`:** Favicon รูปตัว **"N"** เส้นสี `#1A1A1A` พร้อมจุดโหนด 4 มุมบนพื้นขาว `#FFFFFF`
3. **`public/architect_portrait.svg`:** ภาพ Portrait ของ Dr. Nawapat Thamchob ในสไตล์ลายเส้นหมึกและสีน้ำบนพื้นกริดสถาปัตยกรรม (ViewBox `400x500`, อัตราส่วน `4:5`)
4. **`components/DataNodes.tsx`:** เลเยอร์ลวดลายจุดและเส้นเชื่อม SVG (`24x24` pattern) พร้อมเอฟเฟกต์แสงสแกนแนวตั้ง (`animate-scan`) ที่ปรากฏเมื่อ Hover

### 3.6 ระบบแอนิเมชัน (Motion System)
- **`FadeIn` (`components/FadeIn.tsx`):** ใช้ `motion/react` (`whileInView`, `viewport={{ once: true, margin: '-10%' }}`), ระยะเคลื่อน 30px ตามทิศทาง (`up`/`down`/`left`/`right`/`none`), ความยาว `0.8s`, Easing `[0.16, 1, 0.3, 1]` (Smooth Exponential Out)
- **`Parallax` (`components/Parallax.tsx`):** ใช้ `useScroll` + `useTransform` เลื่อนแกน Y ตามตำแหน่งการสกรอลล์ (ค่า offset ที่ใช้จริงคือ `10` และ `15`)
- **Micro-interactions:** Status dot pulse (`animate-ping` / `animate-pulse`), Card lift (`hover:-translate-y-1`), Arrow nudge (`group-hover:translate-x-1`), Logo 180° rotation

---

## 4. โครงสร้างและเนื้อหาในแต่ละหน้า (Site Map & Page-by-Page Breakdown)

### 4.1 Global Shell (แสดงทุกหน้าผ่าน `app/layout.tsx`)
- **Navbar (`components/Navbar.tsx`):**
  - ซ้าย: `<Logo />` ลิงก์กลับ `/`
  - ขวา: ลิงก์ `The Architect` (`/architect`), `Philosophy` (`/#paradigm`), `Frameworks` (`/#knowledge-network`), `Labs` (`/#showcase`), `Advisory` (`/#advisory`) และปุ่มสลับภาษา `TH | EN`
  - *หมายเหตุ Mobile:* บนหน้าจอเล็กกว่า `md` จะแสดงเฉพาะโลโก้, ลิงก์ `Advisory` และปุ่มสลับภาษา `TH | EN` (ยังไม่มี Hamburger Menu สำหรับลิงก์อื่นๆ)
- **Footer (`components/Footer.tsx`):**
  - แสดง `<Logo />` + ชื่อแบรนด์ `Nawapat Tech` และลิขสิทธิ์ `© {currentYear} Nawapat Tech. All rights reserved.`

---

### 4.2 หน้าแรก (`/`, ไฟล์ `app/page.tsx`)
ฝัง **Person JSON-LD Schema** (`#person` + `authorOf` ชี้ไปทั้ง 27 บทความ) และประกอบด้วย 5 Sections หลัก:

1. **Section 1: Hero**
   - Badge: `Enterprise Architecture Evolution`
   - Headline (EN): *Stop Building Rigid Tracks. / Start Building / Living Ecosystems.*
   - Headline (TH): *หยุดฝืนรันอนาคต บนสถาปัตยกรรมของเมื่อวาน*
   - Sub-headline อธิบายแนวคิดการสร้างระบบนิเวศที่มีชีวิต
   - ปุ่ม CTA หลัก: ลิงก์ไป `#advisory` (`Request Strategic Architecture Review` / `ขอรับการประเมินสถาปัตยกรรมองค์กร`)
   - ปุ่ม CTA รอง: ลิงก์ไป `/architect` (`Meet the Architect` / `รู้จักสถาปนิก`)
   - ด้านขวา: กรอบ Portrait อัตราส่วน `4:5` แสดง `/architect_portrait.svg` ทับบนพื้นหลัง Blueprint Grid

2. **Section 2: The Paradigm Shift (`#paradigm`)**
   - เปรียบเทียบ 2 คอลัมน์ระหว่าง:
     - **The Old World (Rigid):** *Static Intelligence* (ระบบตายตัว บำรุงรักษายาก) และ *Complexity Tax* (หนี้ทางเทคนิคสะสม)
     - **The New World (Applied Intelligence):** *Living Assets* (สถาปัตยกรรมที่เรียนรู้และปรับตัวตาม Telemetry) และ *Scalable Judgement* (เปลี่ยนจากงานอัตโนมัติสู่การตัดสินใจอัตโนมัติ)

3. **Section 3: Cognitive Knowledge Network (`#knowledge-network`, คอมโพเนนต์ `KnowledgeExplorer.tsx`)**
   - รองรับการสลับ 2 มุมมองแบบ Interactive:
     - **Layered View (Bento Grid 2x2):** แสดงทั้ง 4 หมวดหมู่ใหญ่ พร้อมปุ่ม Tag ของบทความทั้งหมด 27 โหนดให้คลิกเข้าไปอ่านได้ทันที
     - **Flow Pathway (Knowledge Highway Traversal):** แสดงผังการไหลของความรู้ 7 โหนดต่อเนื่อง (`NODE_01` ถึง `NODE_07`) ตั้งแต่ `Business Architecture` จนถึง `Enterprise Systems (SCADA)`

4. **Section 4: Enterprise Solutions Showcase (`#showcase`)**
   - นำเสนอ 2 โซลูชันระดับองค์กรที่ใช้งานจริง (สถานะ `DEPLOYED`):
     1. **Automated SCADA Pipeline:** สถาปัตยกรรมประมวลผล Telemetry อุตสาหกรรมและ Predictive Maintenance
     2. **Data Collection Engine:** กรอบนำเข้าข้อมูลแบบ Self-healing เพื่อแปลงข้อมูลดิบให้พร้อมสำหรับ AI
   - ลิงก์ CTA: `Inquire for Enterprise Licensing` → `#advisory`

5. **Section 5: Advisory CTA (`#advisory`)**
   - ข้อความเชิญชวนเปลี่ยนผ่านจาก Legacy สู่ Living Asset
   - ปุ่มเปิดอีเมลโดยตรง (`mailto:nawapat@gmail.com`)

---

### 4.3 หน้าประวัติสถาปนิก (`/architect`, ไฟล์ `app/architect/page.tsx`)
ประกอบด้วย 4 Sections หลัก:
1. **Executive Hero:** ชื่อ `Dr. Nawapat Thamchob`, ตำแหน่ง `Senior Enterprise Architect & AI Strategist`, คำคมวิสัยทัศน์ภาษาไทย, วุฒิการศึกษา 3 ใบ (`Ph.D. in Communication Arts`, `MBA in International Marketing`, `B.B.A. in Computer & Finance`) และกรอบภาพ Portrait พร้อม `<DataNodes />`
2. **Enterprise Transformations (Grid 2x2):**
   - *RPA Center of Excellence* (กว่า 20 ระบบ, ลดภาระงานกว่า 300 ชม./ปี)
   - *AI Prompt Hub* (คลัง Prompt ส่วนกลางระดับองค์กร, ตัวอย่างที่ prompthub.nawapat.tech)
   - *SCADA & SAP Automation* (ท่อส่งข้อมูล SCADA อัตโนมัติและระบบ SAP แบบบูรณาการ)
   - *Competency 360 System* (ประเมินสมรรถนะดิจิทัล 100%, ลดเวลาจาก 2 สัปดาห์เหลือ 2 วัน)
3. **Thought Leadership & Publications (Timeline List):**
   - หนังสือ: *The Practical Guide to Building AI within Business Process* (กรอบ 5 มิติ)
   - บทความวิจัย: *การเปลี่ยนเป็นทำงานแบบดิจิทัลด้วยเทคโนโลยี RPA* (PEACON & Innovation)
   - บทความวิจัย: *Determining Distribution Centers Locations Using Weighted K-Means Clustering*
4. **Capacity Building:** *Advanced Specialized Courses (หลักสูตรเฉพาะทางขั้นสูง)* — ออกแบบและบรรยายด้าน AI (กว่า 50 รุ่น) และ Automation (กว่า 40 รุ่น)

---

### 4.4 หน้าบทความใน Knowledge Network (27 URLs)
ทุกหน้าใช้ Template กลางเดียวกันคือ `components/ArticleView.tsx` โดยโหลดข้อมูลจาก `lib/articles.ts`:

#### โครงสร้างภายในหน้า `ArticleView.tsx`
- **JSON-LD Script:** ฝัง `TechArticle` Schema ที่ผูก `author` กับ `https://nawapat.tech/#person`
- **Breadcrumb:** `HOME > CATEGORY > SLUG`
- **ฝั่งซ้าย (8 คอลัมน์):**
  - Category Badge, หัวข้อ `H1`, บทคัดย่อ (Excerpt), หัวข้อย่อย (`H2`) พร้อมเนื้อหาและ Bullet Points แบบ Highlight คำสำคัญหน้าเครื่องหมาย `:`
  - **Author Attribution Box:** การ์ดแสดงผู้เขียน `Nawapat Thamchob` พร้อมลิงก์กลับ `https://nawapat.tech/#person`
  - **Pathway Progression:** การ์ดปุ่มกดไปยัง `PREVIOUS NODE` และ `NEXT NODE`
- **ฝั่งขวา (4 คอลัมน์ Sticky Sidebar):**
  - **Mini Interactive Knowledge Network Widget:** แผนภาพ SVG แสดงตำแหน่งโหนดปัจจุบัน (`⚡ SLUG`) เชื่อมกับโหนดก่อนหน้าและโหนดถัดไป
  - **Connected Reference Nodes:** รายการบทความอ้างอิงที่เกี่ยวข้อง (`relatedSlugs`)
  - **Knowledge Graph Metrics Card:** กล่องอธิบายโครงสร้าง Schema.org JSON-LD

#### รายชื่อ URL ทั้งหมด 27 หน้า (4 หมวดหมู่)

| หมวดหมู่ (Route Prefix) | จำนวน | รายชื่อ Slug และ URL เต็ม |
| :--- | :---: | :--- |
| **Enterprise Architecture**<br>`/enterprise-architecture/[slug]` | 6 | 1. `/enterprise-architecture/business` — Business Architecture<br>2. `/enterprise-architecture/application` — Application Architecture<br>3. `/enterprise-architecture/data` — Data Architecture<br>4. `/enterprise-architecture/technology` — Technology Architecture<br>5. `/enterprise-architecture/security` — Security Architecture<br>6. `/enterprise-architecture/ai-architecture` — AI Architecture |
| **Strategic Frameworks**<br>`/frameworks/[slug]` | 5 | 7. `/frameworks/5-dimension` — 5-Dimension Framework<br>8. `/frameworks/organizational-pyramid` — Organizational Pyramid<br>9. `/frameworks/foresight` — Foresight Framework<br>10. `/frameworks/enterprise-ai` — Enterprise AI Lifecycle<br>11. `/frameworks/enterprise-intelligence` — Enterprise Intelligence Model |
| **Artificial Intelligence**<br>`/ai/[slug]` | 8 | 12. `/ai/generative-ai` — Generative AI<br>13. `/ai/agentic-ai` — Agentic AI<br>14. `/ai/ai-governance` — AI Governance<br>15. `/ai/ai-transformation` — AI Transformation<br>16. `/ai/enterprise-ai` — Enterprise AI<br>17. `/ai/ai-automation` — AI Automation<br>18. `/ai/ai-adoption` — AI Adoption<br>19. `/ai/ai-roi` — AI ROI |
| **Digital Transformation**<br>`/digital-transformation/[slug]` | 8 | 20. `/digital-transformation/government` — Government Transformation<br>21. `/digital-transformation/utilities` — Utilities Transformation<br>22. `/digital-transformation/smart-grid` — Smart Grid Innovation<br>23. `/digital-transformation/scada` — SCADA Systems<br>24. `/digital-transformation/automation` — Process Automation<br>25. `/digital-transformation/citizen-development` — Citizen Development<br>26. `/digital-transformation/data-platform` — Data Platform<br>27. `/digital-transformation/change-management` — Change Management |

---

### 4.5 หน้าไม่พบเนื้อหา (`404`, ไฟล์ `app/not-found.tsx`)
แสดงเลข `404` ขนาดใหญ่ (`font-mono`), คำอธิบายพร้อมกันทั้ง 2 ภาษา (EN และ TH) บนพื้นหลัง Blueprint Grid และปุ่ม `Return Home / กลับหน้าหลัก`

---

## 5. ข้อควรรู้ Technical Debt และแนวทางการพัฒนาต่อในอนาคต (Future Development Guide)

### 5.1 วิธีเพิ่มหรือแก้ไขเนื้อหาในระบบปัจจุบัน

#### 1) การเพิ่มบทความใหม่ใน Knowledge Network
1. เปิดไฟล์ `lib/articles.ts` แล้วเพิ่ม Object ใหม่ลงใน Array `articles` โดยระบุ `slug`, `category`, `subCategory`, `titleEn/Th`, `excerptEn/Th`, `sectionsEn/Th`, `prevSlug`, `nextSlug`, และ `relatedSlugs`
2. หาก `category` อยู่ใน 4 หมวดเดิม (`frameworks`, `digital-transformation`, `ai`, `enterprise-architecture`) ระบบ `generateStaticParams()` จะสร้างหน้า Static ให้อัตโนมัติตอน `npm run build` และจะปรากฏใน `KnowledgeExplorer` และ `Person Schema` ทันที
3. หากสร้าง `category` ใหม่ ต้องสร้างโฟลเดอร์ `app/<new-category>/[slug]/page.tsx` เพิ่ม และอัปเดต Type `Article['category']` ใน `lib/articles.ts` กับ Array `categories` ใน `components/KnowledgeExplorer.tsx`
4. อัปเดต `sitemap.xml` เพื่อให้ Search Engine มาเก็บดัชนี

#### 2) การแก้ไขข้อความ 2 ภาษา (i18n)
- แก้ไขข้อความหน้าแรกและ Navbar ได้ที่ `i18n/dictionaries.ts`
- แก้ไขเนื้อหาบทความ 2 ภาษาได้ที่ `lib/articles.ts`

---

### 5.2 รายการ Technical Debt และจุดบกพร่องที่ควรเร่งแก้ไข (Priority Fixes)

จากการตรวจสอบโค้ดจริง พบจุดสำคัญที่ควรปรับปรุงก่อนขึ้น Production หรือเมื่อพัฒนาเวอร์ชันถัดไป:

#### 1. Missing Design Tokens & Fonts ใน `app/globals.css` และ `app/layout.tsx` (สำคัญมาก)
- **ปัญหา:** คอมโพเนนต์ทั่วเว็บเรียกใช้ `text-onyx`, `bg-onyx`, `border-onyx`, `text-slate`, `bg-navy`, `selection:bg-navy`, `.blueprint-grid`, `.var-font-anim`, และ `.animate-scan` แต่ใน `app/globals.css` ยังไม่ได้นิยามตัวแปรสีและคลาสเหล่านี้ใน `@theme` รวมถึง `app/layout.tsx` ยังไม่ได้โหลดฟอนต์ `Geist` / `Noto Sans Thai` (ทำให้ Browser ตกกลับไปใช้ `Arial` และบางปุ่มที่พึ่ง `bg-onyx` อาจไม่มีสีพื้นหลัง)
- **แนวทางแก้ไข:**
  - โหลดฟอนต์ด้วย `next/font/google` (`Geist`, `Geist_Mono`, `Noto_Sans_Thai`) ใน `app/layout.tsx` และผูก CSS Variables บน `<html>`
  - เพิ่ม `@theme inline` ใน `app/globals.css` เพื่อประกาศ `--color-onyx`, `--color-slate`, `--color-navy` และเขียนคลาส `.blueprint-grid`, `.var-font-anim`, `@keyframes scan` ให้สมบูรณ์

#### 2. ข้อผิดพลาดด้านข้อมูลและลิงก์ใน `lib/articles.ts` และ `components/ArticleView.tsx`
- **Duplicate Key (`scada`):** บทความ `scada` มี property `sectionsEn` ซ้ำกัน 2 บล็อก โดยบล็อกที่ 2 เป็นข้อความภาษาไทยไปทับภาษาอังกฤษ ทำให้หน้าภาษาอังกฤษของ SCADA แสดงผลเป็นภาษาไทย
- **Broken Cross-Category Prev/Next Links:** โหนดปลายทางที่ข้ามหมวดบางจุดไม่ได้ใส่ Prefix หมวดหมู่ เช่น:
  - `business` มี `prevSlug: 'enterprise-intelligence'` (ควรเป็น `'frameworks/enterprise-intelligence'`)
  - `enterprise-intelligence` มี `nextSlug: 'business'` (ควรเป็น `'enterprise-architecture/business'`)
  - `ai-architecture` มี `nextSlug: 'ai/enterprise-ai'` (ถูกต้องแล้ว) แต่ `generative-ai` มี `prevSlug: 'ai-architecture'` (ควรเป็น `'enterprise-architecture/ai-architecture'`)
- **Related Slugs Collision:** `ArticleView.tsx` กรองบทความที่เกี่ยวข้องด้วย `article.relatedSlugs.includes(art.slug)` ซึ่งอาจดึงซ้ำเมื่อ slug ชื่อเดียวกันอยู่คนละหมวด (เช่น `enterprise-ai` มีทั้งใน `frameworks` และ `ai`) ควรเปลี่ยน `relatedSlugs` เป็นรูปแบบ `'category/slug'`

#### 3. SEO, Sitemap และ Schema.org Optimization
- **Sitemap ล้าสมัย:** `public/sitemap.xml` ยังใช้โดเมนเก่า `https://nawapatthamchob.com` และมีแค่ 2 URLs ทั้งที่ `public/robots.txt` เปลี่ยนเป็น `https://nawapat.tech/sitemap.xml` แล้ว — แนะนำให้เปลี่ยนมาใช้ Next.js Metadata API (`app/sitemap.ts` พร้อม `export const dynamic = 'force-static'`) เพื่อ Generate URL ทั้ง 29 หน้าจาก `lib/articles.ts` อัตโนมัติ
- **Per-Page Metadata:** หน้า Dynamic `[slug]/page.tsx` ทั้ง 4 หมวดยังไม่ได้ export `generateMetadata()` ทำให้ทุกบทความมี `<title>` และ `<meta description>` เหมือนหน้าแรกทั้งหมด ควรเพิ่ม `generateMetadata()` ให้ดึง `titleEn`, `excerptEn`, Canonical URL และ OpenGraph เฉพาะแต่ละบทความ
- **Schema.org Validation:**
  - ใน `generatePersonSchema()` เปลี่ยนหรือเสริมจาก `authorOf` เป็น `@graph` หรือ `subjectOf` ตามสเปก Schema.org เพื่อให้ผ่าน Google Rich Results Test โดยไม่มี Warning
  - เพิ่ม `Person` JSON-LD Schema ในหน้า `/architect` ด้วย
  - ในการทำ `JSON.stringify()` ภายใน `dangerouslySetInnerHTML` ควร `.replace(/</g, '\\u003c')` เพื่อป้องกัน XSS ในอนาคตหากย้ายเนื้อหาไปเก็บใน CMS/Database

#### 4. การรองรับ 2 ภาษาและ Responsive UX
- **หน้า `/architect`:** ปัจจุบันยัง Hardcode ข้อความและไม่เชื่อมกับ `useLanguage()` — ควรย้ายข้อความเข้า `i18n/dictionaries.ts` เพื่อให้ปุ่ม `TH | EN` ทำงานครบทุกหน้า
- **Mobile Navigation:** `Navbar.tsx` ซ่อนลิงก์ส่วนใหญ่บนจอมือถือ (`hidden md:block`) ทำให้ผู้ใช้มือถือเข้าถึง `/architect` หรือ `#knowledge-network` จาก Navbar ไม่ได้ — ควรเพิ่ม Mobile Drawer Menu โดยใช้ `hooks/use-mobile.ts` ที่มีอยู่แล้ว
- **Hero Portrait Layering:** ใน `app/page.tsx` มีกล่อง Placeholder ซ้อนอยู่ใต้ `<Image src="/architect_portrait.svg" fill />` ควรนำกล่อง Placeholder ออกหรือจัดการให้เป็น Fallback ที่ถูกต้อง

#### 5. Build Quality & Repo Hygiene
- `next.config.ts` ตั้ง `eslint.ignoreDuringBuilds: true` และ `typescript.ignoreBuildErrors: true` รวมถึง `tsconfig.json` ตั้ง `"strict": false` — แนะนำให้ค่อยๆ แก้ไข Type Error แล้วเปิดการตรวจสอบใน Build Pipeline
- ลบไฟล์ที่ไม่จำเป็นออกจาก Repository เช่น `next.config.ts.bak` และไฟล์ SVG ตัวอย่างจาก `create-next-app` ใน `public/` (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`)

---

### 5.3 แนวทางการพัฒนาต่อในอนาคต (Future Roadmap & Architecture Recommendations)

1. **Content Scaling (MDX / Headless CMS):**
   - เมื่อบทความมีมากกว่า 30–50 บทความหรือมีภาพไดอะแกรม/โค้ดตัวอย่างมากขึ้น แนะนำให้ย้ายเนื้อหาจาก `lib/articles.ts` ไปเป็นไฟล์ **MDX** (เก็บใน `/content/<category>/<slug>.mdx` พร้อม Frontmatter) เพื่อให้เขียนบทความยาว ตาราง สูตร และ Mermaid Diagram ได้สะดวกขึ้น โดยยังคงใช้ Static Export ได้เหมือนเดิม

2. **Interactive Knowledge Graph & Search:**
   - เพิ่ม **Command Palette (`Cmd+K`)** สำหรับค้นหาโหนดความรู้ทั้ง 27+ บทความแบบ Instant Client-side Search (เช่น Fuse.js หรือ Pagefind)
   - อัปเกรดแผนผังความสัมพันธ์ใน `KnowledgeExplorer` เป็น Interactive Force-Directed Graph หรือ SVG Network Map ที่คลิกดูเส้นเชื่อมโยงข้ามหมวดหมู่ได้จริง

3. **Advisory Contact Form & Backend Integration (DevSecOps Guidelines):**
   - ปัจจุบันปุ่ม Advisory ใช้ `mailto:nawapat@gmail.com` หากต้องการเปลี่ยนเป็นฟอร์มติดต่อจริง ระบบฐานข้อมูล (เช่น PostgreSQL + Drizzle/Prisma) หรือเชื่อมต่อ Gemini AI / Google Workspace ในอนาคต:
     - **Deployment Mode:** ต้องถอด `output: 'export'` ออกเพื่อเปิดใช้ Next.js Server/Route Handlers (บน **Vercel** ใช้ Serverless/Edge Native + Environment Variables ไม่ใช้ Dockerfile; บน **Cloud/VPS/GCP** ใช้ Docker Multi-stage Build)
     - **Security Essentials:** เก็บ API Key/Credentials ไว้ฝั่ง Server ผ่าน `.env` เท่านั้น พร้อมสร้าง `.env.example` เสมอ, ทำ Input Validation ด้วย **Zod**, ตั้งค่า **Rate Limiting** และ **Caching Layer** ก่อนเรียก External APIs ทุกครั้ง

---

*จัดทำจากสถานะโค้ดเบสล่าสุดของโปรเจกต์ `nawapat.tech` (Next.js 15.1.12 / React 19 / Tailwind CSS v4)*
