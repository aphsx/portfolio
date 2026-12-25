import { TimelineEntry } from '../../types'

const KUB_ARCADE_LUMA_URL = 'https://luma.com/zf933hjz?tk=IzkGCk'
const KUB_ARCADE_FB_URL =
    'https://www.facebook.com/kubchain/posts/1499433588984930?ref=embed_post'
const KUB_ARCADE_GAME_URL = 'https://verdant-realms-kub.vercel.app/'
const KUB_ARCADE_STORE_URL =
    'https://www.kubstore.online/game/verdent-realms-e7e12b'
const KUB_ARCADE_HERO = '/images/kub-arcade-pitch.jpg'
const KUB_ARCADE_IMAGES = [
    '/images/kub-arcade-pitch.jpg',
    '/images/kub-arcade-speaker.jpg',
    '/images/kub-arcade-stage.jpg',
    '/images/verdant-realms-inventory.jpg',
    '/images/verdant-realms-select-class.jpg',
]

const INNOVESTX_LINKEDIN_URL =
    'https://www.linkedin.com/posts/innovestx_innovestxopenhouse-futuretalent-lifeatinnovestx-activity-7507665342878388224-E4lJ'
const INNOVESTX_WEBSITE_URL = 'https://www.innovestx.co.th'
const INNOVESTX_HERO = '/images/innovestx-open-house-experience.jpg'
const INNOVESTX_IMAGES = [
    '/images/innovestx-open-house-experience.jpg',
    '/images/innovestx-group-photo.jpg',
    '/images/innovestx-career-workshop.jpg',
    '/images/innovestx-portfolio-allocation.jpg',
    '/images/innovestx-speakers-activity.jpg',
    '/images/innovestx-scbx-ecosystem.jpg',
    '/images/innovestx-stage-backdrop.jpg',
    '/images/innovestx-badge.jpg',
    '/images/innovestx-internship-presentation.jpg',
    '/images/innovestx-checkin-screen.jpg',
    '/images/innovestx-venue-scb-park.jpg',
    '/images/innovestx-open-house-2026.jpg',
]

const CURSOR_BUILD_SALAYA_URL =
    'https://cursorthailand.com/build-salaya/thank-you'

const COSI_PEOPLE_URL = 'https://cosi.bu.ac.th/people'

const NTU_HACKATHON_IMAGES = [
    '/images/ntu-hackathon-opening.jpg',
    '/images/ntu-hackathon-venue.jpg',
    '/images/ntu-hackathon-prototype.jpg',
    '/images/ntu-hackathon-team.jpg',
]

const NTU_HACKATHON_HERO = '/images/ntu-hackathon-workspace-hero.jpg'

const WAT_AMERICA_HERO = '/images/wat-america-kitchen.jpg'
const WAT_AMERICA_IMAGES = [
    '/images/wat-america-passport.jpg',
    '/images/wat-america-luggage.jpg',
    '/images/wat-america-street.jpg',
    '/images/wat-america-kitchen-break.jpg',
    '/images/wat-america-clock-in.jpg',
]

const KAIT_AI_RACE_URL = 'https://www.kait.jp/news/post_273.html'

const BU_KAIT_AI_RACE_HERO = '/images/bu-kait-ai-race-cover.jpg'
const BU_KAIT_AI_RACE_IMAGES = [
    '/images/bu-kait-ai-race-cover.jpg',
    '/images/bu-kait-ai-race-award.jpg',
    '/images/bu-kait-ai-race-trophy-certs.jpg',
    '/images/bu-kait-ai-race-scoreboard.jpg',
    '/images/bu-kait-ai-race-track-view.jpg',
    '/images/bu-kait-ai-race-track.jpg',
    '/images/bu-kait-ai-race-group.jpg',
    '/images/bu-kait-ai-race-overview.jpg',
]

const BU_CONFERENCE_COSI_URL = 'https://cosi.bu.ac.th/news/YZN791WL6vX7fs'

const BU_CONFERENCE_HERO = '/images/bu-conference-cosi-cover.jpg'
const BU_CONFERENCE_COSI_IMAGES = [
    '/images/bu-conference-cosi-1.jpg',
    '/images/bu-conference-cosi-2.jpg',
]
const BU_CONFERENCE_USER_IMAGES = [
    '/images/bu-conference-banners-hall.jpg',
    '/images/bu-conference-artillery-uav.jpg',
    '/images/bu-conference-antidrone.jpg',
]
const BU_CONFERENCE_IMAGES = [...BU_CONFERENCE_COSI_IMAGES, ...BU_CONFERENCE_USER_IMAGES]

const BU_ESPORT_HERO = '/images/bu-esport-activity-2.png'
const BU_ESPORT_IMAGES = [
    '/images/bu-esport-activity-2.png',
    '/images/bu-esport-activity-1.png',
]

// ---------------------------------------------------------------------------
// Source-of-truth for timeline / activity blog entries.
// Add new rows here — list page and detail pages pick them up automatically.
// ---------------------------------------------------------------------------

export const timelineSeed: TimelineEntry[] = [
    {
        id: 'timeline-kub-ai-arcade-2026',
        slug: 'ai-arcade-on-kub-chain-2026',
        title: {
            en: 'AI Arcade on KUB Chain',
            th: 'AI Arcade on KUB Chain',
        },
        excerpt: {
            en: 'Built and shipped Verdant Realms — a 3D Web3 ARPG on KUB Mainnet with ERC-721 relic minting and a KUB/USDT P2P marketplace — at the AI Arcade on KUB Chain hackathon.',
            th: 'เข้าร่วม AI Arcade on KUB Chain Hackathon และพัฒนาเกม Verdant Realms — เกม 3D Web3 ARPG บน KUB Mainnet พร้อมระบบอาวุธ NFT (ERC-721) และตลาดซื้อขาย P2P ด้วย KUB/USDT',
        },
        content: {
            en: `## AI Arcade on KUB Chain

On **15 December 2026**, I joined **AI Arcade on KUB Chain** (hosted by KUB Chain × Superteam Thailand, powered by Tencent Cloud) at **FYI Center, Bangkok** — a one-day hackathon focused on building AI-assisted on-chain games.

## What I Built — Verdant Realms

I built and deployed **Verdant Realms**, a 3D open-world Web3 ARPG playable directly in the browser on **KUB Mainnet (Chain ID 96)** and published on **KUB Store**:

- **Smart Contracts (Solidity 0.8.24):** \`VerdantRelicNFT\` (ERC-721) for on-chain weapon minting & Forge upgrades, and \`VerdantMarketplace\` for dual-currency P2P escrow trading in **KUB** and **Bridged USDT**.
- **Wallet-as-Identity:** Direct KUB Mainnet wallet sign-in (\`wagmi\` / \`viem\`, ERC-1271 smart-account compatible) with free-to-farm gameplay and micro-priced P2P trading.
- **3D Engine & Gameplay:** Built with **Next.js** and **Three.js** — 6-biome open world, 5 playable classes, \`Q/E/R\` active skills, Tetris-grid inventory, and boss encounters.

[Play on KUB Store →](${KUB_ARCADE_GAME_URL})`,
            th: `## AI Arcade on KUB Chain

วันที่ **15 ธันวาคม 2569** ผมได้เข้าร่วมงาน **AI Arcade on KUB Chain** (จัดโดย KUB Chain × Superteam Thailand สนับสนุนโดย Tencent Cloud) ณ **FYI Center กรุงเทพฯ** — งาน Hackathon 1 วันสำหรับการสร้างเกม On-Chain ด้วย AI

## ผลงานที่พัฒนา — Verdant Realms

พัฒนาและปล่อยเกม **Verdant Realms** เกม 3D Open-World Web3 ARPG ที่เล่นบนเว็บและเชื่อมต่อ **KUB Mainnet (Chain ID 96)** โดยเผยแพร่บน **KUB Store**:

- **Smart Contracts (Solidity 0.8.24):** \`VerdantRelicNFT\` (ERC-721) สำหรับ Mint และตีบวกอาวุธบนเชน พร้อม \`VerdantMarketplace\` ตลาด P2P Escrow รองรับทั้ง **KUB** และ **Bridged USDT**
- **Wallet-as-Identity:** ใช้กระเป๋า KUB Mainnet เป็นตัวตนผู้เล่นโดยตรง (\`wagmi\` / \`viem\`, รองรับ ERC-1271 Smart Account) เล่นฟรี ฟาร์มของและซื้อขาย P2P ได้จริง
- **เอนจิน 3D และเกมเพลย์:** พัฒนาด้วย **Next.js** และ **Three.js** แผนที่เปิด 6 ไบโอม, 5 อาชีพ, สกิล \`Q/E/R\`, กระเป๋า Tetris-grid และระบบบอส

[เล่นเกมบน KUB Store →](${KUB_ARCADE_GAME_URL})`,
        },
        type: 'participation',
        date: '15 Dec 2026',
        dateSort: '2026-12-15',
        image: KUB_ARCADE_HERO,
        images: KUB_ARCADE_IMAGES,
        projectId: 'cert-ai-arcade-kub-2026',
        tags: ['KUB Chain', 'Web3', 'Blockchain', 'Hackathon', 'Three.js', 'Solidity'],
        links: [
            {
                label: { en: 'Play Verdant Realms', th: 'เล่น Verdant Realms' },
                url: KUB_ARCADE_GAME_URL,
            },
            {
                label: { en: 'KUB Store', th: 'หน้าเกมบน KUB Store' },
                url: KUB_ARCADE_STORE_URL,
            },
            {
                label: { en: 'Event Page (Luma)', th: 'หน้างาน (Luma)' },
                url: KUB_ARCADE_LUMA_URL,
            },
            {
                label: { en: 'KUB Chain Post', th: 'โพสต์ KUB Chain' },
                url: KUB_ARCADE_FB_URL,
            },
            {
                label: { en: 'Certificate PDF', th: 'ไฟล์ใบประกาศ' },
                url: '/certificates/certi-ai-arcade-kub-2026.pdf',
            },
            {
                label: { en: 'Verify on VeriKUB', th: 'ตรวจสอบบน VeriKUB' },
                url: 'https://www.verikub.com/verify/CB-GCME-UZYT-9T7Q',
            },
        ],
        isActive: true,
        order: 0,
        createdAt: '2026-12-15',
    },
    {
        id: 'timeline-innovestx-roadshow-2026',
        slug: 'innovestx-university-roadshow-2026',
        title: {
            en: 'InnovestX University Roadshow 2026',
            th: 'InnovestX University Roadshow 2026',
        },
        excerpt: {
            en: 'Participated in InnovestX University Roadshow 2026 (Open House: Career & Investment Experience) at SCB Academy — Career Sessions, Mock Interviews with HR, and Investment Lab for GenZ.',
            th: 'เข้าร่วมงาน InnovestX University Roadshow 2026 (Open House: Career & Investment Experience) ที่ SCB Academy — สัมผัสประสบการณ์ Career Session, Mock Interview กับ HR และ Investment Lab for GenZ',
        },
        content: {
            en: `## InnovestX University Roadshow 2026: Your Future, Empowered

On **18 September 2026**, I attended the **InnovestX University Roadshow 2026** (Open House: Career & Investment Experience) held at **SCB Academy, 18th Floor (SCB Park Plaza East)**, organized by **InnovestX** (a subsidiary of SCBX Group).

The event brought together university students to explore career paths and financial technology through hands-on activities, professional insights, and networking.

## Key Sessions & Highlights

- **Career Session**:
  - Practical resume advice directly tailored to what HR looks for in finance and tech
  - Mock Interview with real HR professionals and personalized feedback
  - Skill recommendations and career path opportunities in FinTech and investment
- **Investment Lab for GenZ**:
  - Hands-on workshop designed to make investing approachable and applicable in real life
  - Insights into investment analysis, modern financial platforms, and digital assets
- **Networking & Culture**:
  - Connected with professionals from InnovestX to learn about company culture and technology in financial services
  - Learned about upcoming opportunities for the **2027 Internship Program**

## Read more

Check out the official event announcement and updates on LinkedIn.

[View the post on LinkedIn →](${INNOVESTX_LINKEDIN_URL})`,
            th: `## InnovestX University Roadshow 2026: Your Future, Empowered

วันที่ **18 กันยายน 2569** ผมได้เข้าร่วมงาน **InnovestX University Roadshow 2026** (Open House: Career & Investment Experience) ณ **SCB Academy ชั้น 18 (SCB Park Plaza East)** จัดโดย **InnovestX** (บริษัทในกลุ่ม SCBX)

งานนี้จัดขึ้นเพื่อเปิดประสบการณ์ให้นิสิตนักศึกษาทั้งเรื่องการเตรียมตัวสู่สายงานอาชีพและมุมมองด้านการเงินการลงทุนในยุคดิจิทัลจบในวันเดียว

## ไฮไลท์และกิจกรรมในงาน

- **Career Session**:
  - แนะนำการทำ Resume แบบที่ถูกใจ HR ในสายการเงินและเทคโนโลยี
  - Mock Interview จำลองการสัมภาษณ์งานจริงกับ HR ตัวจริง พร้อมคำแนะนำเพื่อพัฒนาตนเอง
  - แชร์ทักษะสำคัญและแนะนำโอกาสการทำงานในสาย FinTech และ Investment
- **Investment Lab for GenZ**:
  - Workshop เสริมความเข้าใจเรื่องการลงทุนแบบเข้าใจง่าย สนุก และนำไปปรับใช้ได้จริง
  - เจาะลึกมุมมองตลาดทุน เทคโนโลยีแพลตฟอร์มการลงทุน และสินทรัพย์ดิจิทัล
- **Networking & วัฒนธรรมองค์กร**:
  - พูดคุยแลกเปลี่ยนกับทีมงาน InnovestX สัมผัสบรรยากาศการทำงานแบบมืออาชีพในกลุ่ม SCBX
  - รับฟังข้อมูลและโอกาสสำหรับโครงการรับนักศึกษาฝึกงาน **2027 Internship Program**

## อ่านเพิ่มเติม

ดูรายละเอียดและโพสต์ประชาสัมพันธ์อย่างเป็นทางการได้ที่ LinkedIn

[ดูโพสต์บน LinkedIn →](${INNOVESTX_LINKEDIN_URL})`,
        },
        type: 'participation',
        date: '18 Sep 2026',
        dateSort: '2026-09-18',
        image: INNOVESTX_HERO,
        banner: { position: 'bottom' },
        images: INNOVESTX_IMAGES,
        tags: ['InnovestX', 'SCBX', 'FinTech', 'Career', 'Investment'],
        links: [
            {
                label: { en: 'LinkedIn Post', th: 'โพสต์บน LinkedIn' },
                url: INNOVESTX_LINKEDIN_URL,
            },
            {
                label: { en: 'InnovestX Website', th: 'เว็บไซต์ InnovestX' },
                url: INNOVESTX_WEBSITE_URL,
            },
        ],
        isActive: true,
        order: 1,
        createdAt: '2026-09-18',
    },
    {
        id: 'timeline-cursor-build-salaya-2026',
        slug: 'cursor-build-salaya-2026',
        title: {
            en: 'Cursor Build Salaya',
            th: 'Cursor Build Salaya',
        },
        excerpt: {
            en: 'Joined a Cursor hackathon in Salaya — 104 builders, 22 teams, one afternoon of AI-assisted building at Clay.',
            th: 'เข้าร่วม Cursor hackathon ที่ศาลายา — 104 คน 22 ทีม สร้างโปรเจกต์ด้วย AI ตลอดบ่ายเดียวที่ Clay',
        },
        content: {
            en: `## Cursor Build Salaya

On **23 August 2026**, I took part in [Cursor Build Salaya](${CURSOR_BUILD_SALAYA_URL}) — a community hackathon organised by Cursor Thailand at Clay, Salaya.

104 people showed up. 22 teams built in one afternoon. The energy in the room was intense — everyone leaning into Cursor to ship something real within a few hours.

## Highlights

- **104 participants** and **22 teams** building live
- Winners: Dearly · Teletubbies · June, Please
- Judges' Picks: Lovedrop · Free Food · Team Freshers
- Organised by Luis (Cursor Ambassador and Regional Lead, ASEAN)

## Read more

Luis shared a full thank-you note with event results, honest reflections on what worked and what didn't, and what's planned for the next Salaya event.

[Read the full post on cursorthailand.com →](${CURSOR_BUILD_SALAYA_URL})`,
            th: `## Cursor Build Salaya

วันที่ **23 สิงหาคม 2026** ผมเข้าร่วม [Cursor Build Salaya](${CURSOR_BUILD_SALAYA_URL}) — hackathon จากชุมชน Cursor Thailand ที่ Clay ศาลายา

มีคนมาร่วม 104 คน 22 ทีมลงมือ build ในบ่ายเดียว พลังงานในงานสูงมาก — ทุกคนใช้ Cursor สร้างของจริงภายในไม่กี่ชั่วโมง

## ไฮไลท์

- **104 คน** และ **22 ทีม** build สดในงาน
- ทีมชนะ: Dearly · Teletubbies · June, Please
- Judges' Picks: Lovedrop · Free Food · Team Freshers
- จัดโดย Luis (Cursor Ambassador and Regional Lead, ASEAN)

## อ่านเพิ่มเติม

Luis เขียนบันทึกขอบคุณพร้อมผลงาน สิ่งที่ได้เรียนรู้จากงาน และแผนสำหรับ event ครั้งถัดไปที่ศาลายา

[อ่านบทความเต็มที่ cursorthailand.com →](${CURSOR_BUILD_SALAYA_URL})`,
        },
        type: 'event',
        date: '23 Aug 2026',
        dateSort: '2026-08-23',
        image: '/images/cursor-build-salaya.jpg',
        banner: { pinned: true },
        tags: ['Cursor', 'Hackathon', 'Salaya'],
        links: [
            {
                label: { en: 'Read full post', th: 'อ่านบทความเต็ม' },
                url: CURSOR_BUILD_SALAYA_URL,
            },
            {
                label: { en: 'Cursor Thailand', th: 'Cursor Thailand' },
                url: 'https://cursorthailand.com',
            },
        ],
        isActive: true,
        order: 1,
        createdAt: '2026-08-23',
    },
    {
        id: 'timeline-bu-conference-2026',
        slug: 'bu-conference-research-2026',
        title: {
            en: 'BU Conference — Research Exhibition',
            th: 'BU Conference — จัดแสดงผลงานวิจัย',
        },
        excerpt: {
            en: 'Helped CoSI exhibit at the 5th BU Conference — research in science, technology, and national-defense-related innovation.',
            th: 'ร่วม CoSI จัดแสดงในงาน BU Conference ครั้งที่ 5 — งานวิจัยด้านวิทยาศาสตร์ เทคโนโลยี และนวัตกรรมเพื่อการป้องกันประเทศ',
        },
        content: {
            en: `## BU Conference — Research Exhibition

On **10 July 2026**, joined **CoSI (Center of Specialty Innovation)** to help present research at the **5th BU Conference** — Bangkok University's international academic conference at **Imagine Lounge**.

CoSI's booth showcased work in **science, technology, and innovation**, including research directions related to **national defense** (project details are not public).

**Prof. Dr. Napaporn Leepreechanont**, Vice Rector for Academic Affairs, visited the booth and praised the research display.

## Read more

CoSI published a news post with photos from the event.

[View on cosi.bu.ac.th →](${BU_CONFERENCE_COSI_URL})`,
            th: `## BU Conference — จัดแสดงผลงานวิจัย

วันที่ **10 กรกฎาคม 2569** ร่วมกับ **CoSI (ศูนย์นวัตกรรมเฉพาะทาง)** ช่วยจัดแสดงผลงานวิจัยใน **BU Conference ครั้งที่ 5** — งานประชุมวิชาการนานาชาติของมหาวิทยาลัยกรุงเทพ ณ **ห้อง Imagine Lounge**

บูธ CoSI นำเสนองานด้าน **วิทยาศาสตร์ เทคโนโลยี และนวัตกรรม** รวมถึงงานวิจัยที่เกี่ยวข้องกับ **การป้องกันประเทศ** (รายละเอียดโครงการไม่เปิดเผย)

**รศ.ดร.นพพร ลีปรีชานนท์** รองอธิการบดีฝ่ายวิชาการ เข้าเยี่ยมชมบูธและชื่นชมการจัดแสดงผลงานวิจัย

## อ่านเพิ่มเติม

CoSI ลงข่าวพร้อมรูปจากงานไว้ที่เว็บไซต์

[ดูที่ cosi.bu.ac.th →](${BU_CONFERENCE_COSI_URL})`,
        },
        type: 'participation',
        date: '10 Jul 2026',
        dateSort: '2026-07-10',
        image: BU_CONFERENCE_HERO,
        images: BU_CONFERENCE_IMAGES,
        tags: ['BU', 'CoSI', 'Research'],
        links: [
            {
                label: { en: 'CoSI news', th: 'ข่าว CoSI' },
                url: BU_CONFERENCE_COSI_URL,
            },
            {
                label: { en: 'CoSI website', th: 'เว็บ CoSI' },
                url: 'https://cosi.bu.ac.th/',
            },
        ],
        isActive: true,
        order: 2,
        createdAt: '2026-07-10',
    },
    {
        id: 'timeline-cert-hkt-ntu-2026',
        slug: 'cert-hkt-ntu-2026',
        title: {
            en: 'NTU Hackathon: Innovating Functional Recovery',
            th: 'NTU Hackathon: Innovating Functional Recovery',
        },
        excerpt: {
            en: 'Joined NTU Singapore’s hackathon on stroke rehabilitation — 2 days of prototyping at KMUTT (Bang Mod), Thonburi.',
            th: 'เข้าร่วม hackathon ของ NTU สิงคโปร์ เรื่องฟื้นฟูผู้ป่วย stroke — ลงมือ build prototype 2 วัน ที่ มจธ. บางมด ธนบุรี',
        },
        content: {
            en: `## NTU Hackathon: Innovating Functional Recovery

On **2–3 May 2026**, I took part in **NTU Hackathon: Innovating Functional Recovery** at the **College of Management and Innovation, King Mongkut's University of Technology Thonburi (KMUTT)** — Bang Mod campus, Thonburi, Bangkok.

Organized by **Nanyang Technological University (NTU) Singapore** with Thai partners, the hackathon focused on **stroke patient rehabilitation** through technology and game design. Teams worked on prototypes that encourage safe, engaging physical movement and recovery exercises.

Received a **Certificate of Participation** from NTU. Photos below are from the hackathon sessions at KMUTT.

## Portfolio

The certificate PDF and more details are on the project page.`,
            th: `## NTU Hackathon: Innovating Functional Recovery

วันที่ **2–3 พฤษภาคม 2026** ผมเข้าร่วม **NTU Hackathon: Innovating Functional Recovery** ณ **บัณฑิตวิทยาลัยการจัดการและนวัตกรรม มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (มจธ.)** วิทยาเขตบางมด ธนบุรี กรุงเทพฯ

จัดโดย **Nanyang Technological University (NTU) สิงคโปร์** ร่วมกับภาคีเครือข่ายในประเทศไทย งานเน้น **การฟื้นฟูผู้ป่วยโรคหลอดเลือดสมอง (stroke)** ด้วยเทคโนโลยีและ game design — ทีมต่างๆ ลงมือทำ prototype ที่ช่วยกระตุ้นการเคลื่อนไหวและแบบฝึกหัดฟื้นฟูอย่างปลอดภัยและน่าสนใจ

ได้รับ **ใบประกาศนียบัตร (Certificate of Participation)** จาก NTU รูปด้านล่างจากช่วง hackathon ที่ มจธ.

## Portfolio

ไฟล์ใบประกาศและรายละเอียดเพิ่มเติม อยู่ในหน้าโปรเจกต์`,
        },
        type: 'event',
        date: '2–3 May 2026',
        dateSort: '2026-05-02',
        image: NTU_HACKATHON_HERO,
        images: NTU_HACKATHON_IMAGES,
        projectId: 'cert-hkt-ntu',
        tags: ['NTU', 'Hackathon', 'KMUTT'],
        links: [
            {
                label: { en: 'Facebook photo', th: 'รูปจาก Facebook' },
                url: 'https://www.facebook.com/photo?fbid=1575652114567458&set=a.385741086891906',
            },
            {
                label: { en: 'Certificate PDF', th: 'ไฟล์ใบประกาศ' },
                url: '/certificates/certi-hkt-ntu.pdf',
            },
        ],
        isActive: true,
        order: 3,
        createdAt: '2026-05-02',
    },
    {
        id: 'timeline-bu-esport-2026',
        slug: 'bu-esport-activity-2026',
        title: {
            en: 'Bangkok University Esports Activity',
            th: 'ร่วมกิจกรรม E-Sports มหาวิทยาลัยกรุงเทพ',
        },
        excerpt: {
            en: 'Participated in the university E-Sports event and activities on 11 March 2026.',
            th: 'เข้าร่วมกิจกรรม E-Sports มหาวิทยาลัยกรุงเทพ เมื่อวันที่ 11 มีนาคม 2026',
        },
        content: {
            en: `## Bangkok University Esports Activity

On **11 March 2026**, I participated in the university **E-Sports activity**, joining fellow students and the community in competitive gaming sessions, team coordination, and event engagement.`,
            th: `## ร่วมกิจกรรม E-Sports มหาวิทยาลัยกรุงเทพ

วันที่ **11 มีนาคม 2026** ได้เข้าร่วม**กิจกรรม E-Sports** ของทางมหาวิทยาลัยกรุงเทพ ร่วมกิจกรรมกับเพื่อน ๆ และสังคมคนเล่นเกม ทั้งการแข่งขัน การทำงานร่วมกันเป็นทีม และบรรยากาศความสนุกสนานในงาน`,
        },
        type: 'event',
        date: '11 Mar 2026',
        dateSort: '2026-03-11',
        image: BU_ESPORT_HERO,
        imagePosition: 'center 18%',
        images: BU_ESPORT_IMAGES,
        tags: ['Esports', 'Bangkok University', 'Activity', 'Event'],
        links: [],
        isActive: true,
        order: 4,
        createdAt: '2026-03-11',
    },
    {
        id: 'timeline-cosi-2024',
        slug: 'cosi-2024',
        title: {
            en: 'Joined Center of Specialty Innovation (CoSI)',
            th: 'เข้าร่วมศูนย์นวัตกรรมเฉพาะทาง (CoSI)',
        },
        excerpt: {
            en: 'Started at CoSI, Bangkok University — a research center focused on specialty innovation and applied software projects.',
            th: 'เริ่มเข้าร่วม CoSI มหาวิทยาลัยกรุงเทพ — ศูนย์วิจัยด้านนวัตกรรมเฉพาะทางและโปรเจกต์ซอฟต์แวร์เชิงประยุกต์',
        },
        content: {
            en: `## Center of Specialty Innovation (CoSI)

On **23 June 2024**, I joined [Center of Specialty Innovation (CoSI)](${COSI_PEOPLE_URL}) at Bangkok University as an intern while studying Computer Science.

CoSI is where I got hands-on experience building real systems — internal tools, ERP platforms, and research projects that ship beyond the classroom.

## Learn more

See the CoSI team and people at Bangkok University.

[View CoSI people →](${COSI_PEOPLE_URL})`,
            th: `## ศูนย์นวัตกรรมเฉพาะทาง (CoSI)

วันที่ **23 มิถุนายน 2024** ผมเข้าร่วม [ศูนย์นวัตกรรมเฉพาะทาง (CoSI)](${COSI_PEOPLE_URL}) มหาวิทยาลัยกรุงเทพในฐานะนักศึกษาฝึกงาน ขณะเรียนสาขาวิทยาการคอมพิวเตอร์

CoSI เป็นที่ที่ผมได้ลงมือ build ระบบจริง — ทั้งระบบภายใน แพลตฟอร์ม ERP และโครงการวิจัยที่นำไปใช้งานได้จริง

## ดูเพิ่มเติม

ดูทีมและบุคลากร CoSI ได้ที่เว็บไซต์มหาวิทยาลัยกรุงเทพ

[ดู CoSI people →](${COSI_PEOPLE_URL})`,
        },
        type: 'participation',
        date: '23 Jun 2024',
        dateSort: '2024-06-23',
        image: '/images/cosi-aphisit.jpg',
        imagePosition: 'center 18%',
        tags: ['CoSI', 'Bangkok University', 'Research'],
        links: [
            {
                label: { en: 'CoSI people', th: 'CoSI people' },
                url: COSI_PEOPLE_URL,
            },
            {
                label: { en: 'CoSI website', th: 'เว็บ CoSI' },
                url: 'https://cosi.bu.ac.th/',
            },
        ],
        isActive: true,
        order: 4,
        createdAt: '2024-06-23',
    },
    {
        id: 'timeline-bu-kait-ai-race-2025',
        slug: 'bu-kait-ai-racing-car-2025',
        title: {
            en: 'BU × KAIT — AI Racing Car',
            th: 'BU × KAIT — AI Racing Car',
        },
        excerpt: {
            en: '1st GRCC Racer GP Autonomous AI Car Race at Bangkok University — AI parameter tuning and model optimization on KAIT mini racing cars.',
            th: '1st GRCC Racer GP Autonomous AI Car Race ที่มหาวิทยาลัยกรุงเทพ — เทรนและปรับแต่ง Parameter AI บนรถแข่งของ KAIT',
        },
        content: {
            en: `## BU × KAIT — AI Racing Car

On **6 March 2025**, Bangkok University and **Kanagawa Institute of Technology (KAIT)** hosted the **1st GRCC Racer GP Autonomous AI Car Race (2025)** under the **Joint International Workshop on AI Engineering and Technology**.

In this competition, participants worked with autonomous mini racing cars developed by KAIT. The core responsibility was to train the AI model and fine-tune driving parameters — optimizing steering, speed, and track navigation for maximum stability and performance.

Thanks to a safe, highly stable driving setup throughout the race, the team was awarded the **Best Safety Award**.

## Event

Organized by BU and KAIT, led by Professor Toshihiro Wakita (KAIT). The race was live-streamed with students testing, tuning, and racing autonomous cars on the official track.

## Portfolio

Certificate PDF and photos are available on the project page.

[Read KAIT event announcement →](${KAIT_AI_RACE_URL})`,
            th: `## BU × KAIT — AI Racing Car

วันที่ **6 มีนาคม 2025** มหาวิทยาลัยกรุงเทพ ร่วมกับ **Kanagawa Institute of Technology (KAIT)** จัดการแข่งขัน **1st GRCC Racer GP Autonomous AI Car Race (2025)** ภายใต้ **Joint International Workshop on AI Engineering and Technology**

ในการแข่งขันนี้ เป็นการนำรถแข่งอัตโนมัติที่ทาง KAIT พัฒนาไว้แล้ว มาเทรนโมเดลเพิ่มเติมและปรับแต่งค่า Parameter การควบคุม (เช่น วงเลี้ยว ความเร็ว และการทรงตัวบนลู่) เพื่อให้รถวิ่งได้อย่างเสถียรและมีประสิทธิภาพที่สุด

จากการปรับจูนที่เน้นความนิ่งและความแม่นยำตลอดการแข่งขัน ทำให้ทีมได้รับรางวัล **Best Safety Award** ในงานนี้

## งาน

จัดโดย BU และ KAIT นำโดย Professor Toshihiro Wakita (KAIT) มีการถ่ายทอดสด และให้นักศึกษาได้ร่วมทดสอบ ปรับแต่ง และลงแข่งรถ AI บนลู่จริง

## Portfolio

ไฟล์ใบประกาศและรูป อยู่ในหน้าโปรเจกต์

[อ่านประกาศงานจาก KAIT →](${KAIT_AI_RACE_URL})`,
        },
        type: 'award',
        date: '6 Mar 2025',
        dateSort: '2025-03-06',
        image: BU_KAIT_AI_RACE_HERO,
        images: BU_KAIT_AI_RACE_IMAGES,
        projectId: 'cert-bu-kait',
        tags: ['BU', 'KAIT', 'AI'],
        links: [
            {
                label: { en: 'KAIT event news', th: 'ข่าวงานจาก KAIT' },
                url: KAIT_AI_RACE_URL,
            },
            {
                label: { en: 'Certificate PDF', th: 'ไฟล์ใบประกาศ' },
                url: '/certificates/certi-bu-kait.pdf',
            },
            {
                label: { en: 'CoSI', th: 'CoSI' },
                url: 'https://cosi.bu.ac.th/',
            },
        ],
        isActive: true,
        order: 3,
        createdAt: '2025-03-06',
    },
    {
        id: 'timeline-wat-america-2025',
        slug: 'work-and-travel-america-2025',
        title: {
            en: 'Work and Travel America',
            th: 'Work and Travel America',
        },
        excerpt: {
            en: 'Work and Travel in the U.S. (16 May – 8 Aug 2025) — language training, work, and life abroad.',
            th: 'Work and Travel อเมริกา (16 พ.ค. – 8 ส.ค. 2025) — ฝึกภาษา ทำงาน และใช้ชีวิตต่างประเทศ',
        },
        content: {
            en: `## Work and Travel America

Joined the **Work and Travel** program in the United States from **16 May to 8 August 2025**.

The program combines **language training**, **work**, and **travel** — building English in an immersive setting while working shifts and experiencing everyday life abroad.

## Highlights

- Language classes and daily conversation as part of the program
- Work at a food-service job — clocking in, kitchen prep, team shifts
- Travel and moments in between — photos below from the trip`,
            th: `## Work and Travel America

เข้าร่วมโครงการ **Work and Travel** ในสหรัฐอเมริกา **16 พฤษภาคม – 8 สิงหาคม 2025**

โครงการรวม **ฝึกภาษา ทำงาน และเที่ยว** — เรียนภาษาในบรรยากาศจริง พร้อมลงมือทำงานและใช้ชีวิตต่างประเทศไปพร้อมกัน

## ไฮไลท์

- ฝึกภาษา — เรียนและใช้ภาษาอังกฤษในชีวิตประจำวัน เป็นส่วนหนึ่งของโปรแกรม
- ทำงาน — ลงมือทำงานในร้านอาหาร ลงเวลา เตรียมครัว ทำงานเป็นทีม
- เที่ยว & ช่วงระหว่างทาง — รูปด้านล่างจากช่วงต่างๆ ในโครงการ`,
        },
        type: 'participation',
        date: '16 May – 8 Aug 2025',
        dateSort: '2025-05-16',
        image: WAT_AMERICA_HERO,
        banner: { hidden: true },
        images: WAT_AMERICA_IMAGES,
        tags: ['Work and Travel', 'USA', 'English'],
        isActive: true,
        order: 2,
        createdAt: '2025-05-16',
    },
    {
        id: 'timeline-grad-high-school-2023',
        slug: 'high-school-graduation',
        title: {
            en: 'Graduated High School',
            th: 'จบการศึกษาระดับมัธยมศึกษา',
        },
        excerpt: {
            en: 'Graduated from Mattayom Wat Mai Krong Thong School (Grade 7–12).',
            th: 'จบการศึกษาระดับมัธยมศึกษาตอนปลายจากโรงเรียนมัธยมวัดใหม่กรองทอง (ม.1–6)',
        },
        content: {
            en: `## Graduated High School

Graduated from **Mattayom Wat Mai Krong Thong School** (Grade 7–12). A memorable chapter with great teachers, friends, and formative experiences before moving on to study Computer Science at Bangkok University.`,
            th: `## จบการศึกษาระดับมัธยมศึกษา

สำเร็จการศึกษาระดับมัธยมศึกษาตอนปลายจาก **โรงเรียนมัธยมวัดใหม่กรองทอง** (ม.1–6) ช่วงเวลาและความทรงจำดี ๆ ร่วมกับคุณครูและเพื่อน ๆ ก่อนก้าวเข้าสู่การเรียนต่อในระดับปริญญาตรี สาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยกรุงเทพ`,
        },
        type: 'event',
        date: '2023',
        dateSort: '2023-03-31',
        image: '/images/high-school-graduation.jpg',
        imagePosition: 'center 30%',
        images: ['/images/high-school-graduation.jpg'],
        tags: ['High School', 'Graduation', 'Education'],
        links: [],
        isActive: true,
        order: 1,
        createdAt: '2023-03-31',
    },
]
