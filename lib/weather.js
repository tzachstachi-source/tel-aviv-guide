// מזג אוויר לתל אביב מ-Open-Meteo: שירות חינמי, בלי מפתח.
export const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast?' + new URLSearchParams({
  latitude: 32.07, longitude: 34.77, timezone: 'Asia/Jerusalem', forecast_hours: 3,
  current: 'temperature_2m,weather_code,wind_speed_10m,is_day', hourly: 'precipitation_probability'
});

// קודי מזג אוויר של WMO: תיאור בעברית וסוג ציור
export function describe(code) {
  if (code === 0) return { text: 'בהיר', icon: 'sun' };
  if (code === 1) return { text: 'בהיר ברובו', icon: 'partly' };
  if (code === 2) return { text: 'מעונן חלקית', icon: 'partly' };
  if (code === 3) return { text: 'מעונן', icon: 'cloud' };
  if (code === 45 || code === 48) return { text: 'ערפל', icon: 'cloud' };
  if (code >= 51 && code <= 57) return { text: 'טפטוף', icon: 'rain' };
  if (code >= 61 && code <= 67) return { text: 'גשם', icon: 'rain' };
  if (code >= 80 && code <= 82) return { text: 'ממטרים', icon: 'rain' };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { text: 'שלג', icon: 'rain' };
  if (code >= 95 && code <= 99) return { text: 'סופת רעמים', icon: 'storm' };
  return { text: 'לא ידוע', icon: 'cloud' };
}

// משפט קצר שמזמין לצאת, ותמיד לפי מזג האוויר האמיתי
export function tip({ temp, icon, night, wind, rainSoon }) {
  if (icon === 'storm') return 'עדיף מקום מקורה וטעים';
  if (wind >= 45) return 'רוח חזקה, עדיף מקום מקורה';
  if (icon === 'rain') return 'זמן טוב למוזיאון ואוכל חם';
  if (rainSoon >= 50) return 'לוקחים מטרייה ויוצאים';
  if (temp >= 35) return night ? 'שותים מים ויוצאים לטיילת' : 'מים, כובע וקפיצה לים';
  if (temp >= 28) return night ? 'ערב חם, בול לטיילת' : 'בול לים. קחו מים';
  if (temp >= 20) return night ? 'ערב נעים לצאת' : 'יום נעים לטיול';
  if (temp >= 13) return "ז'קט קל ויוצאים";
  return 'מתלבשים חם ויוצאים לקפה';
}

// בודק את התשובה ומסדר אותה. מידע חסר עוצר, כדי שלא יוצג מספר שגוי
export function readWeather({ current, hourly }) {
  const number = (value) => {
    if (typeof value !== 'number' || !Number.isFinite(value)) throw new Error('weather data is missing');
    return value;
  };
  const now = {
    temp: Math.round(number(current.temperature_2m)), wind: number(current.wind_speed_10m), night: current.is_day === 0,
    rainSoon: Math.max(...hourly.precipitation_probability.map(number)), ...describe(number(current.weather_code))
  };
  return { ...now, tip: tip(now) };
}
