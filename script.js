'use strict';

/* ---------- המקומות ---------- */

const CATEGORIES = { food: 'אוכל', beach: 'חופים', culture: 'תרבות' };

const PLACES = [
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

const findPlace = (id) => PLACES.find((place) => place.id === id);
const kidsText = (place) => (place.kids ? 'מתאים לילדים' : 'פחות מתאים לילדים קטנים');
const $ = (id) => document.getElementById(id);

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/* ---------- מחירים ותפריטים ---------- */

// רק מה שנמצא לו מקור. מה שחסר כאן מוצג כ"לא ידוע".
// רמת מחיר לפי אמצע הטווח למנה עיקרית: עד 50 זול, עד 100 בינוני, ומעל זה יקר.
// kinds: סוג המקום, כדי שהצעה אחרת תהיה מאותו סוג. הראשון הוא העיקרי.
const DETAILS = {
  port: { kinds: ['market'] },
  sarona: { kinds: ['market', 'meal'] },
  carmel: { kinds: ['market', 'meal'] },
  levinsky: { kinds: ['market'] },
  nahat: { kinds: ['cafe'], noMenu: true },
  shneor: { kinds: ['cafe', 'meal'], level: 'בינוני', min: 60, max: 72, asOf: '29.12.2026',
    dishes: ['שקשוקה', 'שניצל', "מג'דרה וירקות בתנור", 'פפרדלה אונטריב'],
    menu: 'https://www.shneor-cafe.com/_files/ugd/fc293c_26bc630e5e4f47dea091f29be7553b7a.pdf' },
  // המחיר מכתבה ב-ice מ-24.12.2026, ורק למנת פלאפל
  hakosem: { kinds: ['meal'], level: 'זול', min: 27, max: 27, unit: 'מנת פלאפל', asOf: '24.12.2026',
    dishes: ['פלאפל', 'שווארמה'], noMenu: true },
  'abu-hassan': { kinds: ['meal'], dishes: ['חומוס', 'מסבחה', 'פול', 'משולש'], noMenu: true },
  'old-man-sea': { kinds: ['meal'], level: 'יקר', min: 109, max: 159, asOf: '29.12.2026',
    dishes: ['דניס', 'שרימפס', 'שיפודי פרגית', 'צלעות כבש'],
    menu: 'https://hazakenvehayam.rol.co.il/%D7%AA%D7%A4%D7%A8%D7%99%D7%98-%D7%94%D7%9E%D7%A1%D7%A2%D7%93%D7%94/' },
  goocha: { kinds: ['meal'], level: 'יקר', min: 84, max: 176, asOf: '29.12.2026',
    dishes: ['שרימפס חמאה ושום', "פיש אנד צ'יפס", 'לינגוויני פירות ים', 'קוד שחור במיסו'],
    menu: 'https://www.goocha.co.il/wp-content/uploads/2026/09/%D7%AA%D7%A4%D7%A8%D7%99%D7%98-%D7%A7%D7%98%D7%9F-%D7%A2%D7%93%D7%9B%D7%95%D7%9F-%D7%A7%D7%99%D7%A5-26-%D7%A2%D7%91%D7%A8%D7%99%D7%AA.pdf' },
  // אין תפריט באתר רשמי. המחירים מאתר תפריטים שבדק אותם מול וולט
  'port-said': { kinds: ['meal'], level: 'בינוני', min: 36, max: 64, unit: 'מנה', note: 'לפי מחירי משלוח', asOf: '18.12.2026',
    dishes: ['מסבחה שעועית לימה', 'ליבת חציל', 'מלנזנה', "סנדוויץ' קורנביף"],
    menu: 'https://tafritiya.com/menu/%D7%AA%D7%9C%20%D7%90%D7%91%D7%99%D7%91/%D7%A4%D7%95%D7%A8%D7%98%20%D7%A1%D7%A2%D7%99%D7%93/' },
  'rothschild-48': { kinds: ['meal'], level: 'יקר', min: 78, max: 189, asOf: '29.12.2026',
    dishes: ['המבורגר ביין', 'לברק שלם', 'פפרדלה ראגו טלה', 'פילה בקר'],
    menu: 'https://r48.co.il/he/%D7%90%D7%A8%D7%95%D7%97%D7%AA_%D7%A6%D7%94%D7%A8%D7%99%D7%99%D7%9D_%D7%91%D7%A8%D7%90%D7%A1%D7%A8%D7%99_%D7%A8%D7%95%D7%98%D7%A9%D7%99%D7%9C%D7%93_48/' },
  // חופים: tlvbeaches.com, עודכן בדצמבר 2026
  metzitzim: { kinds: ['beach'], entry: 'חינם', asOf: '29.12.2026' },
  gordon: { kinds: ['beach'], entry: 'חינם', asOf: '29.12.2026' },
  frishman: { kinds: ['beach'], entry: 'חינם', asOf: '29.12.2026' },
  jerusalem: { kinds: ['beach'], entry: 'חינם', asOf: '29.12.2026' },
  // המוזיאונים: האתרים הרשמיים. הבימה: מחיר רגיל לפי ticketsi.co.il, עודכן ב-28.11.2026
  'art-museum': { kinds: ['culture'], entry: 'בתשלום', ticket: 55, asOf: '29.12.2026' },
  habima: { kinds: ['culture'], entry: 'בתשלום', ticket: 220, asOf: '28.11.2026' },
  'eretz-israel': { kinds: ['culture'], entry: 'בתשלום', ticket: 58, note: 'עד גיל 18 חינם', asOf: '29.12.2026' },
  'clock-tower': { kinds: ['culture'] }
};
for (const place of PLACES) place.details = DETAILS[place.id];

const shekels = (min, max) => (min === max ? `בערך ${min} ש"ח` : `בערך ${min} עד ${max} ש"ח`);

// השורות שמופיעות בחלונית וברשימה
function priceLines({ details }) {
  const asOf = [details.note, `נכון ל-${details.asOf}`].filter(Boolean).join(', ');
  if (details.level) {
    return [`רמת מחיר: ${details.level}`,
      `${details.unit || 'מנה עיקרית'}: ${shekels(details.min, details.max)} (${asOf})`];
  }
  if (details.entry === 'חינם') return [`כניסה: חינם (${asOf})`];
  if (details.entry) return [`כניסה: בתשלום, כרטיס רגיל ${shekels(details.ticket, details.ticket)} (${asOf})`];
  return ['מחירים: לא ידוע'];
}

// משפט שלם על המחיר, לתשובות שהקוד בונה בעצמו
function priceSentence({ name, details }) {
  if (details.level) {
    return `${name}: רמת המחיר היא ${details.level}, ו${details.unit || 'מנה עיקרית'} עולה ${shekels(details.min, details.max)}. המחיר יכול להשתנות.`;
  }
  if (details.entry === 'חינם') return `${name}: הכניסה חינם.`;
  if (details.entry) return `${name}: הכניסה בתשלום, וכרטיס רגיל עולה ${shekels(details.ticket, details.ticket)}. המחיר יכול להשתנות.`;
  return `${name}: המחיר לא ידוע לנו.`;
}

// מה ש-Gemini מקבל על המחירים
function priceForGemini({ details }) {
  const unknown = 'לא ידוע';
  if (details.entry) return { entry: details.entry, ticket: details.ticket || undefined, note: details.note, asOf: details.asOf };
  return {
    priceLevel: details.level || unknown,
    price: details.level ? `${details.unit || 'מנה עיקרית'} ${shekels(details.min, details.max)}` : unknown,
    dishes: details.dishes || unknown,
    note: details.note,
    asOf: details.asOf
  };
}

// זול יותר: רמת מחיר נמוכה יותר, או טווח נמוך יותר. כשהמחיר הקודם לא ידוע, רק מקום שידוע שהוא זול
function isCheaper(place, previous) {
  const levels = ['זול', 'בינוני', 'יקר'];
  const now = place.details;
  const before = previous?.details || {};
  if (now.entry && before.entry) {
    return before.entry === 'בתשלום' && (now.entry === 'חינם' || now.ticket < before.ticket);
  }
  if (!now.level) return false;
  if (!before.level) return now.level === 'זול';
  return levels.indexOf(now.level) < levels.indexOf(before.level) ||
    (now.max < before.max && now.min <= before.min);
}

/* ---------- שמירת המפתחות בדפדפן ---------- */

const STORAGE = { map: 'tlv-guide-map-key', chat: 'tlv-guide-chat-key' };

function readKey(kind) {
  try {
    return localStorage.getItem(STORAGE[kind]) || '';
  } catch {
    return '';
  }
}

function saveKeys(keys) {
  try {
    for (const kind of ['map', 'chat']) {
      if (keys[kind]) localStorage.setItem(STORAGE[kind], keys[kind]);
      else localStorage.removeItem(STORAGE[kind]);
    }
    return readKey('map') === keys.map && readKey('chat') === keys.chat;
  } catch {
    return false;
  }
}

const savedKeys = { map: readKey('map'), chat: readKey('chat') };

/* ---------- מסך הפתיחה ---------- */

function setKeyError(kind, message) {
  $('error-' + kind).textContent = message;
  $('key-' + kind).setAttribute('aria-invalid', String(Boolean(message)));
}

function openWelcome(focusKind = 'map', errors = {}) {
  stopVoice();
  if ($('welcome').hidden) {
    for (const kind of ['map', 'chat']) {
      $('key-' + kind).value = savedKeys[kind];
      setKeyError(kind, '');
    }
    $('error-general').textContent = '';
  }
  for (const kind of Object.keys(errors)) setKeyError(kind, errors[kind]);
  $('welcome-back').hidden = !savedKeys.map && !savedKeys.chat;
  $('welcome').hidden = false;
  $('app').inert = true;
  $('key-' + focusKind).focus();
}

function closeWelcome() {
  $('welcome').hidden = true;
  $('app').inert = false;
}

// מוריד רווחים, ירידות שורה וסימנים בלתי נראים שנדבקים בהעתקה
const cleanKey = (text) => text.replace(/[\s\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, '');

$('welcome-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const keys = { map: cleanKey($('key-map').value), chat: cleanKey($('key-chat').value) };
  $('error-general').textContent = '';
  let badKey = '';

  for (const kind of ['map', 'chat']) {
    $('key-' + kind).value = keys[kind];
    const isBad = /[^\x21-\x7E]/.test(keys[kind]);
    setKeyError(kind, isBad ? 'זה לא נראה כמו מפתח. העתיקו אותו שוב והדביקו כאן.' : '');
    if (isBad && !badKey) badKey = kind;
  }
  if (badKey) {
    $('key-' + badKey).focus();
    return;
  }
  if (!keys.map && !keys.chat) {
    $('error-general').textContent = 'צריך להדביק לפחות מפתח אחד כדי להתחיל.';
    $('key-map').focus();
    return;
  }
  if (!saveKeys(keys)) {
    $('error-general').textContent = 'הדפדפן לא מאפשר לשמור את המפתחות. נסו לפתוח את העמוד בחלון רגיל ולא בחלון פרטי.';
    return;
  }
  // את המפה של Google אפשר לטעון רק פעם אחת, לכן מרעננים את העמוד
  location.reload();
});

$('welcome-back').addEventListener('click', closeWelcome);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !$('welcome').hidden && !$('welcome-back').hidden) closeWelcome();
});
document.querySelectorAll('[data-open-welcome]').forEach((button) => {
  button.addEventListener('click', () => openWelcome(button.dataset.openWelcome || 'map'));
});

/* ---------- רשימה, סינון ובחירה ---------- */

let currentFilter = 'all';
let selectedId = null;
const listItems = new Map();

// מקום מהרשימה שלנו, או תוצאה מ-Google
const findItem = (id) => findPlace(id) || searchResults.find((place) => place.id === id);
const isVisible = (place) => place.isResult || currentFilter === 'all' || place.category === currentFilter;

function buildList() {
  for (const place of PLACES) {
    const item = element('li');
    const button = element('button', 'place');
    button.type = 'button';
    button.dataset.category = place.category;

    const names = element('span');
    const english = element('span', 'place-english', place.english);
    english.lang = 'en';
    names.append(element('span', 'place-name', place.name), english);

    button.append(
      element('span', 'place-dot'),
      names,
      element('span', 'place-category', CATEGORIES[place.category]),
      element('span', 'place-details', [place.text, `${kidsText(place)}.`, ...priceLines(place)].join(' '))
    );
    button.addEventListener('click', () => selectPlace(place.id));
    item.append(button, ...menuLinks(place));
    $('places').append(item);
    listItems.set(place.id, item);
  }
}

function menuLinks(place) {
  if (!place.details.menu) return [];
  const links = element('div', 'result-links');
  const link = newTabLink('לתפריט', place.details.menu, `התפריט של ${place.name}`);
  link.className = 'navigate';
  links.append(link);
  return [links];
}

function setFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  });
  if (selectedId && !isVisible(findItem(selectedId))) {
    selectedId = null;
    if (infoWindow) infoWindow.close();
  }
  refresh();
}

function refresh() {
  for (const place of [...PLACES, ...searchResults]) {
    const selected = place.id === selectedId;
    const item = listItems.get(place.id);
    item.hidden = !isVisible(place);
    item.firstChild.classList.toggle('is-selected', selected);
    item.firstChild.setAttribute('aria-pressed', String(selected));

    const marker = markers.get(place.id);
    if (marker) {
      const wantedMap = isVisible(place) ? map : null;
      if (marker.pin.map !== wantedMap) marker.pin.map = wantedMap;
      marker.pin.zIndex = selected ? 1000 : null;
      marker.sign.classList.toggle('is-selected', selected);
    }
  }
}

function selectPlace(id) {
  const place = findItem(id);
  selectedId = id;
  if (isVisible(place)) refresh();
  else setFilter('all');
  scrollListTo(id);
  showOnMap(place);
}

// גוללים רק את הרשימה עצמה, כדי שהתשובה של המדריך תישאר על המסך
function scrollListTo(id) {
  const list = $('lists');
  const item = listItems.get(id);
  if (item.offsetTop < list.scrollTop) {
    list.scrollTop = item.offsetTop;
  } else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight) {
    list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight;
  }
}

$('filters').addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (button) setFilter(button.dataset.filter);
});

/* ---------- המפה ---------- */

let map = null;
let infoWindow = null;
let mapRejected = false;
let MapMarker = null;
const markers = new Map();

function showMapMessage(text, button) {
  document.body.classList.add('no-map');
  $('map-message-text').textContent = text;
  $('map-key-button').hidden = button !== 'key';
  $('map-retry-button').hidden = button !== 'retry';
  $('map-message').hidden = false;
}

function showMapLoadError() {
  if (mapRejected) return;
  showMapMessage(navigator.onLine
    ? 'המפה לא נטענה. בדקו את החיבור לאינטרנט ונסו שוב.'
    : 'אין חיבור לאינטרנט, ולכן המפה לא נטענה.', 'retry');
}

// Google קורא לפונקציה הזו כשהוא דוחה את המפתח של המפה
window.gm_authFailure = () => {
  mapRejected = true;
  $('map-key-button').textContent = 'החלפת המפתח למפה';
  showMapMessage('Google לא קיבל את המפתח של המפה.', 'key');
  openWelcome('map', { map: 'המפתח של המפה נדחה. בדקו שהעתקתם את כולו, או הביאו מפתח חדש. אם הוא עבד קודם, אולי נגמרה המכסה להיום.' });
};

window.startMap = async () => {
  try {
    const [{ Map: GoogleMap, InfoWindow }, { AdvancedMarkerElement }] = await Promise.all([
      google.maps.importLibrary('maps'),
      google.maps.importLibrary('marker')
    ]);
    if (mapRejected) return;

    map = new GoogleMap($('map'), {
      center: { lat: 32.079, lng: 34.776 },
      zoom: $('map').clientHeight > 650 ? 14 : 13,
      mapId: 'DEMO_MAP_ID',
      gestureHandling: 'greedy',
      mapTypeControl: false,
      streetViewControl: false
    });
    infoWindow = new InfoWindow({ maxWidth: 310 });
    MapMarker = AdvancedMarkerElement;

    [...PLACES, ...searchResults].forEach(addPin);
    $('map-message').hidden = true;
    $('area-box').hidden = false;
    refresh();
    if (selectedId) showOnMap(findItem(selectedId));
  } catch (error) {
    console.error(error);
    showMapLoadError();
  }
};

function addPin(place) {
  if (!MapMarker) return;
  const sign = element('div', 'sign', place.sign);
  sign.dataset.category = place.category;
  sign.dir = 'rtl';
  const pin = new MapMarker({
    position: { lat: place.lat, lng: place.lng },
    title: place.name,
    content: sign,
    gmpClickable: true
  });
  pin.addEventListener('gmp-click', () => selectPlace(place.id));
  markers.set(place.id, { pin, sign });
}

function showOnMap(place) {
  const marker = markers.get(place.id);
  if (!map || !marker || mapRejected) return;

  const title = element('div', 'info-title', place.name);
  const body = element('div', 'info-body');
  title.dir = body.dir = 'rtl';
  if (place.isResult) body.append(element('div', '', place.address), resultLinks(place));
  else {
    const price = element('div', 'info-price');
    for (const line of priceLines(place)) price.append(element('div', '', line));
    if (place.details.noMenu) price.append(element('div', '', 'תפריט: לא ידוע'));
    const foot = element('div', 'info-foot');
    foot.append(element('div', 'info-kids', kidsText(place)), ...menuLinks(place));
    body.append(element('div', '', place.text), price, foot);
  }

  if (map.getZoom() < 15) map.setZoom(15);
  map.panTo({ lat: place.lat, lng: place.lng });
  infoWindow.close();
  infoWindow.setHeaderContent(title);
  infoWindow.setContent(body);
  infoWindow.open({ map, anchor: marker.pin, shouldFocus: false });
}

function loadMap() {
  if (!savedKeys.map) {
    showMapMessage('חסר המפתח למפה, ולכן היא לא מוצגת.', 'key');
    return;
  }
  const script = document.createElement('script');
  script.src = 'https://maps.googleapis.com/maps/api/js?' + new URLSearchParams({
    key: savedKeys.map, v: 'weekly', language: 'he', region: 'IL', loading: 'async', callback: 'startMap'
  });
  script.async = true;
  script.onerror = showMapLoadError;
  document.head.append(script);
}

$('map-retry-button').addEventListener('click', () => location.reload());

/* ---------- הצ'אט עם Gemini ---------- */

const MODEL = 'gemini-3.8-flash';
const BACKUP_MODEL = 'gemini-3.5-flash-lite';
const isBusy = (status) => status === 503 || status === 429;

const INSTRUCTIONS = [
  'אתה סוכן AI שמשמש מדריך טיולים ידידותי בתל אביב. אתה לא אדם, ואסור לך לטעון או לרמוז שאתה אדם. ענה על השאלה האחרונה, והתחשב בכל השיחה עד עכשיו.',
  'בדוק קודם את הרשימה הבאה. אם יש בה מקום שמתאים היטב לשאלה, בחר בו, ורק בו:',
  JSON.stringify(PLACES.map((place) => ({
    placeId: place.id, name: place.name, english: place.english,
    category: CATEGORIES[place.category], description: place.text, kids: kidsText(place),
    types: place.details.kinds, location: [place.lat, place.lng], ...priceForGemini(place)
  }))),
  'אם אין ברשימה התאמה טובה, או שביקשו עסק מסוים, סוג אוכל מסוים או רחוב מסוים, צריך לחפש ב-Google. עסק ששמו מופיע ברשימה הוא התאמה טובה.',
  'החזר אך ורק JSON אחד, בלי שום טקסט לפניו או אחריו. כשבחרת מקום מהרשימה:',
  '{"intent": "new", "type": "meal", "placeId": "המזהה מהרשימה", "searchQuery": null, "answer": "תשובה קצרה בעברית, משפט או שניים"}',
  'כשצריך לחפש ב-Google:',
  '{"intent": "new", "type": "meal", "placeId": null, "searchQuery": "מה לחפש, קצר ובעברית, כולל סוג העסק והרחוב אם נאמרו", "answer": ""}',
  'בחיפוש אל תמציא שמות של עסקים. אם זו שאלת המשך, כלול בחיפוש את מה שנאמר קודם. תוצאות החיפוש לא מוצגות לך.',
  'type הוא סוג המקום שמחפשים: cafe, meal, market, beach או culture. אם אף אחד לא מתאים, null.',
  'intent הוא "another" כשמבקשים הצעה אחרת במקום הקודמת, למשל "יותר זול", "משהו אחר", "יותר שקט", "יותר קרוב" או "לא אהבתי". הוא "same" כששואלים על המקום האחרון, למשל "האם יקר שם?". אחרת הוא "new".',
  'ב-another בחר מקום מאותו סוג שעוד לא הצעת, והסבר במשפט למה הוא מתאים יותר. "יותר זול" הוא רק מקום שרמת המחיר או הטווח שלו נמוכים יותר מהמקום הקודם. ב"יותר קרוב" היעזר ב-location, ואמור למה הוא קרוב. אל תטען שמקום שקט אם זה לא כתוב ברשימה. אם אין ברשימה מקום מתאים, החזר searchQuery מאותו סוג עם מה שביקשו.',
  'ב-same החזר את המזהה של המקום האחרון, או null אם הוא הגיע מ-Google, וענה רק עליו.',
  'מחירים ומנות: השתמש רק במה שכתוב ברשימה. ליד מחיר אמור "בערך", והזכר שהמחיר יכול להשתנות. אם כתוב "לא ידוע" או שאין מידע, אמור שהמחיר לא ידוע ואל תנחש. asOf הוא התאריך שבו המחיר נבדק.',
  'רק אם שואלים מי או מה אתה, למשל אם אתה בן אדם, ענה שאתה סוכן AI ולא אדם, והחזר placeId ו-searchQuery עם הערך null.',
  'אין לך מידע חי על מזג אוויר, שעות פתיחה או שינויי מחירים, אז אל תמציא אותם.'
].join('\n');

let conversation = [];

// על השאלה "אתה בן אדם?" עונה הקוד עצמו, כדי שהתשובה תהיה תמיד נכונה
const IDENTITY_ANSWER = 'אני סוכן AI, לא אדם. אני מכיר את תל אביב, ואשמח להמליץ לכם לאן ללכת.';
const IDENTITY_QUESTION = new RegExp(
  '^(?:(?:היי|הי|שלום|תגיד|תגידי|אז|רגע|סליחה)[\\s,]+)*(?:האם\\s+)?' +
  '(?:אתה|את|זה|אני מדבר עם|אני מדברת עם)\\s+(?:(?:באמת|בכלל|בעצם)\\s+)?' +
  '(?:בן[\\s-]?אדם|בת[\\s-]?אדם|אדם|אנושי|אנושית|אמיתי|אמיתית|רובוט|בוט|מחשב|מכונה|סוכן ai|ai|בינה מלאכותית)' +
  '(?:\\s+(?:אמיתי|אמיתית|או\\s.*))?[\\s?!.]*$', 'i');

// שגיאה שההודעה שלה מיועדת להצגה על המסך
class GuideError extends Error {
  constructor(message, keyRejected = false) {
    super(message);
    this.keyRejected = keyRejected;
  }
}

function callGemini(model, contents) {
  return postToGemini(model, { systemInstruction: { parts: [{ text: `${INSTRUCTIONS}\n${conversationState()}` }] }, contents });
}

async function postToGemini(model, payload, controller = new AbortController()) {
  const timer = setTimeout(() => controller.abort(), 60000);
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': savedKeys.chat },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    return { status: response.status, ok: response.ok, body: await response.text() };
  } catch {
    throw new GuideError(controller.signal.aborted
      ? 'המדריך לא ענה בזמן. נסו לשאול שוב.'
      : 'אין חיבור לאינטרנט. בדקו את החיבור ונסו שוב.');
  } finally {
    clearTimeout(timer);
  }
}

// מוצא את ה-JSON גם אם יש טקסט סביבו, ומוודא שהמקום באמת ברשימה
function extractReply(text) {
  for (let start = text.indexOf('{'); start !== -1; start = text.indexOf('{', start + 1)) {
    for (let end = text.lastIndexOf('}'); end > start; end = text.lastIndexOf('}', end - 1)) {
      try {
        const data = JSON.parse(text.slice(start, end + 1));
        const answer = typeof data.answer === 'string' ? data.answer.trim() : '';
        const searchQuery = typeof data.searchQuery === 'string' ? data.searchQuery.trim().slice(0, 150) : '';
        const { intent, type } = data;
        if (findPlace(data.placeId) && answer) return { placeId: data.placeId, answer, intent, type };
        if (searchQuery && searchQuery !== 'null') return { placeId: null, searchQuery, answer: '', intent, type };
        if (data.placeId === null && answer) return { placeId: null, answer, intent, type };
      } catch { /* ממשיכים לחפש */ }
    }
  }
  return null;
}

async function askGuide(question) {
  const contents = [...conversation, { role: 'user', parts: [{ text: question }] }];
  if (IDENTITY_QUESTION.test(question)) {
    const reply = { placeId: null, answer: IDENTITY_ANSWER };
    remember(contents, reply);
    return reply;
  }
  let result = await callGemini(MODEL, contents);
  if (isBusy(result.status)) result = await callGemini(BACKUP_MODEL, contents);

  if (!result.ok) {
    if (result.status === 401 || result.status === 403 ||
        (result.status === 400 && result.body.includes('API_KEY_INVALID'))) {
      throw new GuideError("המפתח של הצ'אט נדחה.", true);
    }
    if (isBusy(result.status)) {
      throw new GuideError('המדריך עמוס כרגע, או שנגמרה המכסה. חכו קצת ונסו שוב.');
    }
    throw new GuideError('משהו השתבש אצל המדריך. נסו שוב בעוד רגע.');
  }

  let text = '';
  try {
    const parts = JSON.parse(result.body).candidates?.[0]?.content?.parts || [];
    text = parts.filter((part) => !part.thought).map((part) => part.text || '').join('');
  } catch { /* תשובה לא קריאה, מטופל למטה */ }

  const rawReply = extractReply(text);
  if (!rawReply) throw new GuideError('המדריך לא הצליח לבחור מקום מהרשימה. נסו לשאול במילים אחרות.');

  const reply = resolveReply(question, rawReply, contents);
  remember(contents, reply);
  return reply;
}

function remember(contents, { placeId, searchQuery, answer }) {
  const text = JSON.stringify({ placeId, searchQuery, answer });
  conversation = [...contents, { role: 'model', parts: [{ text }] }].slice(-20);
}

function showAnswer(text, isError = false) {
  $('answer').textContent = text;
  $('answer').classList.toggle('is-error', isError);
  $('answer').parentElement.scrollTop = 0;
}

$('ask-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if ($('ask-button').disabled) return;
  const question = $('question').value.trim();
  if (!question) {
    showAnswer('כתבו קודם שאלה, ואז לחצו על "שאלו".', true);
    $('question').focus();
    return;
  }
  sendQuestion(question, false);
});

// על שאלה שנשאלה בקול עונים גם בקול
async function sendQuestion(question, byVoice) {
  stopVoice();
  $('ask-button').disabled = true;
  $('asked').textContent = byVoice ? `שאלתם: ${question}` : '';
  $('answer-maps-link').hidden = true;
  if (byVoice) {
    showAnswer('');
    setVoiceState('thinking');
  } else {
    updateMicAvailability();
    showAnswer('המדריך חושב…');
  }
  let spoken = null;
  try {
    const reply = await askGuide(question);
    if ($('question').value.trim() === question) $('question').value = '';
    let answer = { text: reply.answer, forGemini: reply.answer };
    if (reply.searchQuery) {
      if (byVoice) setVoiceState('searching');
      else showAnswer('מחפש ב-Google…');
      answer = await answerFromGoogle(reply.searchQuery, reply.wish);
    } else if (reply.placeId) {
      clearResults();
      noteSuggestion(findPlace(reply.placeId));
      selectPlace(reply.placeId);
    }
    showAnswer(answer.text);
    if (byVoice) spoken = answer;
  } catch (error) {
    if (!(error instanceof GuideError)) console.error(error);
    showAnswer(error instanceof GuideError ? error.message : 'משהו השתבש. נסו שוב.', true);
    if (error.keyRejected) {
      openWelcome('chat', { chat: "המפתח של הצ'אט נדחה. בדקו שהעתקתם את כולו, או הביאו מפתח חדש." });
    }
  } finally {
    $('ask-button').disabled = false;
    setVoiceState('idle');
  }
  if (spoken) speakAnswer(spoken);
}

/* ---------- הצעת מקום אחר ---------- */

// מה כבר הוצע בשיחה. מתאפס כשמרעננים את העמוד
const suggestedIds = new Set();
const suggestedPlaces = [];
let lastSuggested = null;   // מקום מהרשימה, או תוצאה מ-Google
let lastQuery = '';         // החיפוש שהביא את התוצאה האחרונה מ-Google
let topicKind = null;       // איזה סוג מקום מחפשים עכשיו

const KIND_SEARCH = {
  cafe: { any: 'בית קפה', cheaper: 'בית קפה זול', quieter: 'בית קפה שקט' },
  meal: { any: 'מסעדה', cheaper: 'מסעדה זולה', quieter: 'מסעדה שקטה' },
  market: { any: 'שוק אוכל', cheaper: 'שוק אוכל זול', quieter: 'שוק אוכל' },
  beach: { any: 'חוף ים', cheaper: 'חוף ים', quieter: 'חוף שקט' },
  culture: { any: 'מוזיאון', cheaper: 'מוזיאון כניסה חינם', quieter: 'מוזיאון' }
};

const WISHES = [
  ['cheaper', /יותר זול|זולה? יותר|פחות יקר|יקרה? מדי|יקר לי/],
  ['quieter', /יותר שקט|שקטה? יותר|פחות רועש|רועשת? מדי/],
  ['closer', /יותר קרוב|קרובה? יותר|פחות רחוק|רחוקה? מדי/],
  ['other', /(?:משהו|מקום|מסעדה|בית קפה|חוף|מוזיאון|אופציה|הצעה) אחרת?(?=[\s?!.,]|$)|לא אהבתי|עוד (?:הצעה|מקום|אופציה)/]
];
const ABOUT_SAME = /(?:^|\s)(?:שם|שמה)(?=[\s?!.,]|$)/;
const ASKS_COST = /יקר|זול|מחיר|עולה|עולים|כמה/;
const ABOUT_PRICE = /יקר|זול|מחיר|עולה|עולים|כמה|תפריט/;

function noteSuggestion(place, query = '') {
  suggestedIds.add(place.id);
  suggestedPlaces.push(place);
  lastSuggested = place;
  lastQuery = query;
}

function distance(a, b) {
  const metres = 111320;
  return Math.hypot((a.lat - b.lat) * metres, (a.lng - b.lng) * metres * Math.cos(a.lat * Math.PI / 180));
}

const distanceText = (place, before) =>
  `הוא במרחק של בערך ${Math.max(50, Math.round(distance(place, before) / 50) * 50)} מטר מהמקום הקודם.`;

// תוצאה מ-Google יכולה להיות מקום מהרשימה שלנו שכבר הוצע, עם מזהה אחר
function wasSuggested(place) {
  if (suggestedIds.has(place.id)) return true;
  return Boolean(place.isResult) && suggestedPlaces.some((old) => !old.isResult && distance(old, place) < 150 &&
    [old.name, old.sign, old.english].some((name) => place.name.toLowerCase().includes(name.toLowerCase())));
}

// נשלח ל-Gemini עם כל שאלה. שמות של תוצאות מ-Google לא נשלחים
function conversationState() {
  if (!lastSuggested) return 'עוד לא הצעת מקום בשיחה הזו.';
  const ids = suggestedPlaces.filter((place) => !place.isResult).map((place) => place.id);
  return [
    `מקומות מהרשימה שכבר הצעת בשיחה: ${JSON.stringify([...new Set(ids)])}.`,
    lastSuggested.isResult
      ? `המקום האחרון הגיע מחיפוש ב-Google: ${JSON.stringify(lastQuery)}. אין לך פרטים, תפריט או מחירים שלו.`
      : `המקום האחרון שהצעת: ${JSON.stringify(lastSuggested.id)}.`
  ].join('\n');
}

const fitsKind = (place, kind) => !kind || place.details.kinds.includes(kind);

// מחליף מהרשימה, כש-Gemini חזר על מקום או הציע מקום שלא עומד בבקשה
function pickAlternative(wish, kind) {
  if (wish === 'quieter' || !kind) return null; // אין לנו מידע על רעש
  const options = PLACES.filter((place) => !wasSuggested(place) && fitsKind(place, kind) &&
    (wish !== 'cheaper' || isCheaper(place, lastSuggested)));
  const score = (place) => (wish === 'closer' || place.details.kinds[0] === kind ? 0 : 100000) + distance(place, lastSuggested);
  return options.sort((a, b) => score(a) - score(b))[0] || null;
}

function alternativeText(place, wish) {
  const before = lastSuggested;
  let reason = 'הוא מאותו סוג, ועוד לא הצעתי אותו.';
  if (wish === 'closer') {
    reason = distanceText(place, before);
  } else if (wish === 'cheaper' && place.details.level) {
    reason = `הוא זול יותר: ${place.details.unit || 'מנה עיקרית'} ${shekels(place.details.min, place.details.max)}` +
      (before.details?.level ? `, לעומת ${shekels(before.details.min, before.details.max)} במקום הקודם. המחיר יכול להשתנות.`
        : '. המחיר במקום הקודם לא ידוע לנו, והמחירים יכולים להשתנות.');
  } else if (wish === 'cheaper') {
    reason = priceSentence(place).replace(`${place.name}: `, 'זול יותר: ');
  }
  return `אפשר לנסות את ${place.name}. ${place.text} ${reason}`;
}

const addSentence = (text, sentence) => `${text.replace(/([^.!?…])$/, '$1.')} ${sentence}`;

// Gemini משתמש רק במחירים שלנו. סכום שלא מופיע אצלנו או בשאלות מוחלף במשפט שהקוד בונה
function checkPrices(answer, place, contents) {
  const amounts = [...answer.matchAll(/(\d+)\s*(?:(?:-|–|עד)\s*(\d+)\s*)?(?:ש"ח|ש״ח|ש''ח|₪|שקל)|₪\s*(\d+)/g)]
    .flatMap((match) => match.slice(1).filter(Boolean).map(Number));
  if (!amounts.length) return answer;

  const allowed = new Set();
  for (const { details } of [place, lastSuggested]) {
    if (details) [details.min, details.max, details.ticket].forEach((number) => allowed.add(number));
  }
  for (const { role, parts } of contents) {
    if (role === 'user') (parts[0].text.match(/\d+/g) || []).forEach((number) => allowed.add(Number(number)));
  }
  if (amounts.some((number) => !allowed.has(number))) return priceSentence(place);
  if (!answer.includes('בערך')) return addSentence(answer, 'המחירים הם בערך, ויכולים להשתנות.');
  return /להשתנות|משתנ/.test(answer) ? answer : addSentence(answer, 'המחיר יכול להשתנות.');
}

// בודק את התשובה של Gemini מול מה שכבר הוצע, ומחזיר מה להציג
function resolveReply(question, reply, contents) {
  const { placeId, searchQuery, answer, intent, type } = reply;
  const picked = findPlace(placeId);
  const accept = (place, text) => {
    let checked = checkPrices(text, place, contents);
    const isKnown = place.details.level || place.details.entry;
    if (!isKnown && ASKS_COST.test(question) && !checked.includes('לא ידוע')) checked = addSentence(checked, 'המחיר שם לא ידוע לנו.');
    return { placeId: place.id, answer: checked };
  };
  const kind = KIND_SEARCH[type] ? type : null;
  const wish = WISHES.find(([, words]) => words.test(question))?.[0];
  const sameWords = ABOUT_SAME.test(question);
  const isAlternative = lastSuggested && (intent === 'another' || (wish && !sameWords));

  if (isAlternative) {
    const wanted = wish || 'other';
    if (intent === 'new' && kind) topicKind = kind;
    if (picked && !wasSuggested(picked) && fitsKind(picked, topicKind) &&
        (wanted !== 'cheaper' || isCheaper(picked, lastSuggested))) return accept(picked, answer);
    if (searchQuery) return { placeId: null, searchQuery, answer: '', wish: wanted };

    const other = pickAlternative(wanted, topicKind);
    if (other) return { placeId: other.id, answer: alternativeText(other, wanted) };
    if (wanted === 'cheaper' && lastSuggested.details?.entry === 'חינם') {
      return { placeId: lastSuggested.id, answer: `הכניסה ל${lastSuggested.name} כבר חינם, אז אין לי מקום זול יותר מאותו סוג.` };
    }
    const words = KIND_SEARCH[topicKind || 'meal'];
    return { placeId: null, searchQuery: lastSuggested.isResult ? lastQuery : words[wanted] || words.any, answer: '', wish: wanted };
  }

  const isSame = lastSuggested && (intent === 'same' || (sameWords && ABOUT_PRICE.test(question)));
  if (isSame && lastSuggested.isResult) {
    const text = ABOUT_PRICE.test(question) || !answer
      ? 'אין לנו תפריט או מחירים של המקום הזה, כי הוא הגיע מחיפוש ב-Google. אם יש לו אתר, הקישור מופיע בחלונית.'
      : answer;
    return { placeId: null, answer: text };
  }
  if (isSame) {
    const isRight = answer && (!picked || picked === lastSuggested);
    return accept(lastSuggested, isRight ? answer : priceSentence(lastSuggested));
  }

  if (picked) {
    topicKind = fitsKind(picked, kind) && kind ? kind : picked.details.kinds[0];
    return accept(picked, answer);
  }
  if (searchQuery) topicKind = kind;
  return { placeId: null, ...(searchQuery && { searchQuery }), answer };
}

/* ---------- חיפוש חי ב-Google Maps ---------- */

const PLACES_URL = 'https://places.googleapis.com/v1/places:searchText';
const PLACES_FIELDS = ['id', 'displayName', 'formattedAddress', 'location', 'businessStatus', 'googleMapsUri', 'websiteUri']
  .map((field) => 'places.' + field).join(',');
const TEL_AVIV = { south: 32.029, west: 34.735, north: 32.147, east: 34.855 };
const AREA_QUERY = 'מסעדות ובתי קפה';
const DAILY_SEARCHES = 100;
const COUNT_STORAGE = 'tlv-guide-search-count';

// את המשפט הזה Gemini מקריא במקום השמות, כי תוצאות של Google לא נשלחות אליו
const FOUND_SPOKEN = 'הנה מה שמצאתי. השמות והכתובות מופיעים על המסך.';
const FOUND_STORAGE = 'tlv-guide-found-voice';

// למה הצענו מקום אחר מ-Google, בלי להבטיח מה שאנחנו לא יודעים
const GOOGLE_REASONS = {
  cheaper: 'חיפשתי מקום זול יותר, אבל אין לנו את המחירים שלו, אז כדאי לבדוק באתר שלו.',
  quieter: 'חיפשתי מקום שקט יותר, אבל אין לנו מידע על הרעש שם.',
  other: 'הוא מאותו סוג, ועוד לא הצעתי אותו.'
};

let searchResults = [];
const searchMemory = new Map(); // רק עד שמרעננים את העמוד

/* מונה החיפושים: נשמרים רק התאריך והמספר */

// המכסה של Google מתאפסת לפי השעון של קליפורניה
const quotaDay = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
let searchCount = { day: quotaDay(), used: 0 };

function readSearchCount() {
  const today = quotaDay();
  if (searchCount.day !== today) searchCount = { day: today, used: 0 };
  try {
    const [day, used] = (localStorage.getItem(COUNT_STORAGE) || '').split(':');
    if (day === today && Number(used) > searchCount.used) searchCount.used = Number(used);
  } catch { /* אין גישה לשמירה, סופרים בזיכרון */ }
  return searchCount.used;
}

function showSearchCount() {
  $('search-count').textContent =
    `חיפושים היום: ${Math.min(readSearchCount(), DAILY_SEARCHES)} מתוך ${DAILY_SEARCHES} (הערכה)`;
}

function countSearch() {
  searchCount.used = readSearchCount() + 1;
  try {
    localStorage.setItem(COUNT_STORAGE, `${searchCount.day}:${searchCount.used}`);
  } catch { /* אין גישה לשמירה */ }
  showSearchCount();
}

/* החיפוש עצמו: בקשה אחת, בלי ניסיון חוזר */

class SearchError extends Error {}

async function searchGoogle(query, area) {
  if (!savedKeys.map) throw new SearchError('כדי לחפש עסקים ב-Google חסר המפתח למפה.');
  const memoryKey = JSON.stringify([query.replace(/\s+/g, ' ').toLowerCase(), area]);
  if (searchMemory.has(memoryKey)) return searchMemory.get(memoryKey);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  let places;
  try {
    const response = await fetch(PLACES_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': savedKeys.map,
        'X-Goog-FieldMask': PLACES_FIELDS
      },
      body: JSON.stringify({
        textQuery: query,
        languageCode: 'he',
        regionCode: 'IL',
        pageSize: 20,
        locationRestriction: {
          rectangle: {
            low: { latitude: area.south, longitude: area.west },
            high: { latitude: area.north, longitude: area.east }
          }
        }
      }),
      signal: controller.signal
    });
    countSearch();
    if (response.status === 429) throw new SearchError('נגמרו החיפושים ב-Google להיום.');
    if (!response.ok) throw new SearchError('החיפוש ב-Google לא הצליח כרגע.');
    places = (await response.json()).places || [];
  } catch (error) {
    if (error instanceof SearchError) throw error;
    if (controller.signal.aborted) throw new SearchError('החיפוש ב-Google נמשך יותר מדי זמן.');
    throw new SearchError('לא הצלחנו להתחבר לחיפוש של Google. בדקו את החיבור לאינטרנט.');
  } finally {
    clearTimeout(timer);
  }

  const results = places
    .filter((place) => place.id && place.location && place.displayName?.text &&
      (!place.businessStatus || place.businessStatus === 'OPERATIONAL'))
    .map((place, index) => ({
      id: 'google:' + place.id,
      googleId: place.id,
      isResult: true,
      name: place.displayName.text,
      address: (place.formattedAddress || '').replace(/,?\s*(ישראל|Israel)\s*$/, ''),
      sign: String(index + 1),
      category: 'result',
      lat: place.location.latitude,
      lng: place.location.longitude,
      website: /^https?:\/\//i.test(place.websiteUri || '') ? place.websiteUri : '',
      mapsUrl: /^https:\/\//i.test(place.googleMapsUri || '') ? place.googleMapsUri : ''
    }));
  searchMemory.set(memoryKey, results);
  return results;
}

/* הצגת התוצאות */

function newTabLink(text, url, label) {
  const link = element('a', '', text);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  link.setAttribute('aria-label', `${label}, נפתח בלשונית חדשה`);
  return link;
}

function resultLinks(place) {
  const links = element('div', 'result-links');
  const directions = 'https://www.google.com/maps/dir/?' + new URLSearchParams({
    api: '1', destination: `${place.name}, ${place.address}`, destination_place_id: place.googleId
  });
  const navigate = newTabLink('ניווט', directions, `ניווט אל ${place.name}`);
  navigate.className = 'navigate';
  links.append(navigate);
  if (place.website) links.append(newTabLink('לאתר', place.website, `האתר של ${place.name}`));
  if (place.mapsUrl) links.append(newTabLink('ב-Google Maps', place.mapsUrl, `${place.name} ב-Google Maps`));
  return links;
}

function showResults(results) {
  clearResults();
  searchResults = results;
  for (const place of results) {
    const item = element('li');
    const button = element('button', 'place');
    button.type = 'button';
    button.dataset.category = place.category;
    const names = element('span');
    names.append(element('span', 'place-name', place.name), element('span', 'place-english', place.address));
    button.append(element('span', 'place-number', place.sign), names);
    button.addEventListener('click', () => selectPlace(place.id));
    item.append(button, resultLinks(place));
    $('results-list').append(item);
    listItems.set(place.id, item);
    addPin(place);
  }
  $('results').hidden = false;
  $('lists').scrollTop = 0;
  refresh();
}

function clearResults() {
  if (selectedId && !findPlace(selectedId)) {
    selectedId = null;
    if (infoWindow) infoWindow.close();
  }
  for (const place of searchResults) {
    const marker = markers.get(place.id);
    if (marker) marker.pin.map = null;
    markers.delete(place.id);
    listItems.delete(place.id);
  }
  searchResults = [];
  $('results-list').replaceChildren();
  $('results').hidden = true;
}

$('clear-results').addEventListener('click', () => {
  clearResults();
  $('filters').firstElementChild.focus({ preventScroll: true });
});

// כשאין תוצאות: כפתור שפותח את אותו חיפוש ב-Google Maps בלשונית חדשה
function showMapsLink(link, query) {
  const fullQuery = query.includes('תל אביב') ? query : `${query} תל אביב`;
  link.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(fullQuery);
  link.hidden = false;
}

/* חיפוש מתוך שאלה למדריך */

// text מוצג ומוקרא בקול של הדפדפן. forGemini הוא מה שמותר לשלוח לקול של Gemini
// wish: מה ביקשו כשרצו מקום אחר. אז מדלגים על מקומות שכבר הוצעו
async function answerFromGoogle(query, wish) {
  let problem;
  try {
    const results = await searchGoogle(query, TEL_AVIV);
    const before = lastSuggested;
    const fresh = wish ? results.filter((place) => !wasSuggested(place)) : results;
    if (wish === 'closer' && before) fresh.sort((a, b) => distance(a, before) - distance(b, before));
    const chosen = fresh[0];
    if (chosen) {
      showResults(results);
      selectPlace(chosen.id);
      noteSuggestion(chosen, query);
      const first = [chosen.name, chosen.address].filter(Boolean).join(', ');
      if (wish) return { text: `מצאתי ב-Google מקום אחר: ${first}. ${wish === 'closer' && before ? distanceText(chosen, before) : GOOGLE_REASONS[wish]}`, forGemini: FOUND_SPOKEN };
      return {
        text: results.length === 1 ? `מצאתי מקום אחד: ${first}.` : `מצאתי כמה מקומות, הראשון הוא ${first}.`,
        forGemini: FOUND_SPOKEN
      };
    }
    problem = wish
      ? 'לא מצאתי ברשימה שלנו או ב-Google מקום מתאים שעוד לא הצעתי.'
      : 'לא מצאתי ב-Google עסק פתוח שמתאים לזה.';
  } catch (error) {
    if (!(error instanceof SearchError)) console.error(error);
    problem = error instanceof SearchError ? error.message : 'החיפוש ב-Google לא הצליח כרגע.';
  }
  clearResults();
  showMapsLink($('answer-maps-link'), query);
  const text = `${problem} אפשר לבחור מקום מהרשימה שלנו, או להמשיך ב-Google Maps.`;
  return { text, forGemini: text };
}

/* חיפוש בחלק של המפה שרואים עכשיו */

function showAreaNote(text, withLink = false) {
  $('area-note').hidden = !text;
  $('area-note-text').textContent = text;
  $('area-maps-link').hidden = true;
  if (withLink) showMapsLink($('area-maps-link'), AREA_QUERY);
}

$('area-button').addEventListener('click', async () => {
  const view = map?.getBounds()?.toJSON();
  if (!view) return;
  const round = (number) => Number(number.toFixed(5));
  const area = {
    south: round(Math.max(view.south, TEL_AVIV.south)),
    west: round(Math.max(view.west, TEL_AVIV.west)),
    north: round(Math.min(view.north, TEL_AVIV.north)),
    east: round(Math.min(view.east, TEL_AVIV.east))
  };
  if (area.south >= area.north || area.west >= area.east) {
    showAreaNote('החלק הזה של המפה מחוץ לתל אביב. הזיזו את המפה ונסו שוב.');
    return;
  }

  $('area-button').disabled = true;
  $('area-button').textContent = 'מחפש…';
  showAreaNote('');
  try {
    const results = await searchGoogle(AREA_QUERY, area);
    if (results.length) showResults(results);
    else showAreaNote('לא נמצאו כאן מסעדות ובתי קפה פתוחים. הזיזו את המפה ונסו שוב.', true);
  } catch (error) {
    if (!(error instanceof SearchError)) console.error(error);
    showAreaNote(error instanceof SearchError ? error.message : 'החיפוש ב-Google לא הצליח כרגע.', true);
  } finally {
    $('area-button').disabled = false;
    $('area-button').textContent = 'חיפוש באזור הזה';
  }
});

/* ---------- שיחה בקול ---------- */

const VOICE_MODEL = 'gemini-3.8-flash-tts';
const NO_VOICE = 'אין קול כרגע';

// משפט הפתיחה קבוע, ונאמר פעם אחת בשיחה: מפתיחת העמוד ועד שמרעננים אותו
const GREETING = 'היי, אני סוכן AI שמכיר את תל אביב. ספרו לי מה בא לכם, ואמליץ לאן ללכת.';
const GREETING_STORAGE = 'tlv-guide-greeting-voice';
let greeted = false;

const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

// לכל מצב: מה כתוב על המסך, ומה הכפתור עושה בלחיצה
const VOICE_STATES = {
  idle: { text: '', button: 'לשאול בקול' },
  greetingSoon: { text: 'המדריך מכין את הפתיחה… לחיצה על הכפתור מדלגת', button: 'לדלג על הפתיחה ולדבר' },
  greeting: { text: 'המדריך מציג את עצמו. לחיצה על הכפתור מדלגת', button: 'לדלג על הפתיחה ולדבר' },
  starting: { text: 'מפעיל את המיקרופון…', button: 'ביטול ההקשבה' },
  listening: { text: 'מקשיב לכם, דברו עכשיו', button: 'סיימתי לדבר' },
  thinking: { text: 'המדריך חושב…', button: 'המדריך חושב' },
  searching: { text: 'המדריך מחפש ב-Google…', button: 'המדריך מחפש' },
  preparing: { text: 'המדריך מכין את הקול…', button: 'ביטול הקול' },
  speaking: { text: 'המדריך מדבר. לחיצה על הכפתור תעצור אותו', button: 'להפסיק לדבר' }
};

let voiceState = 'idle';
let voiceTurn = 0;            // משתנה בכל עצירה, כדי שפעולה ישנה לא תמשיך ברקע
let stopCurrentVoice = null;  // עוצר את ההקשבה או את הדיבור שפועלים עכשיו
let audioContext = null;

function setVoiceState(state, note = '') {
  voiceState = state;
  const { text, button } = VOICE_STATES[state];
  $('voice-status').hidden = !text && !note;
  $('voice-status').dataset.state = note ? 'note' : state;
  $('voice-status-text').textContent = note || text;
  $('mic-button').dataset.state = state;
  $('mic-button').setAttribute('aria-label', button);
  $('mic-button').title = button;
  updateMicAvailability();
}

function updateMicAvailability() {
  const waiting = $('ask-button').disabled;
  $('mic-button').setAttribute('aria-disabled', String(waiting));
}

function stopVoice(note = '') {
  voiceTurn += 1;
  const stop = stopCurrentVoice;
  stopCurrentVoice = null;
  if (stop) stop();
  setVoiceState('idle', note);
}

$('mic-button').addEventListener('click', () => {
  if ($('ask-button').disabled) return;
  unlockSound();
  if (voiceState === 'listening') finishListening();
  else if (voiceState === 'greetingSoon' || voiceState === 'greeting') startListening();
  else if (voiceState === 'idle' && (greeted || !Recognition)) startListening();
  else if (voiceState === 'idle') greet();
  else stopVoice();
});

// הקלדה באמצע הפתיחה או ההקשבה: מפסיקים ולא דורסים את מה שנכתב
$('question').addEventListener('input', () => {
  if (['greetingSoon', 'greeting', 'starting', 'listening'].includes(voiceState)) stopVoice();
});
window.addEventListener('pagehide', () => stopVoice());

/* הקשבה */

let finishListening = () => {};

function microphoneError(code) {
  if (code === 'not-allowed' || code === 'service-not-allowed') {
    return window.isSecureContext
      ? 'המיקרופון חסום. אפשרו אותו בהגדרות האתר שליד הכתובת למעלה, או כתבו את השאלה.'
      : 'המיקרופון עובד רק בכתובת שמתחילה ב-https. בינתיים אפשר לכתוב את השאלה.';
  }
  if (code === 'audio-capture') return 'לא נמצא מיקרופון. חברו מיקרופון, או כתבו את השאלה.';
  if (code === 'network') return 'אין חיבור לשירות ההקשבה. בדקו את האינטרנט, או כתבו את השאלה.';
  if (code === 'no-speech') return 'לא שמעתי כלום. לחצו על המיקרופון ונסו שוב.';
  if (code === 'language-not-supported') return 'הדפדפן הזה לא מבין דיבור בעברית. אפשר לכתוב את השאלה.';
  return 'ההקשבה לא הצליחה. נסו שוב, או כתבו את השאלה.';
}

// afterGreeting: המיקרופון נפתח לבד אחרי הפתיחה, ולא ישר מתוך לחיצה
function startListening(afterGreeting = false) {
  if (!Recognition) {
    setVoiceState('idle', 'הדפדפן הזה לא תומך בשאלות בקול. אפשר לכתוב את השאלה, או לפתוח את העמוד בכרום.');
    return;
  }
  stopVoice();

  const turn = voiceTurn;
  const recognition = new Recognition();
  let heard = '';
  let done = false;
  let timer = 0;

  recognition.lang = 'he-IL';
  recognition.interimResults = true;
  recognition.continuous = false;

  const finish = (note = '') => {
    if (done || turn !== voiceTurn) return;
    done = true;
    clearTimeout(timer);
    stopCurrentVoice = null;
    try { recognition.abort(); } catch { /* כבר נעצר */ }
    const question = heard.trim();
    if (note || !question) stopVoice(note || microphoneError('no-speech'));
    else sendQuestion(question, true);
  };
  finishListening = () => {
    try { recognition.stop(); } catch { /* כבר נעצר */ }
    clearTimeout(timer);
    timer = setTimeout(finish, 2000); // אם הדפדפן לא מודיע שסיים
  };

  recognition.onstart = () => {
    if (done || turn !== voiceTurn) return;
    setVoiceState('listening');
    timer = setTimeout(finishListening, 30000);
  };
  recognition.onresult = (event) => {
    if (done || turn !== voiceTurn) return;
    heard = Array.from(event.results, (result) => result[0].transcript).join(' ').slice(0, 500);
    $('question').value = heard;
    $('question').scrollLeft = -$('question').scrollWidth; // רואים את סוף המשפט
  };
  recognition.onerror = async (event) => {
    if (done || turn !== voiceTurn) return;
    recognition.onend = null; // השגיאה כבר מסיימת את ההקשבה
    // יש דפדפנים שפותחים מיקרופון רק מתוך לחיצה. זה לא מיקרופון חסום
    if (afterGreeting && event.error === 'not-allowed' && window.isSecureContext && !(await isMicrophoneBlocked())) {
      finish('לחצו שוב על המיקרופון כדי לדבר.');
      return;
    }
    finish(event.error === 'no-speech' && heard ? '' : microphoneError(event.error));
  };
  recognition.onend = () => finish();

  stopCurrentVoice = () => {
    done = true;
    clearTimeout(timer);
    try { recognition.abort(); } catch { /* כבר נעצר */ }
  };
  setVoiceState('starting');
  try {
    recognition.start();
  } catch {
    finish(microphoneError('failed'));
  }
}

async function isMicrophoneBlocked() {
  try {
    return (await navigator.permissions.query({ name: 'microphone' })).state === 'denied';
  } catch {
    return false;
  }
}

/* משפט הפתיחה */

async function greet() {
  stopVoice();
  const turn = voiceTurn;
  const isCurrent = () => turn === voiceTurn;
  setVoiceState('greetingSoon');
  if (await isMicrophoneBlocked()) {
    if (isCurrent()) startListening(); // תופיע הודעה שהמיקרופון חסום
    return;
  }
  if (!isCurrent()) return;

  greeted = true;
  $('asked').textContent = '';
  showAnswer(GREETING);
  try {
    const voice = await findHebrewVoice();
    if (!isCurrent()) return;
    if (voice) {
      await speakWithBrowser(GREETING, voice, isCurrent, 'greeting');
    } else {
      const tooLong = new Promise((resolve, reject) => {
        setTimeout(() => reject(new Error('הכנת הפתיחה נמשכה יותר מדי זמן')), 15000);
      });
      await playAudio(await Promise.race([getFixedAudio(GREETING, GREETING_STORAGE), tooLong]), isCurrent, 'greeting');
    }
  } catch (error) {
    console.warn(error); // הפתיחה כתובה על המסך, והשיחה ממשיכה
    if (error.name === 'EncodingError') forgetFixedAudio(GREETING_STORAGE);
  }
  if (isCurrent()) startListening(true);
}

// משפט קבוע: יוצרים את הקול פעם אחת ושומרים בדפדפן. גם אם מדלגים, ההכנה מסתיימת ונשמרת
async function getFixedAudio(text, storageKey) {
  const prefix = text + '\n';
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved && saved.startsWith(prefix)) return saved.slice(prefix.length);
  } catch { /* אין גישה לשמירה */ }
  const data = await requestVoice(text);
  try {
    localStorage.setItem(storageKey, prefix + data);
  } catch { /* אין מקום לשמור, המשפט בכל זאת יושמע */ }
  return data;
}

function forgetFixedAudio(storageKey) {
  try { localStorage.removeItem(storageKey); } catch { /* אין גישה לשמירה */ }
}

/* דיבור */

// טלפונים מרשים להשמיע קול רק אם הוא הופעל מתוך לחיצה
function unlockSound() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!audioContext) audioContext = new AudioContextClass();
    audioContext.resume().catch(() => {});
  } catch { /* אין תמיכה, נגלה את זה כשננסה לנגן */ }
  if (window.speechSynthesis) {
    const silent = new SpeechSynthesisUtterance('');
    silent.volume = 0;
    speechSynthesis.speak(silent);
  }
}

// רשימת הקולות מגיעה לפעמים באיחור, לכן מחכים לה קצת
function loadVoices() {
  if (!window.speechSynthesis) return Promise.resolve([]);
  const voices = speechSynthesis.getVoices();
  if (voices.length) return Promise.resolve(voices);
  return new Promise((resolve) => {
    const finish = () => {
      clearTimeout(timer);
      speechSynthesis.removeEventListener?.('voiceschanged', finish);
      resolve(speechSynthesis.getVoices());
    };
    const timer = setTimeout(finish, 2000);
    speechSynthesis.addEventListener?.('voiceschanged', finish);
  });
}
const voicesReady = loadVoices(); // מחכים פעם אחת, מרגע שהעמוד נפתח

async function findHebrewVoice() {
  await voicesReady;
  const voices = window.speechSynthesis ? speechSynthesis.getVoices() : [];
  return voices.find(({ lang }) => /^(he|iw)([-_]|$)/i.test(lang));
}

async function speakAnswer({ text, forGemini }) {
  stopVoice();
  const turn = voiceTurn;
  const isCurrent = () => turn === voiceTurn;
  setVoiceState('preparing');
  try {
    const voice = await findHebrewVoice();
    if (!isCurrent()) return;
    const clean = (words) => words.replace(/[*_#<>]/g, ' ');
    if (voice) {
      await speakWithBrowser(clean(text), voice, isCurrent);
    } else if (forGemini === FOUND_SPOKEN) {
      await playAudio(await getFixedAudio(FOUND_SPOKEN, FOUND_STORAGE), isCurrent);
    } else {
      const controller = new AbortController();
      stopCurrentVoice = () => controller.abort();
      const audio = await requestVoice(clean(forGemini), controller);
      if (isCurrent()) await playAudio(audio, isCurrent);
    }
    if (isCurrent()) stopVoice();
  } catch (error) {
    if (!isCurrent()) return;
    console.warn(error);
    if (error.name === 'EncodingError') forgetFixedAudio(FOUND_STORAGE);
    stopVoice(NO_VOICE);
  }
}

function speakWithBrowser(text, voice, isCurrent, state = 'speaking') {
  return new Promise((resolve, reject) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    let timer = setTimeout(() => reject(new Error('הקול לא התחיל')), 8000);
    utterance.onstart = () => {
      clearTimeout(timer);
      if (!isCurrent()) return;
      timer = setTimeout(resolve, 10000 + text.length * 200); // אם הדפדפן לא מודיע שסיים
      setVoiceState(state);
    };
    utterance.onend = () => { clearTimeout(timer); resolve(); };
    utterance.onerror = (event) => { clearTimeout(timer); reject(new Error(event.error)); };
    stopCurrentVoice = () => { clearTimeout(timer); speechSynthesis.cancel(); resolve(); };
    speechSynthesis.speak(utterance);
  });
}

// בקשה אחת בלבד לכל תשובה, בלי ניסיון חוזר
async function requestVoice(text, controller) {
  if (!audioContext) throw new Error('הדפדפן לא יודע לנגן קול');
  const result = await postToGemini(VOICE_MODEL, {
    contents: [{ role: 'user', parts: [{ text }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: { voiceConfig: { voice: 'Kore' } }
    }
  }, controller);
  if (!result.ok) throw new Error(`הקול נדחה (${result.status})`);

  const parts = JSON.parse(result.body).candidates[0].content.parts;
  return parts.find((part) => part.inlineData).inlineData.data;
}

async function playAudio(data, isCurrent, state = 'speaking') {
  if (!isCurrent()) return;
  const audio = await audioContext.decodeAudioData(toWav(data));
  if (audioContext.state !== 'running') {
    await Promise.race([audioContext.resume(), new Promise((resolve) => setTimeout(resolve, 1500))]);
  }
  if (!isCurrent()) return;
  if (audioContext.state !== 'running') throw new Error('הדפדפן חסם את הקול');

  await new Promise((resolve) => {
    const source = audioContext.createBufferSource();
    source.buffer = audio;
    source.connect(audioContext.destination);
    source.onended = resolve;
    stopCurrentVoice = () => { source.stop(); resolve(); };
    source.start();
    setVoiceState(state);
  });
}

// מפענח את הקול, ואם הוא הגיע בלי כותרת WAV מוסיף אותה: 24000 הרץ, מונו, 16 ביט
function toWav(base64) {
  const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
  if (String.fromCharCode(...bytes.subarray(0, 4)) === 'RIFF') return bytes.buffer;

  const rate = 24000;
  const wav = new Uint8Array(44 + bytes.length);
  const view = new DataView(wav.buffer);
  const write = (offset, text) => [...text].forEach((char, i) => view.setUint8(offset + i, char.charCodeAt(0)));
  write(0, 'RIFF');
  view.setUint32(4, 36 + bytes.length, true);
  write(8, 'WAVEfmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);        // PCM
  view.setUint16(22, 1, true);        // מונו
  view.setUint32(24, rate, true);
  view.setUint32(28, rate * 2, true); // בתים לשנייה
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);       // ביטים לדגימה
  write(36, 'data');
  view.setUint32(40, bytes.length, true);
  wav.set(bytes, 44);
  return wav.buffer;
}

/* ---------- התחלה ---------- */

buildList();
refresh();
showSearchCount();
$('chat').hidden = !savedKeys.chat;
$('chat-missing').hidden = Boolean(savedKeys.chat);
if (savedKeys.map || savedKeys.chat) loadMap();
else {
  showMapMessage('חסר המפתח למפה, ולכן היא לא מוצגת.', 'key');
  openWelcome('map');
}
