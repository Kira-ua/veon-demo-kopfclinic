// Facts only from veon/client.json (ids in comments). Nothing here is invented.

export type Level = "rehab" | "neuro" | "lor" | "sleep";

/** Vertical position of each direction on the profile mark (fraction of the mark height, top → bottom)
 *  and how far the face contour reaches to the left at that height (fraction of the mark width). */
export const LEVELS: Record<Level, { y: number; reach: number }> = {
  rehab: { y: 0.13, reach: 0.215 },
  neuro: { y: 0.33, reach: 0.168 },
  lor: { y: 0.54, reach: 0.055 },
  sleep: { y: 0.73, reach: 0.128 },
};

export const PHONES = [
  { display: "+38 095 555 44 25", href: "tel:+380955554425", label: "Основний номер" },
  { display: "+38 098 555 44 25", href: "tel:+380985554425", label: "Ще один номер" },
  { display: "+38 066 988 49 21", href: "tel:+380669884921", label: "Ще один номер" },
] as const; // B-F005

export const EMAIL = "mail@kopfclinic.com.ua"; // B-F005

export const HOURS = [
  { days: "Понеділок – пʼятниця", short: "Пн–пт", time: "8:00–18:00" },
  { days: "Субота", short: "Сб", time: "8:00–16:00" },
  { days: "Неділя", short: "Нд", time: "вихідний" },
] as const; // B-F004

export const ADDRESS = {
  street: "вул. Степана Добоша, 8",
  city: "Ужгород",
  postal: "88000",
  region: "Закарпатська область",
}; // B-F004

export const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("вул. Степана Добоша, 8, Ужгород, 88000");

export const SOCIALS = [
  { name: "Instagram", href: "https://www.instagram.com/kopf.clinic.uzh/" },
  { name: "Facebook", href: "https://www.facebook.com/kopf.clinic.uzh" },
  { name: "YouTube", href: "https://www.youtube.com/@KopfClinic" },
] as const; // socials: confirmed

export interface Direction {
  level: Level;
  id: string;
  short: string;
  title: string;
  situation: string;
  services: string[];
  note?: string;
  photo: { base: string; widths: number[]; w: number; h: number; alt: string };
  more: { label: string; anchor?: string };
}

// business_lines + products_services; order = levels on the profile, top to bottom
export const DIRECTIONS: Direction[] = [
  {
    level: "rehab",
    id: "dir-rehab",
    short: "Реабілітація",
    title: "Відновлення після інсульту, травм, операцій",
    situation: "Цілодобовий стаціонар, денне перебування і амбулаторні заняття.",
    services: [
      "Стаціонарна реабілітація під цілодобовим наглядом",
      "Фізична реабілітація (амбулаторна)",
      "Одно- та двомісні палати, триразове харчування",
    ],
    photo: { base: "dir-rehab", widths: [320, 480], w: 480, h: 326, alt: "Заняття з фізичною терапевткою в залі реабілітації Kopf Clinic" },
    more: { label: "Умови стаціонару", anchor: "#rehab" },
  },
  {
    level: "neuro",
    id: "dir-neuro",
    short: "Неврологія",
    title: "Неврологія і рухові розлади",
    situation: "Консультація невролога, ботулінотерапія, діагностика.",
    services: [
      "Лікування рухових розладів і міоклонії",
      "Ботулінотерапія в неврології",
      "Блефароспазм, дистонія, кривошия",
      "Дуплексне сканування судин шиї, когнітивне тестування, електронейроміографія",
    ],
    photo: { base: "dir-neuro", widths: [480, 960], w: 960, h: 497, alt: "Лікарка Kopf Clinic розмовляє з пацієнткою в кабінеті неврології" },
    more: { label: "Сторінка неврології" },
  },
  {
    level: "lor",
    id: "dir-lor",
    short: "ЛОР",
    title: "ЛОР для дорослих і дітей",
    situation: "Огляд, діагностика й операції, окремо — дитячий ЛОР.",
    services: [
      "Дитячий ЛОР",
      "Аденотомія і тонзилектомія",
      "Септопластика і репозиція кісток носа",
      "Операції на середньому вусі: тимпанопластика, стапедопластика, мастоїдектомія",
    ],
    photo: { base: "dir-lor", widths: [320, 480], w: 480, h: 326, alt: "Дитяча лікарка-отоларинголог Kopf Clinic оглядає хлопчика" },
    more: { label: "Сторінка ЛОР" },
  },
  {
    level: "sleep",
    id: "dir-sleep",
    short: "Сон",
    title: "Хропіння і дослідження сну",
    situation: "Нічне дослідження в клініці і підбір лікування.",
    services: [
      "Полісомнографія і поліграфія",
      "Апаратне лікування хропіння: підбір СІПАП-терапії",
      "Оперативне лікування хропіння",
    ],
    note: "Для нічного дослідження — ліжко з видом на місто.",
    photo: { base: "dir-sleep", widths: [320, 480], w: 480, h: 308, alt: "Палата для нічного дослідження сну в Kopf Clinic" },
    more: { label: "Сторінка дослідження сну" },
  },
];

// B-F012 (selection from the clinic price list), grouped by level
export const PRICES: { level: Level; title: string; rows: { name: string; price: string }[] }[] = [
  {
    level: "rehab",
    title: "Реабілітація",
    rows: [
      { name: "Консультація лікаря фізичної та реабілітаційної медицини", price: "1 000" },
      { name: "Заняття з фахівцем, 30 хв", price: "600" },
      { name: "Групове заняття", price: "250" },
    ],
  },
  {
    level: "neuro",
    title: "Неврологія",
    rows: [{ name: "Консультація невролога", price: "800" }],
  },
  {
    level: "lor",
    title: "ЛОР",
    rows: [
      { name: "Первинний огляд ЛОР", price: "600" },
      { name: "Аденотомія", price: "12 000" },
      { name: "Тонзилектомія", price: "15 000" },
      { name: "Септопластика 1-го ступеня", price: "15 000" },
      { name: "Тимпанопластика", price: "21 000" },
      { name: "Стапедопластика", price: "27 000" },
    ],
  },
  {
    level: "sleep",
    title: "Дослідження сну",
    rows: [
      { name: "Полісомнографія", price: "4 500" },
      { name: "Поліграфія", price: "3 500" },
      { name: "Підбір СІПАП-терапії", price: "4 000" },
    ],
  },
];

// B-F011 (names and titles as published on the clinic's doctors carousel)
export const DOCTORS: { level: Level; title: string; people: { name: string; role: string; photo: string }[] }[] = [
  {
    level: "rehab",
    title: "Реабілітація",
    people: [
      { name: "Григоренко Дмитро", role: "Лікар фізичної та реабілітаційної медицини, фізичний терапевт", photo: "hryhorenko" },
      { name: "Чичерська Соломія", role: "Лікар фізичної та реабілітаційної медицини", photo: "chycherska" },
      { name: "Планчак Іван", role: "Фізичний терапевт, ерготерапевт", photo: "planchak" },
      { name: "Кинів Сніжана", role: "Фізичний терапевт", photo: "kyniv" },
      { name: "Білінська Вікторія", role: "Фізичний терапевт", photo: "bilinska" },
    ],
  },
  {
    level: "neuro",
    title: "Неврологія",
    people: [
      { name: "Карпінська Катерина", role: "Лікар-невролог", photo: "karpinska" },
      { name: "Поп Елен", role: "Лікар-невролог, терапевт мови і мовлення", photo: "pop" },
    ],
  },
  {
    level: "lor",
    title: "ЛОР",
    people: [
      { name: "Лешак Віталій", role: "Лікар-отоларинголог, кандидат медичних наук", photo: "leshak" },
      { name: "Добржанська Ірина", role: "Медичний директор, лікар-отоларинголог", photo: "dobrzhanska" },
      { name: "Даців Іванна", role: "Лікар-отоларинголог, дитячий отоларинголог", photo: "datsiv" },
      { name: "Зейкан Богдана", role: "Лікар-отоларинголог", photo: "zeikan" },
      { name: "Сабов Олександр", role: "Лікар-отоларинголог", photo: "sabov" },
      { name: "Павлище Тетяна", role: "Лікар-отоларинголог", photo: "pavlyshche" },
    ],
  },
];

// B-F015 — texts verbatim from the clinic homepage
export const REVIEWS = [
  {
    name: "Ксенія",
    city: "Ужгород",
    topic: "Неврологія, ботулінотерапія",
    text: [
      "Катерина Карпінська виконувала моїй мамі ботулінотерапію для зняття післяінсульної спастичності – все стерильно, чітко під контролем УЗД, якісно, кінцівки знов розгиналися, а біль минув.",
      "Щиро рекомендуємо клініку всім, хто шукає грамотних спеціалістів, які докопуються до суті проблеми, а не заліковують наслідки.",
    ],
  },
  {
    name: "Марія",
    city: "Ужгород",
    topic: "Неврологія, лікування після інсульту",
    text: [
      "Завдяки Катерині Олегівні моя мама жива. Ми пройшли довгий і складний шлях лікування після інсульту. Катерина Олегівна завжди була на зв'язку, підбирала ліки та змогла попередити повторення хвороби.",
    ],
  },
  {
    name: "Олег",
    city: "Ужгород",
    topic: "Реабілітація після поранення",
    text: [
      "Із лікарем Дмитром Григоренком я займався після важкого поранення. Завдяки Дмитру Віталійовичу я не лише знову ходжу на своїх двох, а ще й зміг розробити руку. Рекомендую цього лікаря!",
    ],
  },
  {
    name: "Ґабріелла",
    city: "Ужгород",
    topic: "ЛОР, аденотомія в дитини",
    text: [
      "Хочемо подякувати вашій клініці. В березні видаляли аденоїди синові. Вже місяць живемо спокійним життям. Малий спить спокйно цілу ніч, не прокидається, не плаче, не хропе. Дякуємо Віталію Івановичу за професіоналізм і всьому персоналу за розуміння і турботу))))",
    ],
  },
];

// B-F016
export const AMENITIES = [
  "Пандус і ліфт",
  "Доступні вбиральні",
  "Дитячий куточок",
  "Сповивальний столик",
  "Вода й чай, поки чекаєте",
  "Шафки для занять",
  "Ліжко з видом на місто для нічного дослідження сну",
];

// B-F014
export const REHAB_CONDITIONS = [
  "Цілодобовий медичний нагляд",
  "Доглядальники",
  "Одно- та двомісні палати",
  "Функціональні ліжка і протипролежневі матраци",
  "Триразове харчування",
  "Прогулянки",
  "Безбарʼєрна будівля",
  "Логопед і психолог у команді",
];
