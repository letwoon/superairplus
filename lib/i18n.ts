import type { ServiceId } from "./company";

/**
 * All page copy, per language. English is the default and is served at "/";
 * Simplified Chinese is served at "/zh". The `zh` object must have the same shape
 * as `en`, so TypeScript flags any missing translation.
 */

const en = {
  meta: {
    title: "Super Airplus | Aircond service in Johor",
    description: "Air-conditioner supply, installation, servicing and repair for homes and businesses.",
  },
  whatsappMessage: "Hi Super Airplus, I would like to ask about your air-conditioning service.",
  nav: {
    home: "Super Airplus home",
    label: "Main",
    services: "Services",
    projects: "Projects",
    contact: "Contact",
    whatsapp: "WhatsApp us",
  },
  hero: {
    badge: "Aircond specialist in Johor",
    title: "Aircond installation, servicing and repair",
    text: "For homes, shop lots, offices, schools and factories. Over 20 years of air-conditioning experience.",
    quote: "Get a quote on WhatsApp",
    call: "Call",
    photoAlt: "Technician installing a wall-mounted air conditioner",
    years: "years of experience",
  },
  why: {
    title: "Why Super Airplus",
    text: "Reliable air-conditioning work for homes and businesses.",
    years: { title: "20+ years experience", text: "Decades of installing, servicing and repairing air-conditioners." },
    range: { title: "Homes to factories", text: "Homes, shop lots, offices, schools and factories, from one wall unit to full VRV systems." },
    brands: { title: "Trusted brands", text: "Supply and service for Daikin, Panasonic, Mitsubishi Electric, Acson, Midea and Hisense." },
  },
  services: {
    title: "Our services",
    text: "Everything from a single wall unit to ventilation for a full food court.",
    items: {
      install: { title: "Supply and installation", text: "Wall-mounted, ceiling cassette, ceiling duct, floor standing and VRV systems." },
      maintenance: { title: "Cleaning and maintenance", text: "Routine servicing of indoor and outdoor units to keep cooling efficient." },
      repair: { title: "Repair and troubleshooting", text: "Fault finding and repair for residential and commercial units." },
      wholesale: { title: "Air-conditioner wholesale", text: "Supply of units from established brands." },
      ventilation: { title: "Ventilation and exhaust", text: "Evaporative air coolers and exhaust systems for restaurants and food courts." },
    } satisfies Record<ServiceId, { title: string; text: string }>,
  },
  help: {
    title: "Not sure what you need?",
    text: "Send us a photo of your unit and describe the problem. We will tell you what it needs and give you a quote.",
    cta: "Ask on WhatsApp",
    photoAlt: "Technicians installing a ceiling cassette air conditioner",
  },
  brands: { title: "Brands we handle" },
  projects: { title: "Selected projects", text: "Some of the places we have worked on." },
  contact: {
    title: "Talk to us",
    text: "Tell us your location, unit type and what you need done.",
    call: "Call",
    email: "Email",
    map: "Open address in Google Maps",
    facebook: "Super Airplus on Facebook",
    whatsapp: "WhatsApp",
  },
};

export type Dictionary = typeof en;

const zh: Dictionary = {
  meta: {
    title: "Super Airplus | 柔佛冷气服务",
    description: "为住家和商家提供冷气供应、安装、保养与维修服务。",
  },
  whatsappMessage: "您好 Super Airplus，我想咨询冷气服务。",
  nav: {
    home: "Super Airplus 首页",
    label: "主导航",
    services: "服务",
    projects: "项目",
    contact: "联系",
    whatsapp: "WhatsApp 咨询",
  },
  hero: {
    badge: "柔佛冷气专家",
    title: "冷气安装、保养与维修",
    text: "服务住家、店屋、办公室、学校及工厂。拥有超过 20 年冷气经验。",
    quote: "WhatsApp 获取报价",
    call: "致电",
    photoAlt: "技术人员正在安装壁挂式冷气",
    years: "年经验",
  },
  why: {
    title: "为什么选择 Super Airplus",
    text: "为住家和商家提供可靠的冷气服务。",
    years: { title: "20 年以上经验", text: "数十年来专注于冷气安装、保养和维修。" },
    range: { title: "从住家到工厂", text: "住家、店屋、办公室、学校和工厂，从一台壁挂式冷气到整套 VRV 系统。" },
    brands: { title: "信赖品牌", text: "供应及维修 Daikin、Panasonic、Mitsubishi Electric、Acson、Midea 和 Hisense。" },
  },
  services: {
    title: "我们的服务",
    text: "从一台壁挂式冷气到整个美食中心的通风系统，一应俱全。",
    items: {
      install: { title: "供应与安装", text: "壁挂式、天花板嵌入式、风管式、落地式及 VRV 系统。" },
      maintenance: { title: "清洗与保养", text: "定期保养室内机和室外机，保持冷气高效运作。" },
      repair: { title: "维修与故障排除", text: "为住家及商业冷气检查故障并进行维修。" },
      wholesale: { title: "冷气批发", text: "供应知名品牌的冷气机。" },
      ventilation: { title: "通风与排气", text: "为餐厅和美食中心提供蒸发式冷风机及排气系统。" },
    },
  },
  help: {
    title: "不确定需要什么服务？",
    text: "把冷气机的照片发给我们并描述问题，我们会告诉您需要做什么，并提供报价。",
    cta: "在 WhatsApp 询问",
    photoAlt: "技术人员正在安装天花板嵌入式冷气",
  },
  brands: { title: "我们经营的品牌" },
  projects: { title: "精选项目", text: "我们曾经服务过的部分地点。" },
  contact: {
    title: "联系我们",
    text: "请告诉我们您的地点、冷气类型以及需要的服务。",
    call: "致电",
    email: "发电邮至",
    map: "在 Google 地图中打开地址",
    facebook: "Super Airplus 的 Facebook 专页",
    whatsapp: "WhatsApp",
  },
};

export const dictionaries = { en, zh };

export type Locale = keyof typeof dictionaries;

export const locales = Object.keys(dictionaries) as Locale[];

export const hasLocale = (value: string): value is Locale => value in dictionaries;

/** Per-language settings: the <html lang> value, the page URL, and the label shown on the switch button. */
export const localeInfo: Record<Locale, { htmlLang: string; href: string; label: string; switchTo: string }> = {
  en: { htmlLang: "en", href: "/", label: "EN", switchTo: "Switch to English" },
  zh: { htmlLang: "zh-Hans", href: "/zh", label: "中文", switchTo: "切换到中文" },
};
