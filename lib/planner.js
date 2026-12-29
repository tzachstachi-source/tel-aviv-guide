// הנתונים והתכנון המהיר. משמש גם את הדפדפן וגם את השרת.
export const CATEGORIES = { food: 'אוכל', beach: 'ים', culture: 'תרבות' };

export const PLACES = [
  { id: 'port', name: 'נמל תל אביב', english: 'Tel Aviv Port', sign: 'הנמל', category: 'food', lat: 32.0965, lng: 34.7733, kids: true,
    text: 'טיילת עץ רחבה על שפת הים, עם מסעדות, בתי קפה וחנויות.' },
  { id: 'sarona', name: 'שרונה מרקט', english: 'Sarona Market', sign: 'שרונה', category: 'food', lat: 32.0715, lng: 34.7868, kids: true,
    text: 'שוק אוכל מקורה וממוזג עם דוכנים ומסעדות, ליד מתחם שרונה הירוק.' },
  { id: 'carmel', name: 'שוק הכרמל', english: 'Carmel Market', sign: 'שוק הכרמל', category: 'food', lat: 32.0687, lng: 34.7690, kids: true,
    text: 'השוק הגדול והתוסס של העיר, עם פירות, מאפים ואוכל רחוב.' },
  { id: 'levinsky', name: 'שוק לוינסקי', english: 'Levinsky Market', sign: 'לוינסקי', category: 'food', lat: 32.0602, lng: 34.7726, kids: false,
    text: 'רחובות של תבלינים, פיצוחים ומעדניות ותיקות בשכונת פלורנטין.' },
  { id: 'nahat', name: 'קפה נחת', english: 'Nahat Coffee', sign: 'נחת', category: 'food', lat: 32.0799, lng: 34.7753, kids: false,
    text: 'בית קפה ובית קלייה קטן ליד כיכר דיזנגוף, לאוהבי קפה טוב.' },
  { id: 'shneor', name: 'קפה שניאור', english: 'Cafe Shneor', sign: 'שניאור', category: 'food', lat: 32.0745, lng: 34.7704, kids: true,
    text: 'בית קפה שכונתי ונעים, עם ארוחות בוקר והרבה מנות טבעוניות.' },
  { id: 'hakosem', name: 'הקוסם', english: 'HaKosem', sign: 'הקוסם', category: 'food', lat: 32.0764, lng: 34.7767, kids: true,
    text: 'אוכל רחוב אהוב: פלאפל, סביח ושווארמה בפיתה.' },
  { id: 'abu-hassan', name: 'אבו חסן', english: 'Abu Hassan', sign: 'אבו חסן', category: 'food', lat: 32.0502, lng: 34.7509, kids: true,
    text: 'חומוסייה מפורסמת ביפו, פשוטה ומהירה, שפתוחה בבוקר ובצהריים.' },
  { id: 'old-man-sea', name: 'הזקן והים', english: 'The Old Man and the Sea', sign: 'הזקן והים', category: 'food', lat: 32.0528, lng: 34.7498, kids: true,
    text: 'מסעדת דגים ליד הים בנמל יפו, עם שולחן מלא סלטים.' },
  { id: 'goocha', name: "גוצ'ה דיזנגוף", english: 'Goocha Dizengoff', sign: "גוצ'ה", category: 'food', lat: 32.0847, lng: 34.7743, kids: true,
    text: 'מסעדת דגים ופירות ים ותיקה ונינוחה ברחוב דיזנגוף.' },
  { id: 'port-said', name: 'פורט סעיד', english: 'Port Said', sign: 'פורט סעיד', category: 'food', lat: 32.0648, lng: 34.7721, kids: false,
    text: 'מסעדה ובר תוססים לערב, עם תקליטים ושולחנות ליד בית הכנסת הגדול.' },
  { id: 'rothschild-48', name: 'רוטשילד 48 בראסרי', english: 'Rothschild 48 Brasserie', sign: 'רוטשילד 48', category: 'food', lat: 32.0639, lng: 34.7749, kids: false,
    text: 'בראסרי אלגנטי בסגנון צרפתי בשדרות רוטשילד, לארוחת ערב חגיגית.' },
  { id: 'metzitzim', name: 'חוף מציצים', english: 'Metzitzim Beach', sign: 'מציצים', category: 'beach', lat: 32.0936, lng: 34.7710, kids: true,
    text: 'חוף נעים בצפון העיר, במרחק הליכה קצר מהנמל.' },
  { id: 'gordon', name: 'חוף גורדון', english: 'Gordon Beach', sign: 'גורדון', category: 'beach', lat: 32.0828, lng: 34.7675, kids: true,
    text: 'חוף מרכזי ופופולרי, עם חול רחב ומשחקי כדורעף.' },
  { id: 'frishman', name: 'חוף פרישמן', english: 'Frishman Beach', sign: 'פרישמן', category: 'beach', lat: 32.0803, lng: 34.7669, kids: true,
    text: 'חוף עירוני מלא חיים על הטיילת, קרוב לבתי קפה ולמלונות.' },
  { id: 'jerusalem', name: 'חוף ירושלים', english: 'Jerusalem Beach', sign: 'ירושלים', category: 'beach', lat: 32.0739, lng: 34.7642, kids: true,
    text: 'חוף מרכזי בקצה רחוב אלנבי, במרחק הליכה משוק הכרמל.' },
  { id: 'art-museum', name: 'מוזיאון תל אביב לאמנות', english: 'Tel Aviv Museum of Art', sign: 'מוזיאון תל אביב', category: 'culture', lat: 32.0773, lng: 34.7869, kids: true,
    text: 'אמנות ישראלית ובינלאומית, מודרנית ועכשווית, בבניין מרשים.' },
  { id: 'habima', name: 'תיאטרון הבימה', english: 'Habima Theatre', sign: 'הבימה', category: 'culture', lat: 32.0725, lng: 34.7793, kids: false,
    text: 'התיאטרון הלאומי של ישראל, בכיכר גדולה בקצה שדרות רוטשילד.' },
  { id: 'eretz-israel', name: 'מוזיאון ארץ ישראל', english: 'Eretz Israel Museum', sign: 'ארץ ישראל', category: 'culture', lat: 32.1028, lng: 34.7956, kids: true,
    text: 'תערוכות על היסטוריה, ארכאולוגיה ותרבות הארץ, סביב גן פתוח.' },
  { id: 'clock-tower', name: 'מגדל השעון ביפו', english: 'Jaffa Clock Tower', sign: 'מגדל השעון', category: 'culture', lat: 32.0556, lng: 34.7566, kids: true,
    text: 'סמל מוכר מתחילת המאה העשרים, ונקודת פתיחה טובה לסיור ביפו העתיקה.' }
];

// מחירים מהענף prices: רק מה שנמצא לו מקור. מה שחסר מוצג כ"לא ידוע".
// רמת מחיר לפי אמצע הטווח למנה עיקרית: עד 50 זול, עד 100 בינוני, ומעל זה יקר.
const DETAILS = {
  port: {},
  sarona: {},
  carmel: {},
  levinsky: {},
  nahat: {  },
  shneor: { level: 'בינוני', min: 60, max: 72, asOf: '29.12.2026',
    dishes: ['שקשוקה', 'שניצל', "מג'דרה וירקות בתנור", 'פפרדלה אונטריב'],
    menu: 'https://www.shneor-cafe.com/_files/ugd/fc293c_26bc630e5e4f47dea091f29be7553b7a.pdf' },
  // המחיר מכתבה ב-ice מ-24.12.2026, ורק למנת פלאפל
  hakosem: { level: 'זול', min: 27, max: 27, unit: 'מנת פלאפל', asOf: '24.12.2026',
    dishes: ['פלאפל', 'שווארמה'] },
  'abu-hassan': { dishes: ['חומוס', 'מסבחה', 'פול', 'משולש'] },
  'old-man-sea': { level: 'יקר', min: 109, max: 159, asOf: '29.12.2026',
    dishes: ['דניס', 'שרימפס', 'שיפודי פרגית', 'צלעות כבש'],
    menu: 'https://hazakenvehayam.rol.co.il/%D7%AA%D7%A4%D7%A8%D7%99%D7%98-%D7%94%D7%9E%D7%A1%D7%A2%D7%93%D7%94/' },
  goocha: { level: 'יקר', min: 84, max: 176, asOf: '29.12.2026',
    dishes: ['שרימפס חמאה ושום', "פיש אנד צ'יפס", 'לינגוויני פירות ים', 'קוד שחור במיסו'],
    menu: 'https://www.goocha.co.il/wp-content/uploads/2026/09/%D7%AA%D7%A4%D7%A8%D7%99%D7%98-%D7%A7%D7%98%D7%9F-%D7%A2%D7%93%D7%9B%D7%95%D7%9F-%D7%A7%D7%99%D7%A5-26-%D7%A2%D7%91%D7%A8%D7%99%D7%AA.pdf' },
  // אין תפריט באתר רשמי. המחירים מאתר תפריטים שבדק אותם מול וולט
  'port-said': { level: 'בינוני', min: 36, max: 64, unit: 'מנה', note: 'לפי מחירי משלוח', asOf: '18.12.2026',
    dishes: ['מסבחה שעועית לימה', 'ליבת חציל', 'מלנזנה', "סנדוויץ' קורנביף"],
    menu: 'https://tafritiya.com/menu/%D7%AA%D7%9C%20%D7%90%D7%91%D7%99%D7%91/%D7%A4%D7%95%D7%A8%D7%98%20%D7%A1%D7%A2%D7%99%D7%93/' },
  'rothschild-48': { level: 'יקר', min: 78, max: 189, asOf: '29.12.2026',
    dishes: ['המבורגר ביין', 'לברק שלם', 'פפרדלה ראגו טלה', 'פילה בקר'],
    menu: 'https://r48.co.il/he/%D7%90%D7%A8%D7%95%D7%97%D7%AA_%D7%A6%D7%94%D7%A8%D7%99%D7%99%D7%9D_%D7%91%D7%A8%D7%90%D7%A1%D7%A8%D7%99_%D7%A8%D7%95%D7%98%D7%A9%D7%99%D7%9C%D7%93_48/' },
  // חופים: tlvbeaches.com, עודכן בדצמבר 2026
  metzitzim: { entry: 'חינם', asOf: '29.12.2026' },
  gordon: { entry: 'חינם', asOf: '29.12.2026' },
  frishman: { entry: 'חינם', asOf: '29.12.2026' },
  jerusalem: { entry: 'חינם', asOf: '29.12.2026' },
  // המוזיאונים: האתרים הרשמיים. הבימה: מחיר רגיל לפי ticketsi.co.il, עודכן ב-28.11.2026
  'art-museum': { entry: 'בתשלום', ticket: 55, asOf: '29.12.2026' },
  habima: { entry: 'בתשלום', ticket: 220, asOf: '28.11.2026' },
  'eretz-israel': { entry: 'בתשלום', ticket: 58, note: 'עד גיל 18 חינם', asOf: '29.12.2026' },
  'clock-tower': {}
};
for (const place of PLACES) place.details = DETAILS[place.id];

const shekels = (min, max) => (min === max ? `בערך ${min} ש"ח` : `בערך ${min} עד ${max} ש"ח`);

export function priceText({ details }) {
  const asOf = [details.note, `נכון ל-${details.asOf}`].filter(Boolean).join(', ');
  if (details.level) return `מחיר ${details.level}, ${details.unit || 'מנה עיקרית'} ${shekels(details.min, details.max)} (${asOf})`;
  if (details.entry === 'חינם') return `כניסה חינם (${asOf})`;
  if (details.entry) return `כרטיס רגיל ${shekels(details.ticket, details.ticket)} (${asOf})`;
  return 'מחיר לא ידוע';
}

// הערכות גסות לתכנון, לפי תיאורי המקומות. לא שעות פתיחה.
const DAY_ONLY = new Set(['abu-hassan', 'carmel', 'levinsky', 'art-museum', 'eretz-israel', 'metzitzim', 'gordon', 'frishman', 'jerusalem', 'nahat', 'shneor']);
const EVENING_ONLY = new Set(['port-said', 'rothschild-48']);
const SIMPLE = new Set(['port', 'carmel', 'levinsky', 'hakosem', 'abu-hassan', 'metzitzim', 'gordon', 'frishman', 'jerusalem', 'clock-tower']);
const STAY = { food: 45, beach: 60, culture: 50 };

export const findPlace = (id) => PLACES.find((place) => place.id === id);
export const stayMinutes = (place) => (place.id === 'clock-tower' ? 20 : STAY[place.category]);

export function walkMinutes(a, b) {
  const north = (a.lat - b.lat) * 111000;
  const east = (a.lng - b.lng) * 94000;
  return Math.max(2, Math.round(Math.hypot(north, east) * 1.3 / 75)); // עיקוף רחובות, הליכה נינוחה
}

export function routeMinutes(stops) {
  return stops.reduce((sum, stop, i) => sum + stayMinutes(stop) + (i ? walkMinutes(stops[i - 1], stop) : 0), 0);
}

export function understand(text) {
  const words = { שעתיים: 2, שלוש: 3, ארבע: 4, חמש: 5, שש: 6 };
  let hours = 3;
  const digits = text.match(/(\d+)\s*שעות/);
  const word = text.match(/(שלוש|ארבע|חמש|שש)\s+שעות/);
  if (digits) hours = Number(digits[1]);
  else if (word) hours = words[word[1]];
  else if (/שעתיים/.test(text)) hours = 2;
  else if (/חצי יום/.test(text)) hours = 4;
  else if (/יום שלם|כל היום/.test(text)) hours = 6;

  const wants = [];
  if (/(^|[\s,.])[בלוהמ]*(ים|חוף|חופים|טיילת|שקיעה)(?=$|[\s,.!?])/.test(text)) wants.push('beach');
  if (/אוכל|לאכול|קפה|מסעד|שוק|שווקים|חומוס|פלאפל|רעב|ארוח|טעים/.test(text)) wants.push('food');
  if (/תרבות|מוזיאון|אמנות|תיאטרון|היסטורי|יפו|תערוכ/.test(text)) wants.push('culture');
  return {
    hours: Math.min(8, Math.max(1, hours)),
    wants,
    kids: !/בלי (ה)?ילד/.test(text) && /ילד|תינוק|משפח|בת \d|בן \d/.test(text),
    evening: /ערב|לילה/.test(text),
    simple: /זול|תקציב|שקל|₪|חינם|לא יקר/.test(text),
    jaffa: /יפו/.test(text)
  };
}

const isExpensive = ({ details }) => details.level === 'יקר' || details.ticket > 100;

// למה המקום נבחר, רק לפי מה שהמבקר באמת ביקש
export function reasonFor(place, text) {
  const wish = understand(text);
  const why = [];
  if (wish.wants.includes(place.category)) why.push(`ביקשתם ${CATEGORIES[place.category]}`);
  if (wish.kids && place.kids) why.push('מתאים לילדים');
  if (wish.jaffa && place.lat < 32.057) why.push('נמצא ביפו');
  if (wish.evening && EVENING_ONLY.has(place.id)) why.push('טוב לערב');
  return why.join(', ');
}

function permutations(list) {
  if (list.length < 2) return [list];
  return list.flatMap((item, i) => permutations([...list.slice(0, i), ...list.slice(i + 1)]).map((rest) => [item, ...rest]));
}
const walking = (stops) => stops.slice(1).reduce((sum, stop, i) => sum + walkMinutes(stops[i], stop), 0);

export function shortestOrder(stops) {
  return permutations(stops).reduce((best, order) => (walking(order) < walking(best) ? order : best));
}

function allowed(place, wish) {
  return (!wish.kids || place.kids) && !(wish.evening ? DAY_ONLY : EVENING_ONLY).has(place.id);
}

// תכנון בלי AI: בודק את כל השילובים ובוחר מגוון, מתאים וקרוב
export function quickPlan(text) {
  const wish = understand(text);
  const size = wish.hours <= 2 ? 2 : wish.hours <= 4 ? 3 : 4;
  const pool = PLACES.filter((place) => allowed(place, wish));
  let best = null;
  const visit = (start, picked) => {
    if (picked.length === size) {
      const order = shortestOrder(picked);
      const kinds = new Set(picked.map((place) => place.category));
      let score = kinds.size * 14 - walking(order);
      for (const want of wish.wants) score += kinds.has(want) ? 40 : 0;
      if (wish.wants.length) score -= picked.filter((place) => !wish.wants.includes(place.category)).length * 18;
      if (wish.simple) {
        score += picked.filter((place) => SIMPLE.has(place.id)).length * 15;
        score -= picked.filter(isExpensive).length * 80;
      }
      if (wish.jaffa) score += picked.filter((place) => place.lat < 32.057).length * 30;
      score -= Math.max(0, picked.filter((place) => place.category === 'food').length - 2) * 20;
      score -= Math.max(0, picked.filter((place) => place.category === 'beach').length - 1) * 45; // חופים סמוכים דומים מדי
      score -= Math.max(0, routeMinutes(order) - wish.hours * 60);
      if (!best || score > best.score) best = { score, order };
      return;
    }
    for (let i = start; i < pool.length; i++) visit(i + 1, [...picked, pool[i]]);
  };
  visit(0, []);
  return best.order;
}

// מחליף תחנה אחת במקום הקרוב ביותר מאותו סוג שעוד לא הוצע
export function swapStop(stops, index, text, seen = new Set()) {
  const old = stops[index];
  const wish = understand(text);
  const others = PLACES.filter((place) => !(wish.simple && isExpensive(place)) && !stops.includes(place) && !seen.has(place.id) && allowed(place, wish));
  const same = others.filter((place) => place.category === old.category);
  const near = (same.length ? same : others).sort((a, b) => walkMinutes(old, a) - walkMinutes(old, b))[0];
  if (!near) return null;
  return shortestOrder(stops.map((stop, i) => (i === index ? near : stop)));
}
