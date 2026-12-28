import type { Block, ContentStatus, Location, Service } from "./types";

const JETOUR_SITE = "jetour.mn — src/lib/branches.ts";
const DRIVE = "Drive brand sheets (2026-10-16)";
const CHERY_SITE = "Sain Motors CHERY site (Desktop chery) — lib/content.ts site";

const mapSearch = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const mapListing = (placeId: string, latitude: number, longitude: number): Location["map"] => ({
  url: `${mapSearch(`${latitude},${longitude}`)}&query_place_id=${placeId}`,
  precision: "pin",
  coordinates: [latitude, longitude],
});

export const company = {
  name: "Sain Motors",
  fourSShowrooms: {
    status: "approved",
    source: "User confirmation on 2026-11-15: Sain Motors has two 4S showrooms",
    value: { mn: "2", en: "2" },
  } satisfies Block,
  distributorClaim: {
    status: "approved",
    source: "User's explicit confirmation on 2026-10-22: Sain Motors is the official distributor of 11 brands",
    value: {
      mn: "Сайн Моторс нь Монгол Улс дахь автомашины 11 брэндийн албан ёсны дистрибьютор юм.",
      en: "Sain Motors is the official distributor of 11 automotive brands in Mongolia.",
    },
  } satisfies Block,
  legalName: {
    status: "sourced",
    source: JETOUR_SITE,
    value: { mn: "Сайн Моторс ХХК", en: "Sain Motors LLC" },
  } satisfies Block,
  officeAddress: {
    status: "sourced",
    source: "Company address supplied by the user on 2026-11-17; street spelling Жамъян гүний cross-checked against https://back.sbd.gov.mn/storage/uploads/process/202503/file_1743407229224946_166376386915521.pdf",
    value: {
      mn: "Монгол Улс, Улаанбаатар хот, Сүхбаатар дүүрэг, 1-р хороо, Жамъян гүний гудамж, Аюуд Тауэр",
      en: "Ayud Tower, Jamyan Gun Street, 1st khoroo, Sukhbaatar district, Ulaanbaatar, Mongolia",
    },
  } satisfies Block,
  introduction: {
    status: "draft",
    source: "Homepage introduction supplied by the user on 2026-11-17; spelling and English copy edited for consistency",
    value: {
      mn: "Сайн Моторс ХХК нь БНХАУ-ын дэлхийд тэргүүлэгч автомашины 11 брэндийн Монгол дахь албан ёсны дистрибьютор юм. Та Улаанбаатар, Дархан, Эрдэнэт хот дахь манай шоурумуудад зочлон, өөрт тохирох автомашинаа сонгох боломжтой.",
      en: "Sain Motors LLC is the official distributor in Mongolia of 11 leading Chinese automotive brands. Visit our showrooms in Ulaanbaatar, Darkhan and Erdenet to find the car that’s right for you.",
    },
  } satisfies Block,
  milestones: {
    status: "sourced" as ContentStatus,
    source: DRIVE,
    items: [
      { year: 2023, brands: ["jetour"] },
      { year: 2024, brands: ["hongqi"] },
      { year: 2025, brands: ["byd", "aito", "riddara", "212", "bestune", "maxus"] },
      { year: 2026, brands: ["rely", "soueast"] },
    ],
  },
};

export const contact = {
  phone: { display: "7010-8855", href: "tel:+97670108855" },
  email: "marketing2@esain.mn",
  status: "sourced" as const,
  source: JETOUR_SITE,
};

export const socials = [
  { id: "facebook", label: "Facebook", url: "https://www.facebook.com/Sainmotors.mn" },
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/sainmotors.mn/" },
  { id: "youtube", label: "YouTube", url: "https://www.youtube.com/@SainMotorsLLC" },
] as const;

const UB = { mn: "Улаанбаатар", en: "Ulaanbaatar" };

export const locations: Location[] = [
  {
    id: "jetour-c1",
    kind: "showroom",
    name: { mn: "JETOUR шоурум", en: "JETOUR showroom" },
    city: UB,
    address: {
      mn: "Чингэлтэй дүүрэг, 5-р хороо, хуучнаар ХИД-1, C1 ТВ-ийн байр",
      en: "C1 TV building (former KhID-1), 5th khoroo, Chingeltei district",
    },
    landmark: { mn: "Holiday Inn зочид буудлын урд", en: "In front of the Holiday Inn hotel" },
    hours: [
      { days: { mn: "Даваа – Баасан", en: "Monday – Friday" }, time: { mn: "10:30 – 19:30", en: "10:30 – 19:30" } },
      { days: { mn: "Бямба", en: "Saturday" }, time: { mn: "13:00 – 18:00", en: "13:00 – 18:00" } },
      { days: { mn: "Ням", en: "Sunday" }, time: { mn: "Амарна", en: "Closed" } },
    ],
    phone: { display: "7010-8855", href: "tel:+97670108855" },
    email: "marketing2@esain.mn",
    map: { url: "https://maps.app.goo.gl/qh4YXME6ZKwLokRQ8", precision: "pin", coordinates: [47.9210074, 106.9015123] },
    photo: {
      key: "showroom-exterior",
      alt: {
        mn: "JETOUR болон Sain Motors-ын хаягтай шоурумын барилга",
        en: "Showroom building with JETOUR and Sain Motors signage",
      },
      status: "sourced",
      note: "Confirm this exterior is the showroom, not the service centre",
    },
    status: "sourced",
    source: `${JETOUR_SITE}; user-confirmed JETOUR map, 2026-10-28: WWC2+CJ2 J.Sambuu Street, CHD-5, Ulaanbaatar 15171`,
  },
  {
    id: "dolgoon-nuur",
    kind: "showroom",
    name: { mn: "Дөлгөөн нуур шоурум", en: "Dolgoon Nuur showroom" },
    city: UB,
    address: { mn: "Сүхбаатар дүүрэг, 9-р хороо, Дөлгөөн нуур", en: "Dolgoon Nuur, 9th khoroo, Sukhbaatar district" },
    landmark: { mn: "Computer Mall-ын чанх урд", en: "Directly opposite Computer Mall" },
    map: mapListing("ChIJO1_oeQCTll0RdPMIYh2EVxk", 47.9287372, 106.9107335),
    brandMaps: {
      riddara: mapListing("ChIJMTR_IQCTll0RhE3Y3XJnnUk", 47.9286682, 106.9105674),
    },
    status: "sourced",
    source: `${DRIVE}: 212, CHERY RELY, Riddara; 212 and RIDDARA Google Maps listings supplied by the user on 2026-12-28, which also give the district and khoroo`,
  },
  {
    id: "sansar",
    kind: "showroom",
    name: { mn: "Сансар шоурум", en: "Sansar showroom" },
    city: UB,
    address: {
      mn: "Баянзүрх дүүрэг, 1-р хороо, 12-р хороолол",
      en: "12th microdistrict, 1st khoroo, Bayanzürkh district",
    },
    landmark: {
      mn: "Сансарын Петровис шатахуун түгээх станцын баруун талд",
      en: "West of the Petrovis filling station in Sansar",
    },
    map: mapListing("ChIJs3bQAACTll0R2AGdd8s8tVk", 47.9281446, 106.9359515),
    brandMaps: {
      bestune: mapListing("ChIJmYZUbQCTll0Rp61iEkxi5zg", 47.9279431, 106.9359527),
      aito: { url: "https://maps.app.goo.gl/gaA9bbEakpvoLXQo7", precision: "pin", coordinates: [47.9280586, 106.9359297] },
    },
    status: "sourced",
    source: `${DRIVE}: FAW HONGQI, FAW BESTUNE, AITO; AITO Google Maps listing supplied by the user on 2026-12-02, HONGQI and BESTUNE listings on 2026-12-28`,
  },
  {
    id: "byd-4s",
    kind: "showroom",
    name: { mn: "BYD 4S шоурум", en: "BYD 4S showroom" },
    city: UB,
    address: { mn: "Баянгол дүүрэг, Москвагийн гудамж", en: "Moscow Street, Bayangol district" },
    landmark: { mn: "Цамбагарав төвийн баруун урд", en: "South-west of the Tsambagarav centre" },
    map: { url: "https://maps.app.goo.gl/BkpbhfBnyKxKoxyM8", precision: "pin", coordinates: [47.9117408, 106.8434762] },
    serviceBrands: ["byd"],
    status: "sourced",
    source: `${DRIVE}: BYD; user-confirmed BYD 4S map, 2026-10-28; point updated from the same listing, 2026-12-28`,
  },
  {
    id: "chery-narny",
    kind: "showroom",
    name: { mn: "CHERY шоурум", en: "CHERY showroom" },
    city: UB,
    address: { mn: "Баянгол дүүрэг, 26-р хороо, Нарны хороолол", en: "Narny Khoroolol, 26th khoroo, Bayangol district" },
    landmark: { mn: "Parko Riveria", en: "Parko Riveria" },
    hours: [
      { days: { mn: "Даваа – Баасан", en: "Monday – Friday" }, time: { mn: "09:00 – 21:00", en: "09:00 – 21:00" } },
      { days: { mn: "Бямба", en: "Saturday" }, time: { mn: "09:00 – 19:00", en: "09:00 – 19:00" } },
      { days: { mn: "Ням", en: "Sunday" }, time: { mn: "Амарна", en: "Closed" } },
    ],
    map: { url: "https://www.google.com/maps/dir/?api=1&destination=47.904448%2C106.902714", precision: "pin", coordinates: [47.904448, 106.902714] },
    status: "sourced",
    source: CHERY_SITE,
  },
  {
    id: "darkhan",
    kind: "showroom",
    name: { mn: "Дархан шоурум", en: "Darkhan showroom" },
    city: { mn: "Дархан", en: "Darkhan" },
    address: { mn: "Дархан плазагаас Шинэ Дархан явах замд", en: "On the road from Darkhan Plaza to New Darkhan" },
    phone: { display: "8808-5595", href: "tel:+97688085595" },
    email: "marketing2@esain.mn",
    map: { url: mapSearch("Сайн Моторс Дархан шоурум, Дархан плаза, Дархан, Монгол"), precision: "search" },
    status: "sourced",
    source: `${DRIVE}: 212 team sheet, tab MAXUS; user's Sain Motors Darkhan Facebook screenshot, 2026-10-28 (phone, email, address). Supplied directions URL targets 0,0 and is not used as a pin.`,
  },
  {
    id: "erdenet",
    kind: "showroom",
    name: { mn: "Эрдэнэт шоурум", en: "Erdenet showroom" },
    city: { mn: "Эрдэнэт", en: "Erdenet" },
    address: { mn: "Орхон молл дэлгүүр, Sain Electronics", en: "Sain Electronics, Orkhon Mall" },
    phone: { display: "9909-6347", href: "tel:+97699096347" },
    map: { url: mapSearch("Орхон молл Sain Electronics, Эрдэнэт, Монгол"), precision: "search" },
    status: "sourced",
    source: "User-supplied Erdenet showroom announcement, 2026-10-28: Orkhon Mall, Sain Electronics; 99096347. Brand coverage, opening hours and precise map pin not supplied.",
  },
  {
    id: "service-centre",
    kind: "service",
    name: { mn: "JETOUR үйлчилгээний төв", en: "JETOUR service centre" },
    city: UB,
    address: {
      mn: "Хан-Уул дүүрэг, ТЭЦ-4-ийн баруун хойно",
      en: "North-west of Thermal Power Plant No. 4, Khan-Uul district",
    },
    landmark: { mn: "Sandvik Customer Service Center-ийн ард", en: "Behind the Sandvik Customer Service Center" },
    hours: [
      { days: { mn: "Даваа – Баасан", en: "Monday – Friday" }, time: { mn: "09:00 – 18:00", en: "09:00 – 18:00" } },
      { days: { mn: "Бямба", en: "Saturday" }, time: { mn: "10:00 – 15:00", en: "10:00 – 15:00" } },
      { days: { mn: "Ням", en: "Sunday" }, time: { mn: "Амарна", en: "Closed" } },
    ],
    phone: { display: "7010-8855", href: "tel:+97670108855" },
    email: "marketing2@esain.mn",
    map: { url: "https://www.google.com/maps/dir/?api=1&destination=47.897841%2C106.796819", precision: "pin", coordinates: [47.897841, 106.796819] },
    serviceBrands: ["jetour"],
    status: "sourced",
    source: JETOUR_SITE,
  },
];

export const services: Service[] = [
  {
    id: "sales",
    title: { mn: "Шинэ автомашин", en: "New cars" },
    body: {
      mn: "Загваруудаа шоурумд үзэж, үнэ, нөхцөлийг борлуулалтын багаас лавлаарай.",
      en: "See models at the showroom and ask the sales team about pricing and terms.",
    },
    brands: ["jetour", "soueast", "chery", "byd", "riddara", "aito", "212", "bestune", "rely", "maxus", "hongqi"],
    status: "draft",
    source: `${DRIVE}; company brand banner`,
  },
  {
    id: "financing",
    title: { mn: "Санхүүжилтийн зөвлөгөө", en: "Financing advice" },
    body: {
      mn: "Зээлийн нөхцөл, бүрдүүлэх материалын талаар зөвлөгөө аваарай.",
      en: "Get help with loan terms and the documents you need.",
    },
    brands: ["jetour", "chery"],
    locations: ["jetour-c1", "chery-narny"],
    status: "draft",
    source: `${JETOUR_SITE} (showroom services); ${CHERY_SITE}.finance (leasing from 10% down, up to 96 months)`,
  },
  {
    id: "after-sales",
    title: { mn: "Үйлдвэрийн баталгаа", en: "Factory warranty" },
    body: {
      mn: "Доорх брэндийн автомашинууд үйлдвэрийн баталгаа, борлуулалтын дараах үйлчилгээтэй.",
      en: "Vehicles from the brands listed below come with factory warranty and after-sales support.",
    },
    brands: ["jetour", "chery", "hongqi", "byd", "aito", "riddara", "212", "rely", "soueast"],
    status: "draft",
    source: `${DRIVE} (distributor statements); SOUEAST BRAND sheet supplied 2026-10-22 (warranty and after-sales); ${JETOUR_SITE} (warranty repairs); ${CHERY_SITE}.warranty (3 years or 100,000 km)`,
  },
  {
    id: "repair",
    title: { mn: "Засвар, сэлбэг", en: "Repairs and parts" },
    body: {
      mn: "JETOUR, BYD-ийн үйлчилгээний байршлыг доороос харна уу. SOUEAST-ийн байршлыг брэндийн багаас лавлаарай.",
      en: "Find JETOUR and BYD service locations below. For SOUEAST, contact the brand team.",
    },
    brands: ["jetour", "byd", "soueast"],
    locations: ["service-centre", "byd-4s"],
    status: "draft",
    source: `${JETOUR_SITE}; ${DRIVE}: BYD; SOUEAST BRAND sheet supplied 2026-10-22 (repair and parts support, workshop not specified)`,
  },
];

