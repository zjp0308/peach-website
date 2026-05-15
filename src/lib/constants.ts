export const SITE_INFO = {
  name: "鲜桃记",
  tagline: "今日新鲜采摘",
  subTagline: "From Orchard to Table",
  description: "产地直供，新鲜到家。北纬34°黄金产区的阳光味道。",
  contact: {
    email: "hello@xiataoji.com",
    phone: "400-123-4567"
  }
};

// Unsplash 高质量图片
export const IMAGES = {
  // Hero - 油桃/桃子特写
  hero: "https://images.unsplash.com/photo-1595273748540-2f96a4d4d33a?w=1920&q=80",
  heroBlur: "https://images.unsplash.com/photo-1595273748540-2f96a4d4d33a?w=16&q=80",
  // 果园风景
  orchard: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=2400&q=80",
  orchardBlur: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=16&q=80",
  // 口感体验图片
  taste: [
    "https://images.unsplash.com/photo-1610832765775-4f66e9886bb4?w=800&q=80",
    "https://images.unsplash.com/photo-1595273748540-2f96a4d4d33a?w=800&q=80",
    "https://images.unsplash.com/photo-1629828874514-c1e5103f2100?w=800&q=80",
    "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=800&q=80",
  ],
  // 时间线图片
  timeline: [
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    "https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=800&q=80",
    "https://images.unsplash.com/photo-1603782069164-4f583858c469?w=800&q=80",
    "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=800&q=80",
  ]
};

export const FEATURES = [
  {
    icon: "leaf",
    title: "自然成熟",
    desc: "0 催熟剂，自然生长"
  },
  {
    icon: "truck",
    title: "当日采摘",
    desc: "冷链直达，24h 到家"
  },
  {
    icon: "sun",
    title: "北纬34°",
    desc: "黄金产区，阳光滋养"
  }
];

export const TASTE_CARDS = [
  { title: "脆", subtitle: "Crispy", desc: "咔嚓一声，清脆爽口", img: IMAGES.taste[0] },
  { title: "甜", subtitle: "Sweet", desc: "甜度 14°Brix，甜到心里", img: IMAGES.taste[1] },
  { title: "多汁", subtitle: "Juicy", desc: "水分 89%，一口爆汁", img: IMAGES.taste[2] },
  { title: "香", subtitle: "Fragrant", desc: "果香浓郁，自然芬芳", img: IMAGES.taste[3] }
];

export const QUALITY_DATA = [
  { label: "糖度", value: "14°Brix", percent: 93 },
  { label: "水分", value: "89%", percent: 89 },
  { label: "维 C", value: "28mg/100g", percent: 78 },
  { label: "果径", value: "65-75mm", percent: 85 }
];

export const TIMELINE = [
  { time: "6:00", title: "日出采摘", desc: "清晨带露采摘，锁住新鲜" },
  { time: "8:00", title: "分拣装箱", desc: "人工筛选，颗颗饱满" },
  { time: "12:00", title: "冷链发车", desc: "恒温运输，全程保鲜" },
  { time: "18:00", title: "送达餐桌", desc: "当日直达，新鲜如初" }
];

export const ORCHARD_STORY = {
  title: "每一颗油桃，都来自北纬 34° 的阳光。",
  farmer: "老张",
  years: "种植油桃的第 18 年",
  quote: "我不打催熟药，让它自己红透了再摘。",
  cta: "查看完整故事"
};
