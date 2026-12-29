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

const isVisible = (place) => currentFilter === 'all' || place.category === currentFilter;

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
      element('span', 'place-details', `${place.text} ${kidsText(place)}.`)
    );
    button.addEventListener('click', () => selectPlace(place.id));
    item.append(button);
    $('places').append(item);
    listItems.set(place.id, item);
  }
}

function setFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  });
  if (selectedId && !isVisible(findPlace(selectedId))) {
    selectedId = null;
    if (infoWindow) infoWindow.close();
  }
  refresh();
}

function refresh() {
  for (const place of PLACES) {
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
  const place = findPlace(id);
  selectedId = id;
  if (isVisible(place)) refresh();
  else setFilter('all');
  scrollListTo(id);
  showOnMap(place);
}

// גוללים רק את הרשימה עצמה, כדי שהתשובה של המדריך תישאר על המסך
function scrollListTo(id) {
  const list = $('places');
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
    infoWindow = new InfoWindow({ maxWidth: 280 });

    for (const place of PLACES) {
      const sign = element('div', 'sign', place.sign);
      sign.dataset.category = place.category;
      sign.dir = 'rtl';
      const pin = new AdvancedMarkerElement({
        position: { lat: place.lat, lng: place.lng },
        title: place.name,
        content: sign,
        gmpClickable: true
      });
      pin.addEventListener('gmp-click', () => selectPlace(place.id));
      markers.set(place.id, { pin, sign });
    }
    $('map-message').hidden = true;
    refresh();
    if (selectedId) showOnMap(findPlace(selectedId));
  } catch (error) {
    console.error(error);
    showMapLoadError();
  }
};

function showOnMap(place) {
  const marker = markers.get(place.id);
  if (!map || !marker || mapRejected) return;

  const title = element('div', 'info-title', place.name);
  const body = element('div', 'info-body');
  title.dir = body.dir = 'rtl';
  body.append(element('div', '', place.text), element('div', 'info-kids', kidsText(place)));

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
  'בחר תמיד מקום אחד בלבד מהרשימה הבאה, המתאים ביותר לשאלה:',
  JSON.stringify(PLACES.map((place) => ({
    placeId: place.id, name: place.name, english: place.english,
    category: CATEGORIES[place.category], description: place.text, kids: kidsText(place)
  }))),
  'החזר אך ורק JSON, בלי שום טקסט לפניו או אחריו, במבנה הזה:',
  '{"placeId": "המזהה מהרשימה", "answer": "תשובה קצרה בעברית, משפט או שניים"}',
  'רק אם שואלים מי או מה אתה, למשל אם אתה בן אדם, ענה שאתה סוכן AI ולא אדם, והחזר placeId עם הערך null.',
  'אין לך מידע חי על מזג אוויר, שעות פתיחה או מחירים, אז אל תמציא אותם.'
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
  return postToGemini(model, { systemInstruction: { parts: [{ text: INSTRUCTIONS }] }, contents });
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
        if ((data.placeId === null || findPlace(data.placeId)) && typeof data.answer === 'string' && data.answer.trim()) {
          return { placeId: data.placeId, answer: data.answer.trim() };
        }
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

  const reply = extractReply(text);
  if (!reply) throw new GuideError('המדריך לא הצליח לבחור מקום מהרשימה. נסו לשאול במילים אחרות.');

  remember(contents, reply);
  return reply;
}

function remember(contents, reply) {
  conversation = [...contents, { role: 'model', parts: [{ text: JSON.stringify(reply) }] }].slice(-20);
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
  if (byVoice) {
    showAnswer('');
    setVoiceState('thinking');
  } else {
    updateMicAvailability();
    showAnswer('המדריך חושב…');
  }
  let spokenAnswer = '';
  try {
    const reply = await askGuide(question);
    if ($('question').value.trim() === question) $('question').value = '';
    showAnswer(reply.answer);
    if (reply.placeId) selectPlace(reply.placeId);
    if (byVoice) spokenAnswer = reply.answer;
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
  if (spokenAnswer) speakAnswer(spokenAnswer);
}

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
      await playAudio(await Promise.race([getGreetingAudio(), tooLong]), isCurrent, 'greeting');
    }
  } catch (error) {
    console.warn(error); // הפתיחה כתובה על המסך, והשיחה ממשיכה
    if (error.name === 'EncodingError') forgetGreetingAudio();
  }
  if (isCurrent()) startListening(true);
}

// יוצרים את הקול פעם אחת ושומרים בדפדפן. גם אם מדלגים, ההכנה מסתיימת ונשמרת
async function getGreetingAudio() {
  const prefix = GREETING + '\n';
  try {
    const saved = localStorage.getItem(GREETING_STORAGE);
    if (saved && saved.startsWith(prefix)) return saved.slice(prefix.length);
  } catch { /* אין גישה לשמירה */ }
  const data = await requestVoice(GREETING);
  try {
    localStorage.setItem(GREETING_STORAGE, prefix + data);
  } catch { /* אין מקום לשמור, הפתיחה בכל זאת תושמע */ }
  return data;
}

function forgetGreetingAudio() {
  try { localStorage.removeItem(GREETING_STORAGE); } catch { /* אין גישה לשמירה */ }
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

async function speakAnswer(text) {
  stopVoice();
  const turn = voiceTurn;
  const isCurrent = () => turn === voiceTurn;
  setVoiceState('preparing');
  try {
    const voice = await findHebrewVoice();
    if (!isCurrent()) return;
    const spoken = text.replace(/[*_#<>]/g, ' ');
    if (voice) await speakWithBrowser(spoken, voice, isCurrent);
    else {
      const controller = new AbortController();
      stopCurrentVoice = () => controller.abort();
      const audio = await requestVoice(spoken, controller);
      if (isCurrent()) await playAudio(audio, isCurrent);
    }
    if (isCurrent()) stopVoice();
  } catch (error) {
    if (!isCurrent()) return;
    console.warn(error);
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
$('chat').hidden = !savedKeys.chat;
$('chat-missing').hidden = Boolean(savedKeys.chat);
if (savedKeys.map || savedKeys.chat) loadMap();
else {
  showMapMessage('חסר המפתח למפה, ולכן היא לא מוצגת.', 'key');
  openWelcome('map');
}
