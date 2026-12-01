// ==========================================
// Yedek kurs bilgileri
// Kurslar normalde yönetim panelinden (veritabanından) gelir. Bu liste yalnızca
// veritabanına ulaşılamadığında gösterilir; tutarlar ve şartlar paneldekilerle aynı tutulmalıdır.
// ==========================================

import { Course } from "@/types";

// Kurs görselleri public/kurslar/ içinde; GitHub Pages gibi alt klasörde yayında da doğru adres üretilir
const gorsel = (ad: string) => `${import.meta.env.BASE_URL}kurslar/${ad}.jpg`;

// Kurumdan gelen ilk sürümdeki görseller (biri üzerinde "YALOVA" yazıyordu). Panelde hâlâ bunlar
// duruyorsa yerine yenileri gösterilir; panelden yeni görsel yüklenince o geçerli olur.
const ESKI_GORSELLER = [
  "uz8yau5di6xzljtgl9ws",
  "nkhkd0l6o9pwr0xbpc5c",
  "jqdbyotcllf67c96espn",
  "cjjwd6ql9ca2gghkka10",
];

export const defaultCourses: Course[] = [
  {
    id: "silahli",
    slug: "temel-silahli-egitim",
    title: "Temel Silahlı Özel Güvenlik Eğitimi",
    description: "Silahlı özel güvenlik görevlisi olmak için gereken temel eğitim.",
    image: gorsel("silahli"),
    duration: "120 saat",
    price: 18000,
    curriculum: [
      "Özel Güvenlik Hukuku",
      "Silah Bilgisi ve Atış Eğitimi",
      "Güvenlik Tedbirleri",
      "Olay Yeri Koruma",
      "İlk Yardım",
      "Etkili İletişim",
      "Kalabalık Yönetimi",
      "Yangın Güvenliği",
    ],
    requirements: [
      "T.C. vatandaşı olmak",
      "21 yaşını doldurmuş olmak",
      "En az lise mezunu olmak",
      "Engel olan bir adli sicil kaydı bulunmamak",
      "Silahlı özel güvenlik görevlisi olur sağlık kurulu raporu (devlet hastanesinden)",
    ],
    documents: [
      "T.C. kimlik kartı fotokopisi (2 adet)",
      "Mezuniyet belgesi (2 adet, e-Devlet çıktısı)",
      "Biyometrik fotoğraf (1 adet, beyaz fon)",
      "Vesikalık fotoğraf (3 adet)",
      "\"Silahlı özel güvenlik görevlisi olur\" ibareli sağlık kurulu raporu (aslı ve fotokopisi)",
    ],
    isActive: true,
    order: 1,
  },
  {
    id: "silahsiz",
    slug: "temel-silahsiz-egitim",
    title: "Temel Silahsız Özel Güvenlik Eğitimi",
    description: "Silahsız özel güvenlik görevlisi olmak için gereken temel eğitim.",
    image: gorsel("silahsiz"),
    duration: "100 saat",
    price: 15000,
    curriculum: [
      "Özel Güvenlik Hukuku",
      "Güvenlik Tedbirleri",
      "Olay Yeri Koruma",
      "İlk Yardım",
      "Etkili İletişim",
      "Kalabalık Yönetimi",
      "Yangın Güvenliği",
    ],
    requirements: [
      "T.C. vatandaşı olmak",
      "18 yaşını doldurmuş olmak",
      "En az ortaokul (ilköğretim) mezunu olmak",
      "Engel olan bir adli sicil kaydı bulunmamak",
      "Silahsız özel güvenlik görevlisi olur sağlık raporu",
    ],
    documents: [
      "T.C. kimlik kartı fotokopisi (2 adet)",
      "Mezuniyet belgesi (2 adet, e-Devlet çıktısı)",
      "Biyometrik fotoğraf (1 adet, beyaz fon)",
      "Vesikalık fotoğraf (3 adet)",
      "\"Silahsız özel güvenlik görevlisi olur\" ibareli sağlık kurulu raporu (aslı ve fotokopisi)",
    ],
    isActive: true,
    order: 2,
  },
  {
    id: "silahli-yenileme",
    slug: "silahli-yenileme-egitimi",
    title: "Silahlı Yenileme Eğitimi",
    description: "Silahlı özel güvenlik kimlik kartının süresini uzatmak için yenileme eğitimi.",
    image: gorsel("yenileme"),
    duration: "60 saat",
    price: 9000,
    curriculum: [],
    requirements: [],
    documents: [
      "2 adet özel güvenlik kimlik kartı fotokopisi",
      "2 adet nüfus cüzdanı fotokopisi",
      "2 adet ikametgâh belgesi (e-Devlet'ten alınan geçerlidir)",
      "2 adet mezuniyet belgesi fotokopisi",
      "2 adet vesikalık fotoğraf",
      "2 adet beyaz fonlu biyometrik fotoğraf (erkekler sakalsız)",
    ],
    isActive: true,
    order: 3,
  },
  {
    id: "silahsiz-yenileme",
    slug: "silahsiz-yenileme-egitimi",
    title: "Silahsız Yenileme Eğitimi",
    description: "Silahsız özel güvenlik kimlik kartının süresini uzatmak için yenileme eğitimi.",
    image: gorsel("silahsiz-yenileme"),
    duration: "50 saat",
    price: 7500,
    curriculum: [],
    requirements: [],
    documents: [
      "2 adet özel güvenlik kimlik kartı fotokopisi",
      "2 adet nüfus cüzdanı fotokopisi",
      "2 adet ikametgâh belgesi (e-Devlet'ten alınan geçerlidir)",
      "2 adet mezuniyet belgesi fotokopisi",
      "2 adet vesikalık fotoğraf",
      "2 adet beyaz fonlu biyometrik fotoğraf (erkekler sakalsız)",
    ],
    isActive: true,
    order: 4,
  },
  {
    id: "silah-fark",
    slug: "silah-fark-egitimi",
    title: "Silah Fark Eğitimi",
    description:
      "Silahsız özel güvenlik kimlik kartı olanların kartlarını silahlıya çevirmek için aldığı eğitim. Hukuk, ilk yardım ve iletişim derslerinden muaftır; eğitim silah bilgisi ve atış üzerinedir.",
    image: gorsel("silah-fark"),
    duration: "20 saat",
    price: 5000,
    curriculum: [
      "Silah Bilgisi ve Mekaniği",
      "Silah Güvenliği ve Taşıma",
      "Sökme, Takma ve Bakım",
      "Atış ve Poligon Eğitimi",
    ],
    requirements: [
      "Silahsız özel güvenlik kimlik kartı sahibi olmak",
      "21 yaşını doldurmuş olmak",
      "En az lise mezunu olmak",
      "Silahlı özel güvenlik görevlisi olur sağlık kurulu raporu (devlet hastanesinden)",
    ],
    documents: [
      "T.C. kimlik kartı fotokopisi (2 adet)",
      "Diploma veya mezuniyet belgesi fotokopisi (2 adet, e-Devlet çıktısı olur)",
      "Biyometrik fotoğraf (1 adet, beyaz fon)",
      "Vesikalık fotoğraf (3 adet)",
      "\"Silahlı özel güvenlik görevlisi olur\" ibareli sağlık kurulu raporu (aslı ve fotokopisi)",
      "Mevcut silahsız kimlik kartının fotokopisi",
    ],
    isActive: true,
    order: 5,
  },
];

// Eğitimin türü adından anlaşılır; panelde adlar Türkçe karaktersiz de yazılmış olabilir ("Silahli")
export type KursTuru = "silahli" | "silahsiz" | "silahli-yenileme" | "silahsiz-yenileme" | "silah-fark" | "";
export const kursTuru = (title: string): KursTuru => {
  const t = (title || "")
    .toLocaleLowerCase("tr-TR")
    .replace(/[ıi̇]/g, "i")
    .replace(/ş/g, "s")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c");
  if (t.includes("fark")) return "silah-fark";
  if (t.includes("yenileme")) return t.includes("silahsiz") ? "silahsiz-yenileme" : "silahli-yenileme";
  if (t.includes("silahsiz")) return "silahsiz";
  if (t.includes("silahli")) return "silahli";
  return "";
};

// Paneldeki kurslarda eksik kalanları tamamlar (panelde girilen her zaman önceliklidir):
// - Görsel boşsa ya da ilk sürümden kalan görselse yeni görsel gösterilir.
// - Temel eğitimlerde "Kayıt İçin Gerekli Belgeler" boşsa varsayılan liste gösterilir.
// - Panelde silah fark eğitimi yoksa varsayılanı listenin sonuna eklenir.
export const kurslariTamamla = (liste: Course[]): Course[] => {
  const sonuc = liste.map((c) => {
    const tur = kursTuru(c.title);
    const v = defaultCourses.find((d) => d.id === tur);
    if (!v) return c;
    const yeni = { ...c };
    if (!c.image || ESKI_GORSELLER.some((e) => c.image.includes(e))) yeni.image = v.image;
    if (!c.documents?.length && (tur === "silahli" || tur === "silahsiz")) yeni.documents = v.documents;
    return yeni;
  });
  if (!sonuc.some((c) => kursTuru(c.title) === "silah-fark")) {
    const fark = defaultCourses.find((d) => d.id === "silah-fark");
    if (fark) sonuc.push(fark);
  }
  return sonuc;
};

// 0 ya da boş ücret: "Arayın"
export const kursUcreti = (p: Course["price"] | string | undefined) =>
  typeof p === "number" ? (p > 0 ? `${p.toLocaleString("tr-TR")} TL` : "Arayın") : p || "Arayın";
