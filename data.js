/* =========================================================
   JS STORE — Product Catalog (demo data)
   icon: category glyph key used to render an inline SVG
   hue: gradient seed for the thumbnail background
   ========================================================= */
const PRODUCTS = [
  { id:1, cat:"electronics", icon:"watch", hue:38,
    name_ar:"ساعة ذكية إليت", name_en:"Elite Smart Watch",
    desc_ar:"ساعة ذكية أنيقة بشاشة AMOLED، تتبع للياقة والصحة، وبطارية تدوم 7 أيام.",
    desc_en:"An elegant smartwatch with AMOLED display, fitness & health tracking, and a 7-day battery life.",
    price:2450, old_price:2900, rating:4.8, reviews:212, badge:"sale", stock:24 },
  { id:2, cat:"fashion", icon:"bag", hue:28,
    name_ar:"حقيبة يد جلدية فاخرة", name_en:"Luxury Leather Handbag",
    desc_ar:"حقيبة يد من الجلد الطبيعي بتصميم كلاسيكي يناسب كل الإطلالات.",
    desc_en:"Genuine leather handbag with a timeless design that suits every look.",
    price:1890, old_price:null, rating:4.9, reviews:158, badge:"new", stock:14 },
  { id:3, cat:"home", icon:"lamp", hue:45,
    name_ar:"مصباح طاولة ذهبي", name_en:"Golden Table Lamp",
    desc_ar:"مصباح إضاءة عصري بقاعدة ذهبية يضيف لمسة فخامة لأي غرفة.",
    desc_en:"A modern lamp with a gold base that adds a touch of luxury to any room.",
    price:640, old_price:790, rating:4.6, reviews:74, badge:"sale", stock:40 },
  { id:4, cat:"beauty", icon:"perfume", hue:33,
    name_ar:"عطر رويال أويد", name_en:"Royal Oud Perfume",
    desc_ar:"عطر شرقي فاخر بروائح العود والمسك يدوم طوال اليوم.",
    desc_en:"A luxurious oriental fragrance with oud and musk notes that lasts all day.",
    price:980, old_price:null, rating:4.7, reviews:301, badge:"hot", stock:60 },
  { id:5, cat:"electronics", icon:"headphone", hue:40,
    name_ar:"سماعات لاسلكية برو", name_en:"Wireless Headphones Pro",
    desc_ar:"سماعات بخاصية عزل الضوضاء وجودة صوت استثنائية.",
    desc_en:"Noise-cancelling headphones with exceptional sound quality.",
    price:1750, old_price:null, rating:4.8, reviews:189, badge:"new", stock:32 },
  { id:6, cat:"fashion", icon:"shoe", hue:25,
    name_ar:"حذاء رياضي كلاسيك", name_en:"Classic Sneakers",
    desc_ar:"حذاء مريح بتصميم عصري يناسب الاستخدام اليومي.",
    desc_en:"Comfortable sneakers with a modern design for everyday wear.",
    price:1120, old_price:1350, rating:4.5, reviews:96, badge:"sale", stock:50 },
  { id:7, cat:"home", icon:"cup", hue:42,
    name_ar:"طقم أكواب سيراميك", name_en:"Ceramic Mug Set",
    desc_ar:"طقم أكواب فاخر مصنوع يدويًا بتفاصيل ذهبية أنيقة.",
    desc_en:"A handcrafted premium mug set with elegant gold accents.",
    price:420, old_price:null, rating:4.4, reviews:53, badge:null, stock:70 },
  { id:8, cat:"beauty", icon:"cream", hue:30,
    name_ar:"كريم ترطيب فاخر", name_en:"Luxury Moisturizing Cream",
    desc_ar:"كريم مرطب غني بالمكونات الطبيعية لبشرة ناعمة ومشرقة.",
    desc_en:"A rich moisturizer with natural ingredients for soft, radiant skin.",
    price:560, old_price:650, rating:4.6, reviews:120, badge:"sale", stock:44 },
  { id:9, cat:"electronics", icon:"camera", hue:36,
    name_ar:"كاميرا رقمية احترافية", name_en:"Pro Digital Camera",
    desc_ar:"كاميرا بدقة عالية مثالية للمحترفين وهواة التصوير.",
    desc_en:"A high-resolution camera perfect for professionals and enthusiasts.",
    price:6200, old_price:null, rating:4.9, reviews:87, badge:"hot", stock:10 },
  { id:10, cat:"fashion", icon:"watch2", hue:22,
    name_ar:"ساعة يد كلاسيكية", name_en:"Classic Wrist Watch",
    desc_ar:"ساعة أنيقة بسوار جلدي وميناء ذهبي فاخر.",
    desc_en:"An elegant watch with a leather strap and a luxurious gold dial.",
    price:1980, old_price:2300, rating:4.7, reviews:143, badge:"sale", stock:18 },
  { id:11, cat:"home", icon:"plant", hue:48,
    name_ar:"نبات زينة صناعي", name_en:"Decorative Artificial Plant",
    desc_ar:"نبات زينة عالي الجودة يضيف حيوية للمساحة دون الحاجة لعناية.",
    desc_en:"A high-quality decorative plant that brings life to any space, maintenance-free.",
    price:310, old_price:null, rating:4.3, reviews:41, badge:"new", stock:65 },
  { id:12, cat:"beauty", icon:"lipstick", hue:26,
    name_ar:"أحمر شفاه مطفي", name_en:"Matte Lipstick",
    desc_ar:"أحمر شفاه بتركيبة مطفية وألوان جريئة تدوم طويلًا.",
    desc_en:"A matte lipstick with bold, long-lasting colors.",
    price:290, old_price:340, rating:4.5, reviews:210, badge:"sale", stock:90 },
];

function getProductName(p){ return getLang()==='ar' ? p.name_ar : p.name_en; }
function getProductDesc(p){ return getLang()==='ar' ? p.desc_ar : p.desc_en; }
function getCatLabel(cat){
  const map = { electronics:'cat_electronics', fashion:'cat_fashion', home:'cat_home', beauty:'cat_beauty' };
  return t(map[cat] || cat);
}

/* ---- category icon glyphs (inline SVG paths) ---- */
const ICONS = {
  watch:'<circle cx="12" cy="13" r="7"/><path d="M12 9v4l2.5 2.5M9 3h6M9 21h6M9 3l1 3M15 3l-1 3"/>',
  watch2:'<circle cx="12" cy="12" r="7"/><path d="M12 9v3l2 2M10 2h4M10 22h4"/>',
  bag:'<path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  lamp:'<path d="M8 4h8l-2 6H10L8 4Z"/><path d="M12 10v8M8 22h8"/>',
  perfume:'<path d="M10 3h4v3h-4z"/><path d="M9 6h6l1 4H8l1-4Z"/><path d="M7 10h10v11H7z"/>',
  headphone:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="5" height="7" rx="1.5"/><rect x="16" y="14" width="5" height="7" rx="1.5"/>',
  shoe:'<path d="M3 16c0-2 2-3 4-4l6-4 3 2 5 1v5H3v-0Z"/><path d="M3 16h18"/>',
  cup:'<path d="M6 4h9v10a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V4Z"/><path d="M15 7h2a2 2 0 0 1 0 6h-2"/>',
  cream:'<rect x="7" y="8" width="10" height="12" rx="2"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  camera:'<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13.5" r="4"/><path d="M9 7l1.5-3h3L15 7"/>',
  plant:'<path d="M12 21v-8"/><path d="M12 13c-4 0-6-3-6-6 4 0 6 2 6 6Z"/><path d="M12 13c4 0 6-3 6-6-4 0-6 2-6 6Z"/>',
  lipstick:'<path d="M9 12h6v6a3 3 0 0 1-6 0v-6Z"/><path d="M9 12l1-6h4l1 6"/>',
};
function iconSvg(key){
  return `<svg viewBox="0 0 24 24">${ICONS[key]||ICONS.bag}</svg>`;
}
function catIconSvg(cat){
  const map = { electronics:'headphone', fashion:'bag', home:'lamp', beauty:'perfume' };
  return iconSvg(map[cat]);
}
function thumbGradient(hue){
  return `linear-gradient(135deg, hsl(${hue} 55% 22%), hsl(${hue+18} 65% 38%))`;
}
