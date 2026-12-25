import { Project } from '../../types'

// ---------------------------------------------------------------------------
// Source-of-truth for project records.
// tags: use plain English strings. Translations for tag labels live in i18n.
// ---------------------------------------------------------------------------

export const projectsSeed: Project[] = [
    {
        id: 'cert-ai-arcade-kub-2026',
        slug: 'ai-arcade-on-kub-chain-certificate',
        isActive: true,
        order: 1,
        category: 'certi',
        status: 'completed',
        featured: false,
        year: 2026,
        title: {
            en: 'AI Arcade on KUB Chain 2026',
            th: 'AI Arcade on KUB Chain 2026',
        },
        description: {
            en: 'Certificate of Participation from AI Arcade on KUB Chain 2026, issued by KUB Foundation and verifiable on KUB Chain via VeriKUB.',
            th: 'ใบประกาศนียบัตรการเข้าร่วมแข่งขัน AI Arcade on KUB Chain 2026 ออกโดย KUB Foundation และตรวจสอบบน KUB Chain ผ่าน VeriKUB ได้',
        },
        shortDescription: {
            en: 'On-chain certificate from AI Arcade on KUB Chain 2026 (powered by Tencent Cloud).',
            th: 'ใบประกาศนียบัตร on-chain จากงาน AI Arcade on KUB Chain 2026 (สนับสนุนโดย Tencent Cloud)',
        },
        descriptionLong: {
            en: 'Awarded by KUB Foundation (powered by Tencent Cloud) for competing in AI Arcade on KUB Chain on 15 December 2026, where I built Verdant Realms — a 3D open-world Web3 ARPG on KUB Mainnet. Permanently recorded and verifiable on-chain via VeriKUB (Code: CB-GCME-UZYT-9T7Q).',
            th: 'ได้รับใบประกาศนียบัตรการเข้าร่วมจาก KUB Foundation (สนับสนุนโดย Tencent Cloud) สำหรับการแข่งขัน AI Arcade on KUB Chain เมื่อวันที่ 15 ธันวาคม 2026 โดยพัฒนาเกม Verdant Realms เกม 3D Open-World Web3 ARPG บน KUB Mainnet บันทึกและตรวจสอบได้บนบล็อกเชนผ่าน VeriKUB (รหัส: CB-GCME-UZYT-9T7Q)',
        },
        image: '/certificates/certi-ai-arcade-kub-2026-thumb.png',
        galleryLayout: 'photos',
        images: [
            { url: '/images/kub-arcade-pitch.jpg' },
            { url: '/images/kub-arcade-speaker.jpg' },
            { url: '/images/kub-arcade-stage.jpg' },
        ],
        link: 'https://www.verikub.com/verify/CB-GCME-UZYT-9T7Q',
        links: [
            {
                label: { en: 'Verify on VeriKUB', th: 'ตรวจสอบบน VeriKUB' },
                url: 'https://www.verikub.com/verify/CB-GCME-UZYT-9T7Q',
            },
        ],
        github: '',
        fileUrl: '/certificates/certi-ai-arcade-kub-2026.pdf',
        tags: ['KUB Chain', 'Bitkub', 'Tencent Cloud', 'Hackathon', 'VeriKUB'],
    },
    {
        id: 'cert-hkt-ntu',
        slug: 'hkt-ntu-certificate',
        isActive: true,
        order: 2,
        category: 'certi',
        status: 'completed',
        featured: false,
        year: 2026,
        title: {
            en: 'NTU Hackathon: Innovating Functional Recovery',
            th: 'NTU Hackathon: Innovating Functional Recovery',
        },
        description: {
            en: 'Certificate of participation from NTU Hackathon: Innovating Functional Recovery at KMUTT (Bang Mod), Bangkok.',
            th: 'ใบประกาศนียบัตรจาก NTU Hackathon: Innovating Functional Recovery ณ มจธ. บางมด กรุงเทพฯ',
        },
        shortDescription: {
            en: 'Certificate from NTU’s Innovating Functional Recovery hackathon at KMUTT.',
            th: 'ใบประกาศจาก hackathon Innovating Functional Recovery ของ NTU ที่ มจธ.',
        },
        descriptionLong: {
            en: 'Awarded for participation in NTU Hackathon: Innovating Functional Recovery — a stroke rehabilitation hackathon organized by NTU Singapore, held 2–3 May 2026 at the College of Management and Innovation, King Mongkut\'s University of Technology Thonburi (KMUTT), Bang Mod campus.',
            th: 'ได้รับใบประกาศนียบัตรจากการเข้าร่วม NTU Hackathon: Innovating Functional Recovery — hackathon ด้านการฟื้นฟูผู้ป่วย stroke จัดโดย NTU สิงคโปร์ วันที่ 2–3 พฤษภาคม 2026 ณ บัณฑิตวิทยาลัยการจัดการและนวัตกรรม มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (มจธ.) วิทยาเขตบางมด',
        },
        image: '/certificates/certi-hkt-ntu-thumb.jpg',
        galleryLayout: 'photos',
        images: [
            { url: '/images/ntu-hackathon-workspace-hero.jpg' },
            { url: '/images/ntu-hackathon-prototype.jpg' },
            { url: '/images/ntu-hackathon-team.jpg' },
            { url: '/images/ntu-hackathon-opening.jpg' },
            { url: '/images/ntu-hackathon-venue.jpg' },
        ],
        link: '',
        github: '',
        fileUrl: '/certificates/certi-hkt-ntu.pdf',
        tags: ['NTU', 'Hackathon', 'KMUTT'],
    },
    {
        id: 'cert-production-planning-system',
        slug: 'production-planning-system-certificate',
        isActive: true,
        order: 3,
        category: 'certi',
        status: 'completed',
        featured: false,
        year: 2025,
        title: {
            en: 'Production Planning System Development Certificate',
            th: 'ใบประกาศนียบัตรการพัฒนาระบบวางแผนการผลิต',
        },
        description: {
            en: 'Certificate from Bangkok University for contributing to the development of a production planning system prototype.',
            th: 'ใบประกาศนียบัตรจากมหาวิทยาลัยกรุงเทพ สำหรับการมีส่วนร่วมสำคัญในการพัฒนาระบบวางแผนการผลิตต้นแบบ',
        },
        shortDescription: {
            en: 'Certificate for contributing to a production planning system prototype.',
            th: 'ใบประกาศนียบัตรการมีส่วนร่วมพัฒนาระบบวางแผนการผลิตต้นแบบ',
        },
        descriptionLong: {
            en: 'Awarded by Bangkok University for contributing to the development of a production planning system prototype, issued on 26 May 2025.',
            th: 'ได้รับจากมหาวิทยาลัยกรุงเทพ สำหรับการมีส่วนร่วมสำคัญในการพัฒนาระบบวางแผนการผลิตต้นแบบ ออกให้เมื่อวันที่ 26 พฤษภาคม 2568',
        },
        image: '/certificates/certi-production-planning-system-thumb.png',
        images: [],
        link: '',
        github: '',
        fileUrl: '/certificates/certi-production-planning-system.pdf',
        tags: ['Bangkok University', 'Production Planning', '2025'],
    },
    {
        id: 'cert-outstanding-software-developer',
        slug: 'outstanding-software-developer-certificate',
        isActive: true,
        order: 4,
        category: 'certi',
        status: 'completed',
        featured: false,
        year: 2025,
        title: {
            en: 'Outstanding Software Developer Certificate',
            th: 'ประกาศนียบัตรนักพัฒนาซอฟต์แวร์ยอดเยี่ยม',
        },
        description: {
            en: 'Certificate from CoSI recognizing strong software development ability and practical project work.',
            th: 'ประกาศนียบัตรจาก CoSI เพื่อยกย่องความสามารถด้านการเขียนโปรแกรมและการสร้างผลงานที่นำไปใช้งานได้จริง',
        },
        shortDescription: {
            en: 'CoSI certificate for outstanding software development.',
            th: 'ประกาศนียบัตร CoSI สำหรับนักพัฒนาซอฟต์แวร์ยอดเยี่ยม',
        },
        descriptionLong: {
            en: 'Awarded by the Center of Specialized Innovation (CoSI), Bangkok University, for outstanding software development skills and practical project quality.',
            th: 'ได้รับจากศูนย์นวัตกรรมเฉพาะทาง (CoSI) มหาวิทยาลัยกรุงเทพ เพื่อยกย่องความสามารถด้านการพัฒนาซอฟต์แวร์และคุณภาพผลงานที่สามารถนำไปใช้งานได้จริง',
        },
        image: '/certificates/certi-outstanding-software-developer-thumb.png',
        images: [],
        link: '',
        github: '',
        fileUrl: '/certificates/certi-outstanding-software-developer.pdf',
        tags: ['CoSI', 'Software Development', '2025'],
    },
    {
        id: 'cert-bu-kait',
        slug: 'bu-kait-certificate',
        isActive: true,
        order: 5,
        category: 'certi',
        status: 'completed',
        featured: false,
        year: 2025,
        title: {
            en: 'BU × KAIT — AI Racing Car',
            th: 'BU × KAIT — AI Racing Car',
        },
        description: {
            en: 'Certificate and Best Safety Award from the 1st GRCC Racer GP Autonomous AI Car Race — BU × KAIT, 6 March 2025.',
            th: 'ใบประกาศนียบัตรและรางวัล Best Safety Award จาก 1st GRCC Racer GP Autonomous AI Car Race — BU × KAIT 6 มีนาคม 2025',
        },
        shortDescription: {
            en: 'AI parameter tuning and model optimization for autonomous racing cars — Best Safety Award.',
            th: 'ปรับจูน Parameter และเทรน AI สำหรับรถแข่งอัตโนมัติ — ได้รับรางวัล Best Safety Award',
        },
        descriptionLong: {
            en: 'Participated in the 1st GRCC Racer GP Autonomous AI Car Race (2025) organized by Bangkok University and Kanagawa Institute of Technology (KAIT). Worked on fine-tuning and parameter optimization for KAIT’s autonomous racing car platform to achieve optimal track stability and safety, winning the Best Safety Award.',
            th: 'เข้าร่วมการแข่งขัน 1st GRCC Racer GP Autonomous AI Car Race (2025) ที่มหาวิทยาลัยกรุงเทพ ร่วมกับ Kanagawa Institute of Technology (KAIT) โดยนำรถแข่งอัตโนมัติที่ทาง KAIT พัฒนาไว้มาเทรนโมเดลและปรับแต่ง Parameter การขับขี่ให้มีเสถียรภาพ ปลอดภัย และวิ่งบนลู่ได้ดีที่สุด จนได้รับรางวัล Best Safety Award',
        },
        image: '/certificates/certi-bu-kait-thumb.png',
        galleryLayout: 'photos',
        images: [
            { url: '/images/bu-kait-ai-race-cover.jpg', isPrimary: true },
            { url: '/images/bu-kait-ai-race-trophy-certs.jpg' },
            { url: '/images/bu-kait-ai-race-award.jpg' },
            { url: '/images/bu-kait-ai-race-scoreboard.jpg' },
            { url: '/images/bu-kait-ai-race-track-view.jpg' },
            { url: '/images/bu-kait-ai-race-track.jpg' },
            { url: '/images/bu-kait-ai-race-group.jpg' },
            { url: '/images/bu-kait-ai-race-overview.jpg' },
        ],
        link: '',
        github: '',
        fileUrl: '/certificates/certi-bu-kait.pdf',
        tags: ['BU', 'KAIT', 'AI'],
    },
    {
        id: 'proj-verdant-realms',
        slug: 'verdant-realms',
        isActive: true,
        order: 0,
        category: 'works',
        status: 'completed',
        featured: true,
        year: 2026,
        title: {
            en: 'Verdant Realms — Web3 ARPG on KUB',
            th: 'Verdant Realms — เกม Web3 บน KUB Chain',
        },
        description: {
            en: '3D open-world Web3 ARPG built for AI Arcade on KUB Chain, featuring ERC-721 relic minting, dual-currency (KUB & Bridged USDT) P2P escrow marketplace, and free-to-farm on-chain gameplay.',
            th: 'เกม 3D Open-World ARPG บนบล็อกเชน KUB Chain จากงาน AI Arcade on KUB Chain Hackathon มาพร้อมระบบ Mint ไอเทมเป็น NFT (ERC-721), ตลาดซื้อขาย P2P Escrow ด้วย KUB และ Bridged USDT และระบบฟาร์มฟรีแบบเปิด',
        },
        shortDescription: {
            en: 'On-chain 3D ARPG on KUB Mainnet with ERC-721 relics and KUB/USDT P2P marketplace.',
            th: 'เกม 3D ARPG บน KUB Mainnet พร้อมระบบอาวุธ NFT และตลาด P2P ซื้อขายด้วย KUB/USDT',
        },
        descriptionLong: {
            en: `**Verdant Realms** is a 3D fantasy open-world Action RPG built for the **AI Arcade on KUB Chain** hackathon (hosted by KUB Chain & Superteam Thailand, powered by Tencent Cloud & ElevenLabs) and published on **KUB Store**.

### Blockchain & Smart Contract Architecture (KUB Mainnet — Chain ID 96)
- **Wallet-as-Identity:** Connects directly to KUB Mainnet wallets (ERC-1271 smart-account compatible via \`wagmi\` / \`viem\`) to bind per-wallet character progression and marketplace ownership without separate passwords.
- **\`VerdantRelicNFT\` (ERC-721, Solidity 0.8.24 / EVM \`istanbul\`):** On-chain weapon and relic minting (\`forgeMint\`) with rarity, combat stats, and on-chain Forge enhancement (\`enhanceRelic\`), using \`_mint\` so KUB Wallet smart accounts never revert on receive.
- **\`VerdantMarketplace\` (Dual-Currency Escrow):** P2P NFT escrow supporting both native **KUB** and **Bridged USDT** (via \`SafeERC20\` and \`ReentrancyGuard\` with pull-fallback payouts), plus on-chain **0.05 USDT Boss Summoning Seals**.
- **Open Free-to-Farm Economy:** No paywall or drop cap. Supports direct P2P sell listings and buy orders with micro-pricing down to \`0.0000001 KUB\` / \`0.000001 USDT\`, alongside 1-tx **KUBLERX** \`KUB → Bridged USDT\` swaps inside the game.

### 3D Engine & ARPG Gameplay
- **Open World (\`320×320\`, 6 Biomes):** Built with **Next.js (App Router)** and **Three.js**, featuring heightmap elevation, 4-channel RGBA splatmap terrain shaders, \`InstancedMesh\` forests with GLSL wind & canopy occlusion fade, and \`SpatialHashGrid\` collision.
- **Combat & Progression:** 5 classes (Knight, Barbarian, Mage, Ranger, Rogue), 5-stat combat math (\`STR/AGI/INT/VIT/LUK\`), \`Q/E/R\` active skills, Tetris-grid inventory, \`+1..+15\` Forge enhancement, Abyssal Rifts, 3-phase Elder Wyvern boss, and desktop + tablet touch controls.`,
            th: `**Verdant Realms** เป็นเกม 3D Fantasy Open-World ARPG บนเว็บที่พัฒนาขึ้นสำหรับงาน **AI Arcade on KUB Chain** Hackathon (จัดโดย KUB Chain ร่วมกับ Superteam Thailand สนับสนุนโดย Tencent Cloud และ ElevenLabs) และเผยแพร่บน **KUB Store**

### สถาปัตยกรรม Blockchain และ Smart Contract (KUB Mainnet — Chain ID 96)
- **Wallet-as-Identity:** ใช้กระเป๋า KUB Mainnet เป็นตัวตนผู้เล่นโดยตรงผ่าน \`wagmi\` / \`viem\` (รองรับ ERC-1271 Smart Account ของ KUB Wallet) เพื่อผูกเซฟตัวละครและสิทธิ์ความเป็นเจ้าของไอเทมโดยไม่ต้องใช้รหัสผ่าน
- **\`VerdantRelicNFT\` (ERC-721, Solidity 0.8.24 / EVM \`istanbul\`):** สัญญาอัจฉริยะสำหรับ Mint อาวุธและไอเทมเป็น NFT (\`forgeMint\`) พร้อมเก็บค่าพลังและอัปเกรดตีบวกบนเชน (\`enhanceRelic\`) โดยใช้ \`_mint\` เพื่อรองรับ KUB Wallet Smart Account
- **\`VerdantMarketplace\` (ตลาด Escrow สองสกุลเงิน):** ระบบซื้อขาย NFT แบบ P2P Escrow รองรับทั้ง **KUB** และ **Bridged USDT** (ใช้ \`SafeERC20\`, \`ReentrancyGuard\` และ pull-fallback) รวมถึงระบบซื้อ **Boss Summoning Seal (0.05 USDT)** บนเชน
- **เศรษฐกิจแบบฟาร์มฟรี (Free-to-Farm):** ไม่มี Paywall เปิดให้ผู้เล่นตั้งขายและตั้งรับซื้อแบบ P2P ด้วยราคาเริ่มต้นระดับ Micro-pricing (\`0.0000001 KUB\` / \`0.000001 USDT\`) พร้อมระบบ Swap \`KUB → Bridged USDT\` ผ่าน **KUBLERX** ในเกม

### เอนจิน 3D และระบบเกมเพลย์
- **โลกเปิดขนาด \`320×320\` (6 Biomes):** พัฒนาด้วย **Next.js (App Router)** และ **Three.js** พร้อมระบบ Heightmap, Terrain Splatmap Shader, ป่า \`InstancedMesh\` พร้อม GLSL Wind และ Canopy Occlusion Fade
- **ระบบต่อสู้และไอเทม:** 5 อาชีพ (Knight, Barbarian, Mage, Ranger, Rogue), สูตรคำนวณ 5 ค่าสถานะ (\`STR/AGI/INT/VIT/LUK\`), สกิล \`Q/E/R\`, กระเป๋าแบบ Tetris-grid, ระบบตีบวก \`+1..+15\`, ดันเจี้ยน Abyssal Rifts, บอส Elder Wyvern 3 เฟส และรองรับทั้งเดสก์ท็อปและแท็บเล็ต`,
        },
        image: '/certificates/certi-ai-arcade-kub-2026-thumb.png',
        images: [
            {
                url: '/images/verdant-realms-inventory.jpg',
                caption: {
                    en: 'Tetris-Grid Inventory, 3D Equipment Preview, Attributes & P2P Market Access',
                    th: 'ระบบกระเป๋า Tetris-Grid พรีวิวตัวละคร 3D ค่าสถานะ และทางลัดเข้าตลาด P2P',
                },
                isPrimary: true,
            },
            {
                url: '/images/verdant-realms-select-class.jpg',
                caption: {
                    en: 'Class Selection & KUB Mainnet Wallet Identity (5 Playable Classes)',
                    th: 'หน้าเลือก 5 อาชีพ พร้อมเชื่อมต่อกระเป๋า KUB Mainnet',
                },
            },
            {
                url: '/images/verdant-realms-combat.jpg',
                caption: {
                    en: 'Real-Time 3D ARPG Combat, Active Skills (Q/E/R), Quests & On-Chain Ticker',
                    th: 'ระบบต่อสู้ 3D ARPG แบบเรียลไทม์ พร้อมสกิล Q/E/R เควส และสถานะเชน',
                },
            },
            {
                url: '/images/verdant-realms-world.jpg',
                caption: {
                    en: '320×320 6-Biome Open World in Three.js with Instanced Forests & Minimap',
                    th: 'แผนที่ Open World 320×320 6 ไบโอม ด้วย Three.js และ Minimap',
                },
            },
            {
                url: '/images/verdant-realms-whispering-jungle.jpg',
                caption: {
                    en: 'Whispering Jungle Zone — Mythril Meteor Event, Pinned Quests & Night Atmosphere',
                    th: 'โซน Whispering Jungle พร้อมอีเวนต์ Mythril Meteor เควสที่ปักหมุด และบรรยากาศกลางคืน',
                },
            },
        ],
        link: 'https://verdant-realms-kub.vercel.app/',
        links: [
            {
                label: { en: 'KUB Store', th: 'เล่นบน KUB Store' },
                url: 'https://www.kubstore.online/game/verdent-realms-e7e12b',
            },
        ],
        github: 'https://github.com/aphsx/kub-arcade-ai',
        tags: ['Blockchain', 'KUB Chain', 'Solidity', 'Web3', 'ERC-721', 'Three.js', 'Next.js', 'TypeScript', 'Hackathon'],
    },
    {
        id: 'proj-akkanea',
        slug: 'akkanea',
        isActive: true,
        order: 1,
        category: 'works',
        status: 'completed',
        featured: true,
        year: 2026,
        title: {
            en: 'Akkanea — 3D Browser Action RPG',
            th: 'Akkanea (ขวานเพลิงทุ่งทอง) — เกม 3D Action RPG บนเบราว์เซอร์',
        },
        description: {
            en: 'Vibe-coded 3D browser Action RPG built with pure JavaScript and Three.js — refactored from a single 10.7 MB Claude Artifact into a modular, GPU-optimized Vite project with custom shaders, IK animation, and 2D Canvas HUD.',
            th: 'เกม 3D Action RPG บนเบราว์เซอร์ที่พัฒนาแบบ Vibe-code ด้วย JavaScript ล้วนและ Three.js — Refactor จากไฟล์เดียวขนาด 10.7 MB (Claude Artifact) สู่โปรเจกต์ Vite แบบ Modular พร้อมอัปเกรดประสิทธิภาพ GPU, Custom Shaders, IK และ HUD บน Canvas 2D',
        },
        shortDescription: {
            en: 'Vibe-coded 3D ARPG in Three.js, refactored from a 10.7 MB Claude Artifact.',
            th: 'เกม 3D ARPG บน Three.js ที่ refactor จากไฟล์ Claude Artifact 10.7 MB สู่ระบบ modular',
        },
        descriptionLong: {
            en: `**Akkanea** (*Chapter One: ขวานเพลิงทุ่งทอง*) is a Thai-language 3D Action RPG running directly in the browser with **Three.js** and **vanilla JavaScript** — no heavy game engine, no framework, and no backend server required.

### From Vibe-Coded Claude Artifact to Modular Engine
- **Origin & Refactoring:** Started as a dense ~1,000-line single-file **Claude Artifact** (10.7 MB with embedded base64 assets). Extracted all assets via custom tooling and refactored into clean ES modules (\`src/game\`, \`src/entities\`, \`src/world\`, \`src/vfx\`, \`src/render\`, \`src/ui\`, \`src/audio\`) with **Vite**, **Vitest**, and **ESLint**.
- **GPU & Rendering Optimization:** Re-ordered triangles for GPU vertex cache and compressed models with **meshoptimizer** (\`models.bin.gz\`), added \`StaticGroup\` transform caching, **HDR + Bloom** post-processing, dynamic quality scaling (\`25 ms\` downscale / \`11.5 ms\` upscale), and shader pre-warming on load.
- **Custom Shaders & Procedural Systems:** Instanced golden wheat & grass fields (\`10m\` LOD chunks) with vertex-shader wind and character parting, a top-down **Ground-FX texture** that syncs scorched ground and burned grass, **procedural IK** ram movement and spring hit-reactions, camera-occlusion fade, and a **2D Canvas HUD** with cached static layers plus synthesized WebAudio fallbacks.

### Gameplay & Combat
- **3-Hit Axe Combo & 5 Skills:** \`1\`–\`4\` elemental lava & crystal skills (stun, 12.5m lava line, 3-point crystal slow, pull-and-explode) plus \`F\` **Mountain Blast** ultimate (+35% damage for 8s), \`Space\` dash, \`Q/E\` potions, and full **keyboard/mouse + mobile touch** controls.
- **Quest Loop & Boss:** Clear horned rams and man-eating plants across the golden field before facing the **Crimson-Horned Demon Boss** (5,600 HP) with telegraphed red ground-warning zones.`,
            th: `**Akkanea (อัคคเนย์ — ขวานเพลิงทุ่งทอง)** เป็นเกม 3D Action RPG ภาษาไทยที่เล่นได้ทันทีบนเบราว์เซอร์ พัฒนาด้วย **Three.js** และ **JavaScript ล้วน** โดยไม่ใช้ game engine หรือ server ภายนอก

### จาก Vibe-Code Claude Artifact สู่ระบบ Modular และ Optimization
- **จุดเริ่มต้นและการ Refactor:** เดิมเป็นไฟล์ **Claude Artifact** ไฟล์เดียวประมาณ 1,000 บรรทัดที่ฝัง asset แบบ base64 ขนาด 10.7 MB จากนั้นเขียนสคริปต์แยก asset และ refactor โครงสร้างเป็นโมดูลชัดเจน (\`src/game\`, \`src/entities\`, \`src/world\`, \`src/vfx\`, \`src/render\`, \`src/ui\`, \`src/audio\`) พร้อมระบบ build/test ด้วย **Vite**, **Vitest** และ **ESLint**
- **การ Optimize ฝั่ง GPU และการโหลด:** เรียงลำดับสามเหลี่ยมใหม่ให้เข้ากับ GPU cache และบีบอัดโมเดลด้วย **meshoptimizer** (\`models.bin.gz\`), ใช้ \`StaticGroup\` ข้ามการคำนวณวัตถุนิ่ง, ระบบ **HDR + Bloom** พร้อมปรับความละเอียดอัตโนมัติตามเฟรมไทม์ (\`25 ms\` / \`11.5 ms\`) และ \`warmUp()\` คอมไพล์ shader ล่วงหน้า
- **เทคนิค Shader และระบบเกม:** ทุ่งข้าวและหญ้าแบบ Instancing แบ่งช่องละ \`10 เมตร\` พร้อมลมและแหวกหญ้าใน Vertex Shader, **Ground-FX map** ที่ซิงก์รอยไหม้บนพื้นและหญ้าพร้อมกัน, แกะเดินด้วย **Procedural IK** และสปริงเมื่อโดนตี, ระบบวัตถุบังกล้องจางลงอัตโนมัติ, **HUD บน 2D Canvas** แบบ cache layer และระบบเสียงที่สังเคราะห์สดสำรองได้

### เกมเพลย์และระบบต่อสู้
- **คอมโบขวาน 3 จังหวะและ 5 สกิล:** สกิล \`1\`–\`4\` (เขี้ยวธรณี, สันเขาเพลิง 12.5 ม., บุปผาอเวจี, วงแหวนภูผา) และท่าไม้ตาย \`F\` **ระเบิดภูผา** (ตีแรงขึ้น 35% นาน 8 วิ), \`Space\` Dash หลบ, ยา \`Q/E\` พร้อมรองรับทั้ง **คีย์บอร์ด/เมาส์ และจอสัมผัส**
- **เควสและบอส:** ไล่แกะผาหิน ตัดบุปผากินคน และดวลกับ **จอมอสูรเขาชาด** (5,600 HP) ที่ทุกท่าโจมตีมีเขตเตือนสีแดงบนพื้น`,
        },
        image: '/images/akkanea-combat.jpg',
        images: [
            {
                url: '/images/akkanea-combat.jpg',
                caption: {
                    en: 'Akkanea (ขวานเพลิงทุ่งทอง) — 3D Combat in the Golden Wheat Field with 2D Canvas HUD',
                    th: 'Akkanea (ขวานเพลิงทุ่งทอง) — ฉากต่อสู้ 3 มิติในทุ่งรวงทองพร้อม HUD บน Canvas 2D',
                },
                isPrimary: true,
            },
            {
                url: '/images/akkanea-boss.jpg',
                caption: {
                    en: 'Boss Encounter — Crimson-Horned Demon, Camera-Occlusion Fade & Lava VFX',
                    th: 'ฉากปะทะจอมอสูรเขาชาด พร้อมระบบวัตถุบังกล้องจางลงและเอฟเฟกต์ลาวา',
                },
            },
        ],
        link: '',
        github: 'https://github.com/aphsx/akkanea',
        tags: ['Vibe Coding', 'Three.js', 'JavaScript', 'WebGL 2', 'GLSL', 'meshoptimizer', 'Vite', 'Action RPG'],
    },
    {
        id: 'proj-dona-agritech',
        slug: 'dona-agritech',
        isActive: true,
        order: 2,
        category: 'works',
        status: 'completed',
        featured: true,
        year: 2026,
        title: {
            en: 'DONA Agritech Startup',
            th: 'DONA Agritech Startup — เทคโนโลยีการเกษตรดิจิทัลและ AI',
        },
        description: {
            en: 'A digital agriculture startup combining AI, IoT, and satellite data analytics to empower Thai farmers, lower costs, and increase crop yields.',
            th: 'สตาร์ทอัพเทคโนโลยีการเกษตร (Agritech) ผสานพลัง AI วิเคราะห์โรคพืช ข้อมูลดาวเทียม และระบบบริหารแปลงเกษตรอัจฉริยะ เพื่อช่วยลดต้นทุนและเพิ่มผลผลิตให้เกษตรกรไทย',
        },
        shortDescription: {
            en: 'AI & data platform for smart agriculture and Thai farmers.',
            th: 'แพลตฟอร์มบริหารแปลงเกษตรและวิเคราะห์โรคข้าวด้วย AI เพื่อเกษตรกรไทย',
        },
        descriptionLong: {
            en: 'DONA is a Thai agritech startup developing AI solutions, satellite/multispectral vegetation analytics, and IoT platforms to transform traditional farming into sustainable digital agriculture. Key capabilities include digital field registration and boundary mapping, multi-field lifecycle and cost management, hyper-local weather forecasting, and deep-learning-based rice disease diagnosis from leaf imagery.',
            th: 'DONA Agritech Startup เป็นสตาร์ทอัพเทคโนโลยีการเกษตรที่พัฒนาโซลูชัน AI แพลตฟอร์มข้อมูล และระบบ IoT เพื่อขับเคลื่อนภาคการเกษตรไทยสู่ดิจิทัลอย่างยั่งยืน ระบบประกอบด้วยการลงทะเบียนและกำหนดขอบเขตแปลงดิจิทัล, การบริหารจัดการแปลงและต้นทุน-ผลผลิต, การพยากรณ์สภาพอากาศเฉพาะจุด (Hyper-local Weather) รวมถึงระบบ AI วิเคราะห์และตรวจจับโรคใบข้าวจากภาพถ่าย เพื่อให้คำแนะนำการดูแลรักษาแปลงได้อย่างทันท่วงที',
        },
        image: '/images/dona-agritech.png',
        images: [
            {
                url: '/images/dona-agritech.png',
                caption: {
                    en: 'DONA Agritech Platform & Website',
                    th: 'หน้าเว็บไซต์และแพลตฟอร์ม DONA Agritech',
                },
                isPrimary: true,
            },
            {
                url: '/images/dona-agritech-mobile.png',
                caption: {
                    en: 'DONA Smart Farming Mobile App (Field Management & AI Analysis)',
                    th: 'แอปพลิเคชันมือถือ DONA (ระบบแผนการปลูก, จัดการแปลงนา, และวิเคราะห์โรคพืช)',
                },
            },
        ],
        link: 'https://www.donaagritech.com',
        github: '',
        tags: ['Startup', 'AI & Deep Learning', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Smart Farming', 'IoT & Data Platform'],
    },
    {
        id: 'proj-dona-line-oa',
        slug: 'dona-line-oa',
        isActive: true,
        order: 2,
        category: 'works',
        status: 'completed',
        featured: false,
        year: 2026,
        title: {
            en: 'LINE OA — Announcements',
            th: 'LINE OA — ระบบประกาศแจ้งเตือน',
        },
        description: {
            en: 'A LINE Official Account that broadcasts notices to followers as text, images, or Flex cards, with a live chat preview, drafts, and scheduled sends.',
            th: 'LINE Official Account สำหรับส่งประกาศถึงผู้ติดตาม ทั้งข้อความ รูป และการ์ด Flex พร้อมพรีวิวในแชท ร่าง และตั้งเวลาส่ง',
        },
        shortDescription: {
            en: 'Broadcast notices on LINE as text, images, or Flex cards.',
            th: 'ส่งประกาศเข้า LINE ทั้งข้อความ รูป และการ์ด',
        },
        descriptionLong: {
            en: `This LINE Official Account is the channel for notices — updates, office hours, and anything else followers should see in chat, without opening another app.

Staff write the notice in an admin screen that previews the LINE bubble before it goes out. There are three shapes:

1. **Text** — a short chat bubble.
2. **Image** — a square Flex bubble, standard width or full chat width, with an optional tap-through link.
3. **Card** — a hero image, title, body, and a button that opens a link.

A notice can go out immediately, stay as a draft, or wait for a scheduled time. The list tracks each one through draft, scheduled, sending, sent, cancelled, or failed, and a queued send can be cancelled before it fires.

The Go API turns that form into a LINE Messaging API broadcast. Cards are Flex Messages. Images are compressed to JPEG, stored, and sent as HTTPS URLs that LINE can fetch. A worker claims due announcements and marks them sent or failed.`,
            th: `LINE Official Account เป็นช่องส่งประกาศถึงผู้ติดตามในแชท ไม่ว่าจะเป็นอัปเดต เวลาทำการ หรือประกาศอื่น โดยไม่ต้องให้คนเปิดแอปเพิ่ม

ทีมงานเขียนประกาศในหน้าแอดมิน แล้วเห็นพรีวิวบับเบิลในแชทก่อนส่ง มี 3 รูปแบบ

1. **ข้อความ** — บับเบิลสั้นในแชท
2. **รูป** — การ์ด Flex สี่เหลี่ยม เลือกความกว้างปกติหรือเต็มแชท กดที่รูปเพื่อเปิดลิงก์ได้
3. **การ์ด** — รูปหัวข้อ หัวข้อ เนื้อหา และปุ่มเปิดลิงก์

ส่งได้ทันที บันทึกร่าง หรือตั้งเวลาไว้ก่อน รายการประกาศไล่สถานะตั้งแต่ร่าง ตั้งเวลา กำลังส่ง ส่งแล้ว ยกเลิกคิว และส่งไม่สำเร็จ คิวที่ยังไม่ถึงเวลายกเลิกได้

ฝั่ง API เขียนด้วย Go แปลงฟอร์มเป็น Flex Message แล้ว broadcast ผ่าน LINE Messaging API รูปถูกบีบอัดเป็น JPEG เก็บไว้ แล้วส่งเป็น URL แบบ https ที่ LINE ดึงได้ worker หยิบประกาศที่ถึงเวลาแล้วส่งต่อ และบันทึกว่าส่งสำเร็จหรือไม่`,
        },
        image: '/images/dona-line-oa-cover.png',
        images: [
            {
                url: '/images/dona-line-oa-cover.png',
                caption: {
                    en: 'LINE chat preview of a Flex card announcement',
                    th: 'พรีวิวแชท LINE ของประกาศแบบการ์ด Flex',
                },
                isPrimary: true,
            },
            {
                url: '/images/dona-line-oa-composer.png',
                caption: {
                    en: 'Announcement composer with a live LINE card preview',
                    th: 'หน้าเขียนประกาศ พร้อมพรีวิวการ์ดในแชท LINE',
                },
            },
            {
                url: '/images/dona-line-oa-chat.png',
                caption: {
                    en: 'What followers see in the LINE OA chat',
                    th: 'ข้อความที่ผู้ติดตามเห็นในแชท LINE OA',
                },
            },
        ],
        link: '',
        github: '',
        tags: ['LINE Messaging API', 'Flex Message', 'Go', 'Next.js', 'TypeScript', 'Supabase'],
    },
    {
        id: 'proj-001',
        slug: 'enterprise-resource-planning',
        isActive: true,
        order: 7,
        category: 'works',
        status: 'completed',
        featured: false,
        year: 2024,
        title: {
            en: '',
            th: 'ระบบการวางแผนจัดการการผลิต',
        },
        description: {
            en: '',
            th: 'ระบบ ERP ที่ครอบคลุมที่ออกแบบสำหรับการดำเนินงานการผลิตทางทหาร มีการจัดการสินค้าคงคลังขั้นสูงและความสามารถในการวางแผนการผลิต',
        },
        shortDescription: {
            en: '',
            th: 'ระบบ ERP สำหรับการผลิตทางทหารพร้อมการจัดการสินค้าคงคลัง',
        },
        descriptionLong: {
            en: '',
            th: 'พัฒนาระบบการวางแผนทรัพยากรองค์กรที่ซับซ้อนซึ่งปรับแต่งสำหรับการดำเนินงานการผลิตทางทหาร ระบบนี้รวมการจัดการสินค้าคงคลัง การจัดตารางการผลิต และการจัดสรรทรัพยากรสร้างด้วย React ในโปรเจคนี้ผมได้มีส่วนร่วมในการพัฒนาส่วนหน้าของระบบหลังบ้าน ยกตัวอย่างฟังชันก์ที่สำคัญ เช่น Database ฟังก์ชันการวางแผนการผลิต แทรกtask แบ่งtask',
        },
        image: 'https://placehold.co/800x450/313131/FFFFFF?text=ERP+System',
        banner: { hidden: true },
        images: [],
        link: '',
        github: '',
        tags: ['React', 'TypeScript', 'Tailwind CSS', 'Inventory Management'],
    },
    {
        id: 'proj-002',
        slug: 'medical-elearning-platform',
        isActive: true,
        order: 8,
        category: 'works',
        status: 'completed',
        featured: false,
        year: 2024,
        title: {
            en: 'Medical E-Learning Platform',
            th: 'แพลตฟอร์มอีเลิร์นนิงทางการแพทย์',
        },
        description: {
            en: 'Interactive e-learning platform designed for medical students with case studies.',
            th: 'แพลตฟอร์มอีเลิร์นนิงที่ออกแบบสำหรับนักศึกษาแพทย์ พร้อมกรณีศึกษาและระบบการเรียนรู้',
        },
        shortDescription: {
            en: 'Medical e-learning platform with interactive case studies.',
            th: 'แพลตฟอร์มอีเลิร์นนิงทางการแพทย์พร้อมกรณีศึกษาแบบโต้ตอบ',
        },
        descriptionLong: {
            en: 'An e-learning platform designed for medical education, helping students access study cases, interactive lessons, and progress tracking.',
            th: 'พัฒนาแพลตฟอร์มอีเลิร์นนิงสำหรับการศึกษาทางการแพทย์ เพื่อช่วยให้นักศึกษาแพทย์เข้าถึงบทเรียนและกรณีศึกษาได้อย่างสะดวก พร้อมระบบติดตามความก้าวหน้าในการเรียนรู้',
        },
        image: 'https://placehold.co/800x450/313131/FFFFFF?text=E-Learning',
        banner: { hidden: true },
        images: [],
        link: '',
        github: '',
        tags: ['React', 'Node.js', 'Golang', 'Educational Technology'],
    },
    {
        id: 'proj-billgang',
        slug: 'billgang',
        isActive: true,
        order: 2,
        category: 'works',
        status: 'completed',
        featured: true,
        year: 2026,
        title: {
            en: 'BillGang — Split Bill',
            th: 'BillGang — แอปหารบิล',
        },
        description: {
            en: 'A split-bill mobile app featuring OCR & AI receipt scanning and PromptPay QR settlement (the link is a live Web Demo for easy testing, built primarily as a Flutter mobile app).',
            th: 'แอปหารบิลที่คิดเงินตามรายการที่สั่งหรือกินจริง พร้อมระบบสแกนใบเสร็จ OCR/AI และ PromptPay QR (ลิงก์เป็น Web Demo เพื่อให้ทดลองเล่นได้ง่าย โดยตัวโปรเจกต์หลักเป็น Mobile App พัฒนาด้วย Flutter)',
        },
        shortDescription: {
            en: 'Fair split by item: pay only for what you ate (Web Demo available).',
            th: 'หารตามจริง — จ่ายเฉพาะเมนูที่ตัวเองสั่ง/กิน (มี Web Demo)',
        },
        descriptionLong: {
            en: 'BillGang helps groups split restaurant bills fairly. Instead of dividing the total equally, friends assign each menu item to the people who ordered or ate it — so someone who skipped a dish does not pay for it. Groups can create a bill, add items by hand or scan a receipt with OCR & AI, invite others via QR/link, assign items together in real time, simplify who owes whom, and pay with PromptPay QR.\n\n*(Note: The link https://billgang.click is a live Web Demo deployed for convenient testing and demonstration, while the core project was designed and developed as a mobile app with Flutter).*',
            th: 'BillGang ช่วยให้กลุ่มเพื่อนหารบิลร้านอาหารได้อย่างยุติธรรม แทนการหารยอดรวมเท่า ๆ กัน ทุกคน assign รายการอาหารให้คนที่สั่งหรือกินจริง เช่น บางคนแพ้อาหารหรือไม่ได้สั่งเมนูนั้น ก็ไม่ต้องจ่ายส่วนนั้น กลุ่มสร้างบิล เพิ่มเมนูเองหรือถ่ายใบเสร็จให้ OCR/AI อ่าน เชิญเพื่อนผ่าน QR/ลิงก์ assign พร้อมกันแบบ real-time แล้วระบบสรุปว่าใครต้องโอนให้ใครเท่าไร พร้อมสร้าง PromptPay QR\n\n*(หมายเหตุ: ลิงก์ https://billgang.click เป็นตัว Web Demo ที่ deploy ขึ้นเว็บเพื่อให้ทดลองใช้งานและเดโมระบบได้ง่ายและสะดวก โดยตัวโปรเจกต์หลักพัฒนาเป็น Mobile App ด้วย Flutter)*',
        },
        image: '/images/billgang.png',
        images: [
            {
                url: '/images/billgang.png',
                caption: {
                    en: 'BillGang — Receipt OCR & Split Bill Overview',
                    th: 'BillGang — ภาพรวมระบบสแกนใบเสร็จ OCR และการหารบิล',
                },
                isPrimary: true,
            },
            {
                url: '/images/billgang-signin-thermal.png',
                caption: {
                    en: 'Sign in — Thermal Print Edition',
                    th: 'หน้าเข้าสู่ระบบ — สไตล์ใบเสร็จ Thermal Print',
                },
            },
            {
                url: '/images/billgang-app-signin.png',
                caption: {
                    en: 'Mobile app — Sign in',
                    th: 'แอปมือถือ — หน้าเข้าสู่ระบบ',
                },
            },
            {
                url: '/images/billgang-app-active.png',
                caption: {
                    en: 'Mobile app — Active bills',
                    th: 'แอปมือถือ — บิลที่กำลังดำเนินการ',
                },
            },
            {
                url: '/images/billgang-app-completed.png',
                caption: {
                    en: 'Mobile app — Settled bills',
                    th: 'แอปมือถือ — บิลที่เคลียร์ครบแล้ว',
                },
            },
            {
                url: '/images/billgang-app-receipt.png',
                caption: {
                    en: 'Mobile app — Bill detail & per-person summary',
                    th: 'แอปมือถือ — รายละเอียดบิลและสรุปยอดรายบุคคล',
                },
            },
        ],
        link: 'https://billgang.click',
        github: 'https://github.com/TunyatapVich/cs356_billgang_project',
        tags: ['Flutter', 'Dart', 'Elysia.js', 'Bun', 'Neon DB', 'Cloudflare R2', 'PostgreSQL', 'WebSocket', 'PromptPay', 'OCR & AI'],
    },
    {
        id: 'proj-003',
        slug: 'cosi-website',
        isActive: true,
        order: 3,
        category: 'works',
        status: 'completed',
        featured: false,
        year: 2024,
        title: {
            en: '',
            th: 'เว็บไซต์ศูนย์นวัตกรรมเฉพาะทาง',
        },
        description: {
            en: '',
            th: 'เว็บไซต์ที่ทันสมัยและตอบสนองสำหรับห้องปฏิบัติการศูนย์นวัตกรรมเฉพาะทาง แสดงโครงการวิจัย กิจกรรม และโครงการส่งผลกระทบต่อชุมชน',
        },
        shortDescription: {
            en: '',
            th: 'เว็บไซต์ห้องปฏิบัติการมหาวิทยาลัยแสดงโครงการวิจัย',
        },
        descriptionLong: {
            en: '',
            th: 'ออกแบบและพัฒนาเว็บไซต์ที่ครอบคลุมสำหรับห้องปฏิบัติการศูนย์นวัตกรรมเฉพาะทาง (CoSI) ที่มหาวิทยาลัยกรุงเทพ เว็บไซต์ทำหน้าที่เป็นศูนย์กลางดิจิทัลสำหรับการแสดงโครงการวิจัยที่กำลังดำเนินอยู่ กิจกรรมที่จะเกิดขึ้น และผลกระทบของศูนย์ต่อนวัตกรรมทางสังคม คุณสมบัติรวมถึงแกลเลอรีพอร์ตโฟลิโอโครงการ ระบบการจัดการกิจกรรม ฐานข้อมูลสิ่งพิมพ์วิจัย โปรไฟล์สมาชิกทีม และระบบติดต่อแบบโต้ตอบ',
        },
        image: '/images/cosi-website.png',
        images: [
            { url: '/images/cosi-website.png', isPrimary: true },
            { url: '/images/cosi-website-2.png' },
        ],
        link: 'https://cosi.bu.ac.th',
        github: '',
        tags: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive Design'],
    },
    {
        id: 'proj-004',
        slug: 'personal-portfolio',
        isActive: false,
        order: 4,
        category: 'works',
        status: 'completed',
        featured: true,
        year: 2024,
        title: {
            en: 'Personal Portfolio',
            th: 'พอร์ตโฟลิโอส่วนตัว',
        },
        description: {
            en: '',
            th: 'เว็บไซต์ผลงานส่วนตัวเพื่อแสดงโปรเจค ทักษะ และประสบการณ์',
        },
        shortDescription: {
            en: '',
            th: 'เว็บไซต์ผลงานส่วนตัวสร้างด้วย React และ Tailwind CSS.',
        },
        descriptionLong: {
            en: '',
            th: 'เว็บไซต์ผลงานส่วนตัวที่ออกแบบมาเพื่อแสดงโปรเจค ทักษะ และประสบการณ์ทางวิชาชีพของผม เว็บไซต์มีการออกแบบส่วนต่างๆ การแสดงโปรเจค ทักษะ และข้อมูลการติดต่อ สร้างขึ้นโดยใช้ React และ Tailwind CSS สำหรับการจัดแต่งอย่างรวดเร็วและการตอบสนอง ยกตัวอย่างฟังชันก์ที่สำคัญ เช่น Dark mode, Language switcher',
        },
        image: '/images/personal-portfolio.png',
        images: [{ url: '/images/personal-portfolio.png', isPrimary: true }],
        link: 'https://www.aphsx.site/th',
        github: 'https://github.com/aphsix/Portfolio',
        tags: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive Design'],
    },
    {
        id: 'proj-005',
        slug: 'tourism-website',
        isActive: true,
        order: 9,
        category: 'works',
        status: 'completed',
        featured: false,
        year: 2024,
        title: {
            en: '',
            th: 'เว็บไซต์ท่องเที่ยว',
        },
        description: {
            en: '',
            th: 'เว็บไซต์ท่องเที่ยวที่มีชีวิตชีวาเพื่อส่งเสริมสถานที่ท่องเที่ยวในท้องถิ่น กิจกรรม และคู่มือการเดินทาง สร้างด้วย Next.js และจัดแต่งด้วย Tailwind CSS',
        },
        shortDescription: {
            en: '',
            th: 'เว็บไซต์ท่องเที่ยวสร้างด้วย Next.js และ Tailwind CSS.',
        },
        descriptionLong: {
            en: '',
            th: 'เว็บไซต์ท่องเที่ยวที่ออกแบบมาเพื่อส่งเสริมสถานที่ท่องเที่ยวในท้องถิ่น กิจกรรม และคู่มือการเดินทาง เว็บไซต์มีการออกแบบที่มีสีสันและน่าสนใจ พร้อมส่วนต่างๆ สำหรับจุดหมายปลายทางยอดนิยม กิจกรรมที่จะเกิดขึ้น เคล็ดลับการเดินทาง และบทวิจารณ์ของผู้ใช้',
        },
        image: 'https://placehold.co/800x450/313131/FFFFFF?text=Tourism',
        banner: { hidden: true },
        images: [],
        link: '',
        github: '',
        tags: ['Next.js', 'Tailwind CSS', 'Golang', 'JavaScript', 'Responsive Design'],
    },
    {
        id: 'proj-ml-prediction',
        slug: 'ml-prediction-1moby',
        isActive: true,
        order: 6,
        category: 'works',
        status: 'completed',
        featured: true,
        year: 2026,
        title: {
            en: 'Moby Analytics — 1moby',
            th: 'Moby Analytics — โปรเจคจบร่วม 1moby',
        },
        description: {
            en: 'Capstone project with 1moby — a web and ML platform for customer behavior analytics and predictive insights.',
            th: 'โปรเจคจบที่พัฒนาร่วม 1moby แพลตฟอร์มเว็บและ ML สำหรับวิเคราะห์และทำนายพฤติกรรมลูกค้า',
        },
        shortDescription: {
            en: 'Customer analytics and ML prediction platform.',
            th: 'แพลตฟอร์มวิเคราะห์และทำนายพฤติกรรมลูกค้าด้วย ML',
        },
        descriptionLong: {
            en: 'A capstone project developed in collaboration with 1moby. The platform ingests business data, applies ML models for predictive analytics, and presents results through a web dashboard and API.',
            th: 'โปรเจคจบที่พัฒนาร่วมกับ 1moby ระบบรับข้อมูลธุรกิจ ใช้โมเดล ML วิเคราะห์เชิงทำนาย และแสดงผลผ่าน dashboard กับ API',
        },
        image: '/images/ml-prediction.png',
        images: [{ url: '/images/ml-prediction.png', isPrimary: true }],
        link: '',
        github: '',
        tags: ['Machine Learning', 'Next.js', 'Elysia.js', 'FastAPI', 'LightGBM', 'PostgreSQL'],
    },
    {
        id: 'proj-006',
        slug: '3d-trajectory-control',
        isActive: true,
        order: 4,
        category: 'works',
        status: 'completed',
        featured: true,
        year: 2025,
        title: {
            en: 'Howitzer Fire Control System',
            th: 'ระบบอำนวยการยิงโฮวิตเซอร์',
        },
        description: {
            en: 'A system that computes howitzer firing tables — range, elevation, deflection, and corrections for weather and ammunition — to produce fire control data for accurate indirect fire.',
            th: 'ระบบคำนวณตารางยิง (Firing Table) ของปืนใหญ่โฮวิตเซอร์ เพื่อหาค่าระยะ มุมเงย มุมเล็ง และค่าแก้จากสภาพอากาศกับกระสุน สำหรับใช้เป็นข้อมูลอำนวยการยิง',
        },
        shortDescription: {
            en: 'Howitzer firing-table computation for fire control data.',
            th: 'ระบบคำนวณตารางยิงโฮวิตเซอร์สำหรับข้อมูลอำนวยการยิง',
        },
        descriptionLong: {
            en: `Software that automates howitzer firing-table calculation for technical fire control. Instead of looking up printed tabular firing tables by hand, the system computes range–elevation relationships and applies corrections for nonstandard conditions such as wind, air density, temperature, and projectile weight.`,
            th: `ซอฟต์แวร์คำนวณตารางยิง (Firing Table) สำหรับอำนวยการยิงโฮวิตเซอร์ แทนการเปิดตารางยิงแบบกระดาษด้วยมือ ระบบคำนวณความสัมพันธ์ระหว่างระยะกับมุมเงย และปรับแก้ค่าจากสภาพที่ไม่เป็นมาตรฐาน เช่น ลม ความหนาแน่นอากาศ อุณหภูมิ และน้ำหนักกระสุน`,
        },
        image: '/images/howitzer-fire-control.png',
        images: [
            {
                url: '/images/howitzer-fire-control.png',
                caption: { en: '', th: 'ระบบอำนวยการยิงโฮวิตเซอร์' },
                isPrimary: true,
            },
        ],
        link: '',
        github: '',
        tags: ['React', 'TypeScript', 'Electron', '3D Graphics', 'Data Analytics', 'Mathematical Modeling'],
    },
    {
        id: 'proj-simple-bank',
        slug: 'simple-bank',
        isActive: true,
        order: 7,
        category: 'works',
        status: 'in-progress',
        featured: true,
        year: 2026,
        title: {
            en: 'Simple Bank — Core Banking & Transfer Engine',
            th: 'Simple Bank — ระบบจัดการธุรกรรมและการโอนเงินจำลอง',
        },
        description: {
            en: 'A backend banking web service developed in Go and PostgreSQL to master core backend engineering: ACID database transactions, concurrency deadlock prevention, double-entry ledger bookkeeping, and PASETO token authentication.',
            th: 'โปรเจกต์ Backend จำลองระบบธุรกรรมธนาคาร พัฒนาด้วย Go (Golang) และ PostgreSQL เพื่อฝึกฝนทักษะ Backend เชิงลึก: การจัดการ Database Transaction แบบ ACID, การแก้ปัญหา Deadlock เมื่อมีคำสั่งโอนเงินพร้อมกัน (Concurrency), ระบบบัญชีคู่ (Double-entry Ledger) และความปลอดภัยด้วย PASETO Token',
        },
        shortDescription: {
            en: 'A high-concurrency banking engine in Go and PostgreSQL, focusing on ACID transactions, deadlock prevention, and PASETO security.',
            th: 'ระบบจำลองธุรกรรมธนาคารด้วย Go และ PostgreSQL โฟกัสเรื่อง ACID Transactions, Deadlock Prevention และความปลอดภัยด้วย PASETO',
        },
        descriptionLong: {
            en: `Simple Bank is a backend engineering project built from scratch with Go (Golang) and PostgreSQL. It was designed as an intensive deep-dive to master core backend concepts, database reliability, and financial-grade system design.

### 🎯 Key Learning Focus & Engineering Practices

1. **ACID Transactions & Deadlock Prevention**:
   - Implemented money transfer operations inside strict database transactions to guarantee atomicity and consistency.
   - Solved tricky concurrency deadlocks during concurrent bidirectional transfers between accounts (e.g., Account A sending to B while Account B sends to A simultaneously) by enforcing **consistent lock ordering** (always locking the lower account ID first).

2. **Double-Entry Bookkeeping & Audit Trail**:
   - Designed ledger tables (\`transfers\` and \`entries\`) following double-entry bookkeeping principles. Every balance change produces immutable debit and credit entries rather than raw balance overwrites.

3. **Modern Token Authentication (PASETO)**:
   - Implemented PASETO (Platform-Agnostic Security Tokens) with symmetric encryption (v2.local), providing stronger cryptographic security and eliminating common JWT attack vectors.
   - Added password hashing with \`bcrypt\` and Gin authorization middleware to enforce strict account ownership.

4. **Layered Architecture & Strict Validation**:
   - Structured the project into clean layers: HTTP/API Handlers, Store/DB Transaction layer, Token Maker, and Utilities.
   - Built custom request binding validators for currency verification (\`USD\`, \`EUR\`, \`CAD\`).

5. **Automated Testing & Concurrency Verification**:
   - Wrote comprehensive unit tests and concurrency tests using Go testing and \`testify\`, firing concurrent goroutines to verify that account balances remain mathematically correct under heavy race conditions.

6. **DevOps & Tooling**:
   - Managed local PostgreSQL instances via Docker and Docker Compose.
   - Automated schema migrations with \`golang-migrate\` and unified developer workflows with a clean \`Makefile\`.`,
            th: `Simple Bank เป็นโปรเจกต์ Backend Engineering ที่สร้างขึ้นด้วยภาษา Go (Golang) และ PostgreSQL โดยมีเป้าหมายหลักคือการฝึกฝนและทำความเข้าใจแก่นของการพัฒนาระบบ Backend ระดับ Production โดยเฉพาะระบบการเงินที่มีความอ่อนไหวสูงเรื่องความถูกต้องของข้อมูล (Data Consistency) และการรองรับคำสั่งพร้อมกันจำนวนมาก (High Concurrency)

### 🎯 เป้าหมายในการฝึกฝนและสิ่งที่ได้ลงมือทำจริง

1. **การจัดการ ACID Transactions และแก้ปัญหา Deadlock**:
   - ออกแบบระบบโอนเงินผ่าน Database Transaction เพื่อให้แน่ใจว่าเงินถูกตัดและเพิ่มพร้อมกันอย่างถูกต้อง (Atomicity)
   - แก้ปัญหา **Cycle Deadlock** จากการโอนเงินสวนทางกันพร้อมกัน (เช่น บัญชี 1 โอนให้ 2 ในขณะที่บัญชี 2 โอนให้ 1 พร้อมกัน) ด้วยเทคนิค **Strict Consistent Lock Ordering** โดยจัดลำดับให้ Transaction เข้าไปล็อก Row ของ Account ID ที่น้อยกว่าก่อนเสมอ ไม่ว่าจะโอนไปทิศทางไหน

2. **ระบบบัญชีคู่ (Double-Entry Bookkeeping Ledger)**:
   - บันทึกการเคลื่อนไหวของเงินลงในตาราง \`transfers\` และ \`entries\` ตามหลักการทางบัญชี ทุกยอดเงินเข้า-ออกมีประวัติที่ตรวจสอบย้อนหลังได้ (Audit Trail) โดยไม่มีการแก้ไขหรือลบยอดเงินเดิมโดยตรง

3. **ความปลอดภัยและการยืนยันตัวตนด้วย PASETO**:
   - เลือกใช้ **PASETO (Platform-Agnostic Security Tokens)** ที่ใช้ Symmetric Encryption (v2.local) ซึ่งมีความปลอดภัยสูงและลดช่องโหว่เมื่อเทียบกับ JWT ทั่วไป
   - เข้ารหัสรหัสผ่านด้วย \`bcrypt\` และสร้าง Custom Auth Middleware ตรวจสอบสิทธิ์เจ้าของบัญชีอย่างรัดกุม

4. **สถาปัตยกรรมโค้ดและการตรวจสอบข้อมูล (Clean Architecture & Validation)**:
   - จัดโครงสร้างโค้ดแบบแยกเลเยอร์ชัดเจน: API Router/Handler, DB Store/Transaction, Token Maker และ Util
   - สร้าง Custom Validator สำหรับตรวจสอบความถูกต้องของรหัสสกุลเงิน (Currency Validation เช่น USD, EUR, CAD) ในระดับ Request Payload

5. **การทดสอบความถูกต้องและ Concurrency Test**:
   - เขียน Unit Test และ Concurrency Test ด้วย Go \`testing\` + \`testify\` โดยยิงคำสั่งโอนเงินคู่ขนานผ่าน Goroutines หลายรายการพร้อมกัน เพื่อพิสูจน์ว่ายอดเงินคงเหลือถูกต้อง 100% และไม่มี Race Condition

6. **DevOps & Database Migrations**:
   - รัน PostgreSQL ใน Container ด้วย Docker Compose
   - จัดการ Version ของ Database Schema ด้วย \`golang-migrate\` และรวมคำสั่งอำนวยความสะดวกไว้ใน \`Makefile\``,
        },
        image: '/images/simple-bank-docker-compose.png',
        images: [
            {
                url: '/images/simple-bank-docker-compose.png',
                caption: {
                    en: 'Docker Compose Deployment & Database Auto-Migration with golang-migrate',
                    th: 'การรันบริการทั้งระบบด้วย Docker Compose พร้อมระบบ Database Migration อัตโนมัติ',
                },
                isPrimary: true,
            },
            {
                url: '/images/simple-bank-transfer-api.png',
                caption: {
                    en: 'Money Transfer Transaction API: Atomic transfer with double-entry balance updates',
                    th: 'API โอนเงิน (POST /transfers): ทำงานแบบ Database Transaction พร้อมบันทึกรายการบัญชีคู่',
                },
            },
            {
                url: '/images/simple-bank-register-api.png',
                caption: {
                    en: 'User Registration API: Password hashing with bcrypt & user creation',
                    th: 'API สมัครสมาชิกผู้ใช้งาน (POST /users): แฮชรหัสผ่านด้วย bcrypt และบันทึกลงฐานข้อมูล',
                },
            },
            {
                url: '/images/simple-bank-login-paseto.png',
                caption: {
                    en: 'PASETO Authentication API: Login & asymmetric/symmetric token generation',
                    th: 'API เข้าสู่ระบบ (POST /users/login): ตรวจสอบรหัสผ่านและสร้าง PASETO Token',
                },
            },
            {
                url: '/images/simple-bank-create-account-api.png',
                caption: {
                    en: 'Create Bank Account API: Creating authenticated user account with currency validation',
                    th: 'API เปิดบัญชีธนาคาร (POST /accounts): ผูกกับ Token ของ User พร้อมตรวจสอบสกุลเงิน',
                },
            },
            {
                url: '/images/simple-bank-gin-server.png',
                caption: {
                    en: 'Gin HTTP Server Routing & Middleware Setup',
                    th: 'การตั้งค่า Router, Handler และ Middleware ของ Gin HTTP Web Framework',
                },
            },
            {
                url: '/images/simple-bank-transfer-tx.png',
                caption: {
                    en: 'Concurrent Money Transfer Test (TestTransferTx): Validating ledger & balance consistency',
                    th: 'การทดสอบจำลองคำสั่งโอนเงินคู่ขนาน (TestTransferTx): ตรวจสอบยอดเงินและความถูกต้องของระบบบัญชีคู่',
                },
            },
            {
                url: '/images/simple-bank-deadlock-test.png',
                caption: {
                    en: 'Deadlock Prevention Test (TestTransferTxDeadlock): Bidirectional concurrent transfers passed',
                    th: 'การทดสอบป้องกันปัญหา Deadlock (TestTransferTxDeadlock): ทดสอบโอนเงินสวนทางกันพร้อมกัน ผ่าน 100%',
                },
            },
            {
                url: '/images/simple-bank-test-crud.png',
                caption: {
                    en: 'Database CRUD Unit Tests & Code Coverage',
                    th: 'การทดสอบ Unit Test สำหรับ CRUD ฐานข้อมูล พร้อมรายงาน Test Coverage',
                },
            },
        ],
        link: '',
        github: 'https://github.com/aphsx/simplebank',
        tags: ['Go', 'PostgreSQL', 'Docker', 'Gin', 'PASETO', 'RESTful API', 'ACID Transactions', 'Concurrency'],
    },
    {
        id: 'proj-better-deal',
        slug: 'better-deal',
        isActive: true,
        order: 5,
        category: 'works',
        status: 'completed',
        featured: true,
        year: 2026,
        title: {
            en: 'Better Deal — Unit Price Comparison',
            th: 'Better Deal — เว็บคำนวณเปรียบเทียบความคุ้มค่า',
        },
        description: {
            en: 'A responsive pastel web app that calculates and compares unit prices between two items to determine the most cost-effective deal.',
            th: 'เว็บแอปเปรียบเทียบราคาสินค้า 2 ชิ้น เพื่อหาว่าอันไหนคุ้มค่าและประหยัดกว่ากัน ออกแบบสไตล์มินิมอลพาสเทล พร้อมคำนวณราคาต่อหน่วยและส่วนต่างอัตโนมัติ',
        },
        shortDescription: {
            en: 'Unit price comparison web app to determine the better deal instantly.',
            th: 'เว็บแอปคำนวณเปรียบเทียบราคาต่อหน่วย ชิ้นไหนคุ้มและประหยัดกว่ากัน',
        },
        descriptionLong: {
            en: `Better Deal is a lightweight, responsive web application built to help consumers make smarter and more economical buying decisions by comparing two items side by side.

### 🎯 Key Features & Capabilities
1. **Real-time Unit Price Calculation**:
   - Calculates the cost per unit (per gram, ml, or piece) on the fly as values are entered.
2. **Visual Value Comparison**:
   - Automatically highlights the more cost-effective product with an animated crown badge (👑 คุ้มกว่า).
   - Computes exact monetary savings and percentage difference between the two choices.
3. **Clean Pastel UI / UX**:
   - Designed with an approachable, minimal pastel palette (Pink vs. Sky Blue) styled using Tailwind CSS and custom typography (Fredoka & Itim).`,
            th: `Better Deal เป็นเว็บแอปพลิเคชันคำนวณความคุ้มค่าที่พัฒนาขึ้นเพื่อช่วยให้ผู้บริโภคสามารถเปรียบเทียบราคาสินค้า 2 ชิ้นได้อย่างสะดวกรวดเร็ว ช่วยตัดสินใจเลือกซื้อสินค้าที่คุ้มค่าและประหยัดเงินได้มากที่สุด

### 🎯 ฟีเจอร์หลักและการพัฒนา
1. **คำนวณราคาต่อหน่วยแบบ Real-time**:
   - คำนวณราคาต่อหน่วย (บาทต่อกรัม, มล., หรือชิ้น) ให้อัตโนมัติทันทีที่กรอกราคาและปริมาณ
2. **ระบบวิเคราะห์เปรียบเทียบความคุ้มค่า**:
   - แสดงป้ายมงกุฎ (👑 คุ้มกว่า) ให้สินค้าที่คุ้มค่ากว่าทันที
   - คำนวณส่วนต่างราคาต่อหน่วยและเปอร์เซ็นต์ที่ประหยัดได้ พร้อมปุ่มล้างข้อมูลที่สะดวก
3. **ดีไซน์มินิมอลพาสเทล (Pastel UI)**:
   - ออกแบบโทนสีน่ารัก สบายตา ฝั่งชมพูพาสเทล vs ฟ้าพาสเทล ด้วย Tailwind CSS และฟอนต์ Fredoka กับ Itim รองรับการแสดงผล Responsive ทั้งบนสมาร์ทโฟนและเดสก์ท็อป`,
        },
        image: '/images/better-deal.png',
        images: [
            {
                url: '/images/better-deal.png',
                caption: {
                    en: 'Better Deal — Real-time Unit Price Comparison Calculator Interface',
                    th: 'หน้าจอคำนวณเปรียบเทียบราคาต่อหน่วย Better Deal พร้อมระบบคำนวณความคุ้มค่าแบบ Real-time',
                },
                isPrimary: true,
            },
        ],
        link: 'https://deal-sooty.vercel.app/',
        github: 'https://github.com/aphsx/better-deal-calc',
        tags: ['JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'Web Development'],
    },
]

