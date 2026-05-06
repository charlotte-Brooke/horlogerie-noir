// ===== HORLOGERIE NOIR — WATCH CATALOG =====
// TRENDING WATCHES 2025–2026
// Source: Chrono24 Bestsellers 2025, Bob's Watches Sales Data, Bezel Top Collections
//
// ─── HOW TO ADD YOUR REAL WATCH PHOTOS ───────────────────────────────────────
//  1. Create a folder called  images/watches/  next to index.html
//  2. Save your photo using the EXACT filename shown in img: "..." below
//  3. Recommended: 800×800px, JPG or PNG, square crop on neutral background
//  If a photo is missing, the site auto-shows a fallback watch image — nothing breaks.
// ─────────────────────────────────────────────────────────────────────────────

const WATCHES = [

  // ══════════════════════════════════════════
  // ROLEX — #1 brand globally
  // ══════════════════════════════════════════
  {
    id:1, brand:"Rolex", model:"GMT-Master II Batman", ref:"126710BLNR",
    price:16800, category:["midrange","sport","rolex"],
    img:"images/watches/rolex-gmt-batman-126710blnr.jpg",
    case:"40mm Oystersteel", movement:"Cal. 3285 · 70hr Reserve", year:2020,
    desc:"#1 best-selling watch on Chrono24 US 2025. Iconic 'Batman' blue/black Cerachrom bezel on Jubilee bracelet. Dual time-zone tracking.",
    stock:"limited", badge:"#1 CHRONO24"
  },
  {
    id:2, brand:"Rolex", model:"Submariner Date", ref:"126610LN",
    price:14000, category:["midrange","sport","rolex"],
    img:"images/watches/rolex-submariner-126610ln.jpg",
    case:"41mm Oystersteel", movement:"Cal. 3235 · 70hr Reserve", year:2020,
    desc:"The world's most iconic dive watch. 300m WR, black Cerachrom bezel. Top 3 globally every year — the default luxury watch.",
    stock:"in-stock", badge:"ALL-TIME ICON"
  },
  {
    id:3, brand:"Rolex", model:"Datejust 41", ref:"126334",
    price:11500, category:["midrange","dress","sport","rolex"],
    img:"images/watches/rolex-datejust-41-126334.jpg",
    case:"41mm Oystersteel + White Gold", movement:"Cal. 3235 · 70hr Reserve", year:2021,
    desc:"Rolex's #1 bestseller by volume. Cyclops date lens, Jubilee bracelet, fluted bezel. The watch that defined modern luxury.",
    stock:"in-stock", badge:"ROLEX #1"
  },
  {
    id:4, brand:"Rolex", model:"Daytona Cosmograph", ref:"126500LN",
    price:28500, category:["midrange","sport","rolex"],
    img:"images/watches/rolex-daytona-126500ln.jpg",
    case:"40mm Oystersteel", movement:"Cal. 4131 · 72hr Reserve", year:2023,
    desc:"Demand up 81.9% in 2025. Black ceramic bezel, new Caliber 4131. The most coveted chronograph — unobtainium at retail.",
    stock:"limited", badge:"HOT 🔥"
  },
  {
    id:5, brand:"Rolex", model:"Submariner No Date", ref:"124060",
    price:10800, category:["midrange","sport","rolex"],
    img:"images/watches/rolex-submariner-nodate-124060.jpg",
    case:"41mm Oystersteel", movement:"Cal. 3230 · 70hr Reserve", year:2020,
    desc:"The purist's Sub. No date, no clutter — editors' choice worldwide. The cleanest expression of the iconic dive watch.",
    stock:"in-stock", badge:null
  },
  {
    id:6, brand:"Rolex", model:"GMT-Master II Pepsi", ref:"126710BLRO",
    price:17500, category:["midrange","sport","rolex"],
    img:"images/watches/rolex-gmt-pepsi-126710blro.jpg",
    case:"40mm Oystersteel", movement:"Cal. 3285 · 70hr Reserve", year:2018,
    desc:"Red/blue 'Pepsi' Cerachrom bezel — the traveler's icon. Perpetual top-seller alongside the Batman. Tracks two time zones.",
    stock:"in-stock", badge:null
  },
  {
    id:7, brand:"Rolex", model:"Day-Date 40 President", ref:"228238",
    price:68000, category:["luxury","dress","rolex"],
    img:"images/watches/rolex-daydate-40-228238.jpg",
    case:"40mm 18K Yellow Gold", movement:"Cal. 3255 · 70hr Reserve", year:2021,
    desc:"Worn by presidents, kings, and world champions. The most prestigious Rolex — gold President bracelet, day spelled out at 12.",
    stock:"limited", badge:"PRESIDENTIAL"
  },
  {
    id:31, brand:"Rolex", model:"Sky-Dweller Rose Gold", ref:"336935",
    price:48500, category:["luxury","dress","rolex"],
    img:"images/watches/rolex-sky-dweller-336935.jpg",
    case:"42mm Everose Gold", movement:"Cal. 9002 · 72hr Reserve", year:2022,
    desc:"Rolex's most complicated watch — annual calendar and dual time zone in 18K Everose gold. The pinnacle of Rolex sophistication.",
    stock:"limited", badge:"ULTRA RARE"
  },
  {
    id:32, brand:"Rolex", model:"Explorer II", ref:"226570",
    price:12800, category:["midrange","sport","rolex"],
    img:"images/watches/rolex-explorer-ii-226570.jpg",
    case:"42mm Oystersteel", movement:"Cal. 3285 · 70hr Reserve", year:2021,
    desc:"The caver's and explorer's choice. 42mm case, fixed 24-hour bezel, bright orange hand for AM/PM distinction. Rugged perfection.",
    stock:"in-stock", badge:null
  },
  {
    id:33, brand:"Rolex", model:"Datejust 36 Wimbledon", ref:"126234",
    price:9800, category:["midrange","dress","rolex"],
    img:"images/watches/rolex-datejust-36-wimbledon.jpg",
    case:"36mm Oystersteel + White Gold", movement:"Cal. 3235 · 70hr Reserve", year:2020,
    desc:"The iconic 'Wimbledon' slate grey roman numeral dial. Timeless 36mm proportions — the perfect dress watch for any wrist size.",
    stock:"in-stock", badge:"CLASSIC"
  },
  {
    id:34, brand:"Rolex", model:"Yacht-Master 40", ref:"126621",
    price:22000, category:["midrange","sport","rolex"],
    img:"images/watches/rolex-yacht-master-126621.jpg",
    case:"40mm Oystersteel + Everose Gold", movement:"Cal. 3235 · 70hr Reserve", year:2019,
    desc:"Two-tone Rolesor with Everose gold bi-directional bezel. Sophisticated nautical soul — the luxury sport watch for sea lovers.",
    stock:"in-stock", badge:"TWO-TONE"
  },

  // ══════════════════════════════════════════
  // TUDOR
  // ══════════════════════════════════════════
  {
    id:8, brand:"Tudor", model:"Black Bay 58", ref:"M79030N-0001",
    price:4300, category:["midrange","sport"],
    img:"images/watches/tudor-black-bay-58-79030n.jpg",
    case:"39mm Stainless Steel", movement:"Cal. MT5402 · 70hr Reserve", year:2019,
    desc:"#1 most popular luxury watch 2025 by units sold (Bob's Watches). Vintage 39mm proportions, gilt indices. Unbeatable value.",
    stock:"in-stock", badge:"MOST POPULAR"
  },
  {
    id:9, brand:"Tudor", model:"Black Bay 54", ref:"M79000N-0001",
    price:4050, category:["midrange","sport"],
    img:"images/watches/tudor-black-bay-54-79000n.jpg",
    case:"37mm Stainless Steel", movement:"Cal. MT5400 · 70hr Reserve", year:2023,
    desc:"Fastest growing Tudor in 2025. The 37mm vintage Sub — perfectly proportioned, rooted in 1954 Tudor heritage. Price up 13%.",
    stock:"in-stock", badge:"NEW FAVOURITE"
  },
  {
    id:10, brand:"Tudor", model:"Black Bay GMT", ref:"M79830RB-0001",
    price:4350, category:["midrange","sport"],
    img:"images/watches/tudor-black-bay-gmt-79830rb.jpg",
    case:"41mm Stainless Steel", movement:"Cal. MT5652 · 70hr Reserve", year:2018,
    desc:"Best-value GMT on the market. Red/blue 24-hour bezel, in-house MT5652 with GMT function. Tudor's most technical sport watch.",
    stock:"in-stock", badge:"BEST VALUE GMT"
  },
  {
    id:11, brand:"Tudor", model:"Pelagos FXD", ref:"M25707B/21-0001",
    price:4700, category:["midrange","sport"],
    img:"images/watches/tudor-pelagos-fxd-25707b.jpg",
    case:"42mm Titanium", movement:"Cal. MT5602 · 70hr Reserve", year:2022,
    desc:"Military-spec dive watch. Fixed bars inspired by Tudor's French Navy contract. Featherlight titanium case, 200m WR.",
    stock:"limited", badge:"MILITARY"
  },
  {
    id:35, brand:"Tudor", model:"Black Bay Chrono", ref:"M79360N-0001",
    price:5500, category:["midrange","sport"],
    img:"images/watches/tudor-black-bay-chrono-79360n.jpg",
    case:"41mm Stainless Steel", movement:"Cal. MT5813 · 70hr Reserve", year:2021,
    desc:"In-house column-wheel chronograph co-developed with Breguet. The most affordable in-house chrono in luxury watchmaking.",
    stock:"in-stock", badge:"CHRONO KING"
  },

  // ══════════════════════════════════════════
  // OMEGA
  // ══════════════════════════════════════════
  {
    id:12, brand:"Omega", model:"Seamaster Diver 300M Bond 60th", ref:"210.30.42.20.03.002",
    price:6300, category:["midrange","sport","omega"],
    img:"images/watches/omega-seamaster-bond60.jpg",
    case:"42mm Stainless Steel", movement:"Cal. 8806 Co-Axial · 55hr Reserve", year:2022,
    desc:"Demand up 81.3% — #1 Omega of 2025. Blue wave dial, animated Bond caseback. The James Bond 60th Anniversary Seamaster.",
    stock:"in-stock", badge:"BOND EDITION"
  },
  {
    id:13, brand:"Omega", model:"Speedmaster Moonwatch Professional", ref:"310.30.42.50.01.001",
    price:7000, category:["midrange","sport","omega"],
    img:"images/watches/omega-speedmaster-moonwatch.jpg",
    case:"42mm Stainless Steel", movement:"Cal. 3861 Master Chronometer · Manual wind", year:2021,
    desc:"The only watch worn on the Moon. Top 3 Omega on Chrono24 every year. Co-Axial Master Chronometer, METAS certified.",
    stock:"in-stock", badge:"MOON ICON"
  },
  {
    id:14, brand:"Omega", model:"Seamaster Aqua Terra 150M", ref:"220.10.41.21.03.001",
    price:6300, category:["midrange","sport","dress","omega"],
    img:"images/watches/omega-aqua-terra-220.jpg",
    case:"41mm Stainless Steel", movement:"Cal. 8900 Master Chronometer · 60hr Reserve", year:2021,
    desc:"The refined daily-wear Omega. Teak-pattern dial, 150m WR, METAS-certified. Seamlessly dresses up or down.",
    stock:"in-stock", badge:null
  },
  {
    id:15, brand:"Omega × Swatch", model:"MoonSwatch Mission to the Moon", ref:"SO33M100",
    price:260, category:["budget","sport","omega"],
    img:"images/watches/moonswatch-mission-moon.jpg",
    case:"42mm Bioceramic", movement:"Swatch Quartz Module", year:2022,
    desc:"The collab that broke the internet. #1 most popular Omega-family watch on Chrono24. Bioceramic Moonwatch for $260.",
    stock:"in-stock", badge:"VIRAL 🔥"
  },
  {
    id:36, brand:"Omega", model:"Constellation Co-Axial 38mm", ref:"131.10.39.20.02.001",
    price:5400, category:["midrange","dress","omega"],
    img:"images/watches/omega-constellation-131.jpg",
    case:"38mm Stainless Steel", movement:"Cal. 8800 Master Chronometer · 55hr Reserve", year:2020,
    desc:"The elegant face of Omega. Star-set diamond hour markers, integrated brushed bracelet, METAS-certified movement. Effortless glamour.",
    stock:"in-stock", badge:null
  },
  {
    id:37, brand:"Omega", model:"De Ville Tourbillon", ref:"505.53.38.21.52.001",
    price:58000, category:["luxury","dress","omega"],
    img:"images/watches/omega-deville-tourbillon.jpg",
    case:"38mm 18K Sedna Gold", movement:"Cal. 2636 Tourbillon · Manual wind", year:2023,
    desc:"Omega's horological masterpiece. Flying tourbillon in 18K Sedna gold with Co-Axial precision. Haute horology at its finest.",
    stock:"limited", badge:"TOURBILLON"
  },
  {
    id:38, brand:"Omega", model:"Speedmaster Dark Side of the Moon", ref:"311.92.44.51.01.003",
    price:9400, category:["midrange","sport","omega"],
    img:"images/watches/omega-speedmaster-dark-side.jpg",
    case:"44.25mm Black Ceramic", movement:"Cal. 9300 Co-Axial · 60hr Reserve", year:2022,
    desc:"Full black ceramic case and bracelet — the darkest Moonwatch. Skeleton dial reveals the bi-compax movement. Dramatic and bold.",
    stock:"in-stock", badge:"ALL-BLACK"
  },

  // ══════════════════════════════════════════
  // CARTIER
  // ══════════════════════════════════════════
  {
    id:16, brand:"Cartier", model:"Santos de Cartier Medium", ref:"WSSA0029",
    price:7350, category:["midrange","dress","sport"],
    img:"images/watches/cartier-santos-wssa0029.jpg",
    case:"35.1×41.9mm Stainless Steel", movement:"Cal. 1847 MC Automatic", year:2019,
    desc:"#1 Cartier on Chrono24 2025. QuickSwitch bracelet/strap system. Born 1904, still defining cool — Gen Z and collectors united.",
    stock:"in-stock", badge:"GEN Z #1"
  },
  {
    id:17, brand:"Cartier", model:"Tank Must Large", ref:"WSTA0052",
    price:3350, category:["midrange","dress"],
    img:"images/watches/cartier-tank-must-wsta0052.jpg",
    case:"33.7×25.5mm Stainless Steel", movement:"Quartz", year:2021,
    desc:"Dress watch sales up 44% with under-35 buyers. The gender-neutral Tank — a century of relevance, no expiry date.",
    stock:"in-stock", badge:"TRENDING"
  },
  {
    id:39, brand:"Cartier", model:"Ballon Bleu de Cartier 40mm", ref:"W69012Z4",
    price:8200, category:["midrange","dress"],
    img:"images/watches/cartier-ballon-bleu-40.jpg",
    case:"40mm Stainless Steel", movement:"Cal. 1847 MC Automatic", year:2020,
    desc:"Cartier's rounded masterpiece — the iconic sapphire-set crown at 3 o'clock. Romantic curves, automatic movement. Quintessentially French.",
    stock:"in-stock", badge:"BESTSELLER"
  },
  {
    id:40, brand:"Cartier", model:"Panthère de Cartier Medium", ref:"WSPN0015",
    price:5250, category:["midrange","dress"],
    img:"images/watches/cartier-panthere-wspn0007.jpg",
    case:"27×37mm Stainless Steel", movement:"Quartz", year:2022,
    desc:"The panther bracelet that defined decades of glamour. Supple steel links, sapphire crown. A statement of effortless luxury.",
    stock:"in-stock", badge:"ICONIC"
  },
  {
    id:41, brand:"Cartier", model:"Tank Louis Cartier 18K Gold", ref:"WGTA0023",
    price:18500, category:["luxury","dress"],
    img:"images/watches/cartier-tank-louis-gold.jpg",
    case:"29.5×37.5mm 18K Yellow Gold", movement:"Manual Wind", year:2023,
    desc:"The original 1917 design in 18K yellow gold. Hand-finished blued hands, alligator strap. Over a century of pure, uninterrupted elegance.",
    stock:"limited", badge:"HERITAGE"
  },

  // ══════════════════════════════════════════
  // PATEK PHILIPPE — Ultra-rare, holy grails
  // ══════════════════════════════════════════
  {
    id:18, brand:"Patek Philippe", model:"Nautilus", ref:"5711/1A-014",
    price:145000, category:["luxury","sport","patek"],
    img:"images/watches/patek-nautilus-5711.jpg",
    case:"40mm Stainless Steel", movement:"Cal. 26-330 S C · 45hr Reserve", year:2021,
    desc:"Discontinued in 2021 — prices only climb. Trades $80K–$120K+ secondary. The most coveted steel sports watch ever made.",
    stock:"limited", badge:"HOLY GRAIL"
  },
  {
    id:19, brand:"Patek Philippe", model:"Aquanaut", ref:"5167A-001",
    price:45000, category:["luxury","sport","patek"],
    img:"images/watches/patek-aquanaut-5167a.jpg",
    case:"40.8mm Stainless Steel", movement:"Cal. 26-330 S C · 45hr Reserve", year:2021,
    desc:"The Nautilus alternative. Black embossed rubber strap and matching dial. Growing demand — trades $45K–$65K secondary.",
    stock:"limited", badge:"GRAIL"
  },
  {
    id:42, brand:"Patek Philippe", model:"Calatrava Ref. 5196", ref:"5196G-001",
    price:32000, category:["luxury","dress","patek"],
    img:"images/watches/patek-calatrava-5196g.jpg",
    case:"37mm 18K White Gold", movement:"Cal. 215 PS · Manual wind", year:2021,
    desc:"The timeless round gold dress watch that defined fine watchmaking. Hobnail bezel, leaf hands. Patek's heart and soul in pure form.",
    stock:"limited", badge:"TIMELESS"
  },
  {
    id:43, brand:"Patek Philippe", model:"Grand Complications Perpetual Calendar", ref:"5270P-001",
    price:165000, category:["luxury","dress","patek"],
    img:"images/watches/patek-5270p-perpetual.jpg",
    case:"41mm Platinum", movement:"Cal. 29-535 PS · Manual wind", year:2020,
    desc:"Patek's grandest achievement — perpetual calendar chronograph in solid platinum. The complete watchmaker's statement. Under 200 made per year.",
    stock:"limited", badge:"ULTRA RARE"
  },
  {
    id:44, brand:"Patek Philippe", model:"Nautilus Rose Gold", ref:"5711/1R-001",
    price:195000, category:["luxury","sport","patek"],
    img:"images/watches/patek-nautilus-5711r.jpg",
    case:"40mm 18K Rose Gold", movement:"Cal. 26-330 S C · 45hr Reserve", year:2021,
    desc:"The rose gold Nautilus — possibly the most beautiful sports watch ever made. Salmon dial, warm gold tones. An investment that appreciates.",
    stock:"limited", badge:"INVESTMENT"
  },

  // ══════════════════════════════════════════
  // AUDEMARS PIGUET
  // ══════════════════════════════════════════
  {
    id:20, brand:"Audemars Piguet", model:"Royal Oak", ref:"15500ST.OO.1220ST.01",
    price:52000, category:["luxury","sport","ap"],
    img:"images/watches/ap-royal-oak-15500st.jpg",
    case:"41mm Stainless Steel", movement:"Cal. 4302 · 60hr Reserve", year:2021,
    desc:"Gérald Genta's 1972 masterpiece. Grande Tapisserie dial, octagonal bezel, integrated bracelet. Blue dial most sought-after.",
    stock:"in-stock", badge:"ICON"
  },
  {
    id:45, brand:"Audemars Piguet", model:"Royal Oak Offshore Chronograph", ref:"26470ST.OO.A104CR.01",
    price:38500, category:["luxury","sport","ap"],
    img:"images/watches/ap-roo-chronograph-26470.jpg",
    case:"42mm Stainless Steel", movement:"Cal. 3126/3840 · 60hr Reserve", year:2022,
    desc:"The beast that launched the oversized watch trend in 1993. Mega Tapisserie dial, iconic 'ears' crown protectors. Unapologetically bold.",
    stock:"in-stock", badge:"BEAST"
  },
  {
    id:46, brand:"Audemars Piguet", model:"Royal Oak Rose Gold 18K", ref:"15202OR.OO.1240OR.01",
    price:88000, category:["luxury","sport","ap"],
    img:"images/watches/ap-royal-oak-18k-gold.jpg",
    case:"39mm 18K Rose Gold", movement:"Cal. 2121 · 40hr Reserve", year:2022,
    desc:"The Jumbo — the original 39mm Royal Oak in solid 18K rose gold. Thinnest AP automatic at 7.25mm. The purest expression of Genta's genius.",
    stock:"limited", badge:"JUMBO GOLD"
  },
  {
    id:47, brand:"Audemars Piguet", model:"Royal Oak Concept Flying Tourbillon", ref:"26220RO.OO.D002CR.99",
    price:185000, category:["luxury","sport","ap"],
    img:"images/watches/ap-concept-tourbillon.jpg",
    case:"41mm Titanium", movement:"Flying Tourbillon · Manual wind", year:2023,
    desc:"Haute complication meets avant-garde design. Flying tourbillon visible through a skeletonized dial — mechanical poetry in motion.",
    stock:"limited", badge:"MASTERPIECE"
  },

  // ══════════════════════════════════════════
  // VACHERON CONSTANTIN
  // ══════════════════════════════════════════
  {
    id:21, brand:"Vacheron Constantin", model:"Overseas Automatic", ref:"4500V/110A-B128",
    price:25000, category:["luxury","sport"],
    img:"images/watches/vacheron-overseas-4500v.jpg",
    case:"41mm Stainless Steel", movement:"Cal. 5100 · 60hr Reserve", year:2021,
    desc:"Brand growth +13.4% in 2025. Triple strap system included. The AP Royal Oak alternative — with Genevan prestige.",
    stock:"in-stock", badge:"RISING STAR"
  },
  {
    id:48, brand:"Vacheron Constantin", model:"Patrimony Ultra-Thin", ref:"81180/000R-B518",
    price:32000, category:["luxury","dress"],
    img:"images/watches/vacheron-patrimony-81180.jpg",
    case:"40mm 18K Pink Gold", movement:"Cal. 1400 · 40hr Reserve", year:2022,
    desc:"The world's thinnest automatic movement in a dress watch of breathtaking elegance. At 2.45mm, it barely exists — yet mesmerizes.",
    stock:"limited", badge:"ULTRA-THIN"
  },
  {
    id:49, brand:"Vacheron Constantin", model:"Traditionnelle Perpetual Calendar", ref:"43175/000R-9687",
    price:72000, category:["luxury","dress"],
    img:"images/watches/vacheron-traditionnelle-perpetual.jpg",
    case:"41mm 18K Rose Gold", movement:"Cal. 1120 QP · Manual wind", year:2021,
    desc:"Geneva Seal certified perpetual calendar with moonphase. 250+ years of continuous watchmaking heritage in every component.",
    stock:"limited", badge:"GENEVA SEAL"
  },

  // ══════════════════════════════════════════
  // A. LANGE & SÖHNE — German haute horology
  // ══════════════════════════════════════════
  {
    id:50, brand:"A. Lange & Söhne", model:"Lange 1", ref:"101.039",
    price:38500, category:["luxury","dress"],
    img:"images/watches/lange-1-101039.jpg",
    case:"38.5mm Platinum", movement:"Cal. L901.0 · 72hr Reserve", year:2021,
    desc:"The watch that put German horology on the world map in 1994. Outsize date, off-centred dial, hand-engraved movement. Absolute perfection.",
    stock:"limited", badge:"GERMAN ICON"
  },
  {
    id:51, brand:"A. Lange & Söhne", model:"Zeitwerk", ref:"140.025",
    price:95000, category:["luxury","dress"],
    img:"images/watches/lange-zeitwerk-140025.jpg",
    case:"41.9mm White Gold", movement:"Cal. L043.1 · Manual wind", year:2022,
    desc:"The mechanical digital watch — jumping numerals indicate hours and minutes. A horological revolution visible through the sapphire case back.",
    stock:"limited", badge:"REVOLUTIONARY"
  },

  // ══════════════════════════════════════════
  // RICHARD MILLE — Ultra luxury sport
  // ══════════════════════════════════════════
  {
    id:52, brand:"Richard Mille", model:"RM 11-03", ref:"RM11-03 Ti",
    price:195000, category:["luxury","sport"],
    img:"images/watches/richard-mille-rm11-03.jpg",
    case:"50×40mm Titanium", movement:"Flyback Chronograph Annual Calendar", year:2022,
    desc:"Formula 1 engineering meets haute horology. Flyback chronograph with annual calendar in tonneau titanium case. Worn by champions.",
    stock:"limited", badge:"F1 LEGEND"
  },
  {
    id:53, brand:"Richard Mille", model:"RM 72-01", ref:"RM72-01 NTPT",
    price:145000, category:["luxury","sport"],
    img:"images/watches/richard-mille-rm72-01.jpg",
    case:"45.7×38.7mm NTPT Carbon", movement:"Lifestyle Timer · Automatic", year:2023,
    desc:"NTPT carbon case — 600 layers of quartz filament. The 'Lifestyle Timer' for those who measure life in experiences, not minutes.",
    stock:"limited", badge:"CARBON ART"
  },

  // ══════════════════════════════════════════
  // HUBLOT — Big Bang energy
  // ══════════════════════════════════════════
  {
    id:54, brand:"Hublot", model:"Big Bang Unico Steel 42mm", ref:"441.NX.1170.RX",
    price:18500, category:["luxury","sport"],
    img:"images/watches/hublot-big-bang-unico-42.jpg",
    case:"42mm Polished Steel", movement:"HUB1242 UNICO Flyback · 72hr Reserve", year:2021,
    desc:"The Big Bang that started the fusion watch revolution. In-house UNICO flyback chronograph, skeleton dial. Bold, powerful, unmistakable.",
    stock:"in-stock", badge:"FUSION KING"
  },
  {
    id:55, brand:"Hublot", model:"Classic Fusion Titanium", ref:"542.NX.1170.RX",
    price:9800, category:["midrange","sport","dress"],
    img:"images/watches/hublot-classic-fusion-titanium.jpg",
    case:"42mm Polished Titanium", movement:"HUB1110 · 42hr Reserve", year:2022,
    desc:"Hublot's refined side — minimal dial, satin-polished titanium, rubber-integrated strap. Where luxury sport meets architectural elegance.",
    stock:"in-stock", badge:null
  },
  {
    id:56, brand:"Hublot", model:"Big Bang Integral King Gold", ref:"451.OX.1180.OX",
    price:36500, category:["luxury","sport"],
    img:"images/watches/hublot-big-bang-king-gold.jpg",
    case:"42mm King Gold (18K)", movement:"HUB1280 · 50hr Reserve", year:2023,
    desc:"King Gold — Hublot's proprietary rose gold alloy more scratch-resistant than standard 18K. Integrated bracelet, maximum statement.",
    stock:"limited", badge:"KING GOLD"
  },

  // ══════════════════════════════════════════
  // GRAND SEIKO
  // ══════════════════════════════════════════
  {
    id:22, brand:"Grand Seiko", model:"Heritage Shunbun", ref:"SBGA413",
    price:5800, category:["midrange","sport"],
    img:"images/watches/grand-seiko-sbga413.jpg",
    case:"40mm Titanium", movement:"Spring Drive 9R65 · 72hr Reserve", year:2021,
    desc:"Demand up 59.4% — fastest growing watch of 2025. Cherry blossom dial with Spring Drive movement. Japanese craftsmanship.",
    stock:"limited", badge:"59% ↑"
  },
  {
    id:23, brand:"Grand Seiko", model:"Snowflake SBGA211", ref:"SBGA211",
    price:6500, category:["midrange","dress"],
    img:"images/watches/grand-seiko-sbga211-snowflake.jpg",
    case:"41mm Titanium", movement:"Spring Drive 9R65 · 72hr Reserve", year:2021,
    desc:"The legendary Snowflake — white textured dial captures Shinshu's winter landscape. Cult status. Zaratsu-polished titanium case.",
    stock:"limited", badge:"CULT ICON"
  },
  {
    id:57, brand:"Grand Seiko", model:"Elegance Collection", ref:"SBGK005",
    price:5200, category:["midrange","dress"],
    img:"images/watches/grand-seiko-sbgk005.jpg",
    case:"37mm Stainless Steel", movement:"Cal. 9S85 · 55hr Reserve", year:2022,
    desc:"Dress elegance in the Japanese tradition. Blue enamel dial, Zaratsu mirror-polished case, mechanical Hi-Beat movement. Art you wear.",
    stock:"in-stock", badge:"JAPANESE ART"
  },
  {
    id:58, brand:"Grand Seiko", model:"SBGA405 Mt Iwate", ref:"SBGA405",
    price:7200, category:["midrange","dress"],
    img:"images/watches/grand-seiko-sbga405.jpg",
    case:"40mm Titanium", movement:"Spring Drive 9R65 · 72hr Reserve", year:2022,
    desc:"Deep forest green dial inspired by Mt. Iwate's lush canopy. Spring Drive glide spring accuracy — 0.5 seconds per day. Living art.",
    stock:"limited", badge:"FOREST GREEN"
  },

  // ══════════════════════════════════════════
  // IWC, BREITLING, GLASHÜTTE
  // ══════════════════════════════════════════
  {
    id:24, brand:"IWC", model:"Portugieser Chronograph", ref:"IW371606",
    price:8250, category:["midrange","dress"],
    img:"images/watches/iwc-portugieser-iw371606.jpg",
    case:"41mm Stainless Steel", movement:"Cal. 69355 · 46hr Reserve", year:2022,
    desc:"Brand comeback +14.4% in 2025. Column-wheel chronograph in elegant Portuguese dress design. Blue dial the year's pick.",
    stock:"in-stock", badge:null
  },
  {
    id:59, brand:"IWC", model:"Pilot's Watch Mark XX", ref:"IW328201",
    price:5450, category:["midrange","sport"],
    img:"images/watches/iwc-pilot-mark-xx.jpg",
    case:"40mm Stainless Steel", movement:"Cal. 82200 · 60hr Reserve", year:2022,
    desc:"Luftwaffe lineage in a refined 40mm package. Luminous Arabic numerals, anti-reflective sapphire, 10 ATM WR. The definitive pilot's tool watch.",
    stock:"in-stock", badge:"PILOT ICON"
  },
  {
    id:60, brand:"IWC", model:"Portugieser Perpetual Calendar", ref:"IW503402",
    price:32000, category:["luxury","dress"],
    img:"images/watches/iwc-portugieser-perpetual.jpg",
    case:"44mm Stainless Steel", movement:"Cal. 52610 · 7-day Reserve", year:2021,
    desc:"Seven-day power reserve, perpetual calendar, and moonphase in a stunning 44mm dial. IWC's technical masterpiece in dress clothing.",
    stock:"limited", badge:"7-DAY RESERVE"
  },
  {
    id:25, brand:"Breitling", model:"Navitimer B01 Chronograph 41", ref:"AB0139211B1A1",
    price:9200, category:["midrange","sport"],
    img:"images/watches/breitling-navitimer-b01-41.jpg",
    case:"41mm Stainless Steel", movement:"Cal. B01 In-House · 70hr Reserve", year:2021,
    desc:"Average price up 13% in 2025. The original pilot's slide-rule chronograph. In-house B01 with 70-hour power reserve.",
    stock:"in-stock", badge:"PILOT'S LEGEND"
  },
  {
    id:61, brand:"Breitling", model:"Superocean Heritage '57 Chronograph", ref:"A13320121B1X1",
    price:7800, category:["midrange","sport"],
    img:"images/watches/breitling-superocean-heritage-chrono.jpg",
    case:"42mm Stainless Steel", movement:"Cal. B04 In-House · 70hr Reserve", year:2022,
    desc:"1957 heritage reborn with in-house B04 movement. Tri-colour 'Petit Pois' bezel insert. Retro-cool with modern performance.",
    stock:"in-stock", badge:"RETRO ICON"
  },
  {
    id:26, brand:"Glashütte Original", model:"PanoMaticLunar", ref:"1-90-02-42-32-05",
    price:10400, category:["midrange","dress"],
    img:"images/watches/glashutte-panomatic-lunar.jpg",
    case:"40mm Stainless Steel", movement:"Cal. 90-02 · 90hr Reserve", year:2021,
    desc:"#1 most popular Glashütte Original on Chrono24. Off-centre dial with moonphase. German precision meets artistic design.",
    stock:"in-stock", badge:"GERMAN STAR"
  },
  {
    id:62, brand:"Glashütte Original", model:"Senator Perpetual Calendar", ref:"1-36-02-01-02-30",
    price:24500, category:["luxury","dress"],
    img:"images/watches/glashutte-senator-perpetual.jpg",
    case:"42mm Stainless Steel", movement:"Cal. 100-02 · 55hr Reserve", year:2022,
    desc:"German perpetual calendar with week display — a unique complication rarely offered. Glass caseback showcases hand-finishing. Pure Germany.",
    stock:"limited", badge:"GERMAN GRAIL"
  },

  // ══════════════════════════════════════════
  // JAEGER-LECOULTRE — The watchmaker's brand
  // ══════════════════════════════════════════
  {
    id:63, brand:"Jaeger-LeCoultre", model:"Reverso Classic Large Duoface", ref:"3848422",
    price:12500, category:["midrange","dress"],
    img:"images/watches/jlc-reverso-duoface-3848422.jpg",
    case:"47×29.9mm Stainless Steel", movement:"Cal. 854A/2 · Manual wind", year:2022,
    desc:"The swiveling case that saved a brand in 1931. Front shows day; flip it for night. Art Deco lines that never age. Two faces, one legend.",
    stock:"in-stock", badge:"1931 LEGEND"
  },
  {
    id:64, brand:"Jaeger-LeCoultre", model:"Master Ultra Thin Perpetual", ref:"1303501",
    price:22000, category:["luxury","dress"],
    img:"images/watches/jlc-master-ultrathin-perpetual.jpg",
    case:"39mm Stainless Steel", movement:"Cal. 868 · 45hr Reserve", year:2022,
    desc:"Perpetual calendar in a 9.2mm case — JLC's engineering prowess at its thinnest. The complication that doesn't sacrifice elegance for complexity.",
    stock:"limited", badge:"ULTRA-THIN"
  },
  {
    id:65, brand:"Jaeger-LeCoultre", model:"Polaris Date", ref:"9068671",
    price:8400, category:["midrange","sport"],
    img:"images/watches/jlc-polaris-date-9068671.jpg",
    case:"42mm Stainless Steel", movement:"Cal. 899/1 · 38hr Reserve", year:2022,
    desc:"JLC enters the sport watch arena with confidence. Bold dial, rotating inner bezel, 200m WR. The Swiss alternative to the Royal Oak.",
    stock:"in-stock", badge:"SPORT JLC"
  },

  // ══════════════════════════════════════════
  // PANERAI — Italian soul, Swiss precision
  // ══════════════════════════════════════════
  {
    id:66, brand:"Panerai", model:"Luminor Marina PAM01104", ref:"PAM01104",
    price:7600, category:["midrange","sport"],
    img:"images/watches/panerai-luminor-marina-pam01104.jpg",
    case:"44mm Sandblasted Steel", movement:"Cal. P.9010 · 72hr Reserve", year:2021,
    desc:"Italian Navy heritage in every line. Crown-protecting bridge, sandwich dial, in-house P.9010 automatic. Rugged Mediterranean soul.",
    stock:"in-stock", badge:"NAVY LEGEND"
  },
  {
    id:67, brand:"Panerai", model:"Submersible QuarantaQuattro", ref:"PAM02305",
    price:9200, category:["midrange","sport"],
    img:"images/watches/panerai-submersible-pam02305.jpg",
    case:"44mm eSteel", movement:"Cal. P.900 · 72hr Reserve", year:2023,
    desc:"300m water resistance in sustainable eSteel — Italian performance meets environmental consciousness. A dive watch for the modern era.",
    stock:"in-stock", badge:"ECO DIVER"
  },

  // ══════════════════════════════════════════
  // ZENITH — In-house movements, great value
  // ══════════════════════════════════════════
  {
    id:68, brand:"Zenith", model:"El Primero Chronomaster Original", ref:"03.3200.3600/69.M3200",
    price:8500, category:["midrange","sport"],
    img:"images/watches/zenith-el-primero-3200.jpg",
    case:"38mm Stainless Steel", movement:"El Primero 3600 · 50hr Reserve", year:2021,
    desc:"The original automatic chronograph —1969 El Primero reborn in its purest form. 36,000 vph tri-colour sub-dials. A landmark movement.",
    stock:"in-stock", badge:"1969 ICON"
  },
  {
    id:69, brand:"Zenith", model:"Defy Skyline", ref:"03.9300.3620/21.I001",
    price:7400, category:["midrange","sport"],
    img:"images/watches/zenith-defy-skyline.jpg",
    case:"41mm Stainless Steel", movement:"Cal. 3620 · 60hr Reserve", year:2022,
    desc:"The future-facing Zenith — star-shaped movement parts visible through openworked dial. 15Hz oscillator for superior accuracy.",
    stock:"in-stock", badge:"FUTURE ICON"
  },

  // ══════════════════════════════════════════
  // LONGINES & TAG HEUER — Accessible luxury
  // ══════════════════════════════════════════
  {
    id:70, brand:"Longines", model:"HydroConquest 41mm", ref:"L3.781.4.56.6",
    price:1250, category:["budget","sport"],
    img:"images/watches/longines-hydroconquest-41.jpg",
    case:"41mm Stainless Steel", movement:"Cal. L888 · 64hr Reserve", year:2022,
    desc:"Swiss Made dive watch at a fraction of the Submariner price. 300m WR, ceramic bezel, in-house movement. The smart buyer's choice.",
    stock:"in-stock", badge:"SMART VALUE"
  },
  {
    id:71, brand:"TAG Heuer", model:"Monaco Calibre 11", ref:"CAW211P.FC6356",
    price:5800, category:["midrange","sport"],
    img:"images/watches/tag-heuer-monaco-caw211p.jpg",
    case:"39mm Stainless Steel", movement:"Cal. HEUER 11 · Manual wind", year:2020,
    desc:"The square watch that Steve McQueen made immortal. Left-side crown, bi-directional rotating bezel. Cinema history you can wear.",
    stock:"in-stock", badge:"MCQUEEN"
  },
  {
    id:72, brand:"TAG Heuer", model:"Carrera Chronograph 42mm", ref:"CBN2012.BA0642",
    price:5200, category:["midrange","sport"],
    img:"images/watches/tag-heuer-carrera-cbn2012.jpg",
    case:"42mm Stainless Steel", movement:"Heuer 02 · 80hr Reserve", year:2022,
    desc:"Jack Heuer's 1963 racing chronograph returns with in-house Heuer 02 automatic. 80-hour reserve, column wheel, vertical clutch.",
    stock:"in-stock", badge:"RACING DNA"
  },

  // ══════════════════════════════════════════
  // ENTRY LEVEL — Strong performers
  // ══════════════════════════════════════════
  {
    id:27, brand:"Tissot", model:"PRX Powermatic 80", ref:"T137.407.11.041.00",
    price:775, category:["budget","sport","dress"],
    img:"images/watches/tissot-prx-powermatic80.jpg",
    case:"40mm Stainless Steel", movement:"Powermatic 80 · 80hr Reserve", year:2021,
    desc:"The 'People's Royal Oak' at $775. Integrated bracelet, waffle dial, 80-hour Swiss movement. Impossible to beat at this price.",
    stock:"in-stock", badge:"VALUE KING"
  },
  {
    id:73, brand:"Tissot", model:"T-Race MotoGP 2023", ref:"T141.417.11.057.00",
    price:550, category:["budget","sport"],
    img:"images/watches/tissot-t-race-motogp.jpg",
    case:"45mm Silicone Composite", movement:"Quartz Chronograph", year:2023,
    desc:"Official MotoGP timekeeper's watch. Tachymeter bezel, sporty silicone case, Swiss quartz. Race energy at an everyday price.",
    stock:"in-stock", badge:"OFFICIAL"
  },
  {
    id:28, brand:"Seiko", model:"Prospex 62MAS Reissue", ref:"SPB143J1",
    price:1200, category:["budget","sport","seiko"],
    img:"images/watches/seiko-prospex-spb143j1.jpg",
    case:"38mm Stainless Steel", movement:"Cal. 6R35 · 70hr Reserve", year:2019,
    desc:"Best-value diver under $1,500 — year after year. Recreation of the 1965 legend, compact 38mm vintage proportions.",
    stock:"in-stock", badge:"BEST VALUE"
  },
  {
    id:74, brand:"Seiko", model:"Presage Sharp Edged", ref:"SPB169J1",
    price:1050, category:["budget","dress","seiko"],
    img:"images/watches/seiko-presage-spb169j1.jpg",
    case:"38.6mm Stainless Steel", movement:"Cal. 6R35 · 70hr Reserve", year:2021,
    desc:"Japanese aesthetics taken from origami. The sharp-edged dial catches light like no other — glacier blue lacquer, no hands visible at first.",
    stock:"in-stock", badge:"ORIGAMI CRAFT"
  },
  {
    id:75, brand:"Seiko", model:"5 Sports 'Federer' SRPK19K1", ref:"SRPK19K1",
    price:450, category:["budget","sport","seiko"],
    img:"images/watches/seiko-5-sports-srpk19k1.jpg",
    case:"39.4mm Stainless Steel", movement:"Cal. 4R36 · 41hr Reserve", year:2023,
    desc:"Limited edition honouring Roger Federer's legendary career. Green tennis-court inspired dial, automatic movement. Swiss legend, Japanese craft.",
    stock:"limited", badge:"LIMITED"
  },
  {
    id:76, brand:"Citizen", model:"Eco-Drive Promaster Diver", ref:"BN0190-15E",
    price:490, category:["budget","sport"],
    img:"images/watches/citizen-eco-drive-bn0190.jpg",
    case:"46.5mm Titanium", movement:"Eco-Drive Solar · Never needs battery", year:2022,
    desc:"Never change a battery again. Light-powered Eco-Drive in featherlight titanium. 200m WR, ISO 6425 certified. The responsible diver's choice.",
    stock:"in-stock", badge:"SOLAR POWERED"
  },
  {
    id:29, brand:"Casio", model:"G-Shock GA-2100 CasiOak", ref:"GA-2100-1A1",
    price:99, category:["budget","sport","digital","casio"],
    img:"images/watches/casio-ga2100-casioak.jpg",
    case:"45.4mm Composite Resin", movement:"Quartz Module 3461", year:2019,
    desc:"Went viral for its $99 Royal Oak silhouette. Shock-resistant, 200m WR. One of the most searched watches on the internet.",
    stock:"in-stock", badge:"VIRAL"
  },
  {
    id:77, brand:"Casio", model:"G-Shock MRG-B2000", ref:"MRG-B2000B-1A",
    price:2400, category:["midrange","sport","casio"],
    img:"images/watches/casio-gshock-mrg-b2000.jpg",
    case:"43mm Titanium + Sapphire Crystal", movement:"Solar + Bluetooth GPS", year:2022,
    desc:"G-Shock meets Japanese sword-making craft. Titanium case hand-finished with Katana-forged techniques, GPS/Bluetooth solar. The ultimate G.",
    stock:"limited", badge:"KATANA CRAFT"
  },
  {
    id:30, brand:"Casio", model:"F-91W Classic", ref:"F-91W-1",
    price:14, category:["budget","digital","casio"],
    img:"images/watches/casio-f91w.jpg",
    case:"35mm Resin", movement:"Module 593 Quartz", year:1991,
    desc:"35 years in production. The world's most recognised watch at $14 — worn by billionaires, students, and presidents alike.",
    stock:"in-stock", badge:"$14 LEGEND"
  },

  // ══════════════════════════════════════════
  // SPECIAL / RARE — Collector Showpieces
  // ══════════════════════════════════════════
  {
    id:78, brand:"F.P. Journe", model:"Chronomètre Souverain", ref:"CS Acier",
    price:38000, category:["luxury","dress"],
    img:"images/watches/fpjourne-chronometre-souverain.jpg",
    case:"40mm Stainless Steel", movement:"Cal. 1304.2 · Manual wind", year:2022,
    desc:"François-Paul Journe — independent watchmaking's greatest living master. Remontoir d'égalité delivers constant force every second. Waiting list: 3 years.",
    stock:"limited", badge:"INDEPENDENT"
  },
  {
    id:79, brand:"Bulgari", model:"Octo Finissimo Ultra", ref:"103295",
    price:78000, category:["luxury","sport"],
    img:"images/watches/bulgari-octo-finissimo-ultra.jpg",
    case:"40mm Titanium (1.80mm thick)", movement:"Cal. BVL Caliber 128 · Thinnest mechanical", year:2022,
    desc:"The world's thinnest mechanical watch at 1.80mm total thickness. Even the case and sapphire are skeletonized. An engineering impossibility made real.",
    stock:"limited", badge:"WORLD RECORD"
  },
  {
    id:80, brand:"Chopard", model:"L.U.C XPS 1860 Officer", ref:"161948-5001",
    price:22000, category:["luxury","dress"],
    img:"images/watches/chopard-luc-xps-1860.jpg",
    case:"40mm 18K Rose Gold", movement:"Cal. L.U.C 96.17-L · 65hr Reserve", year:2022,
    desc:"Chopard's micro-rotor masterpiece in rose gold. Hunter-style hinged caseback, engine-turned guilloche. COSC-certified, Geneva Seal awarded.",
    stock:"limited", badge:"GENEVA SEAL"
  }

];

window.WATCHES = WATCHES;
