import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  BookOpen, CheckCircle2, Award, Trophy, Star, Gift, Megaphone, MessageSquare,
  LogOut, Link2, X, AlertCircle, Heart, Mic, Send, Sparkles, Clock,
  Home, RefreshCw, Bell, Wallet, Headphones, Play, Pause, Receipt, Settings, User, Lock
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts';

// ============================================================================
// الهوية البصرية الرسمية لجامع الدقاق + خط ثمانية والشعار
// ============================================================================
const BRAND = {
  burgundy: '#81383C',
  burgundyDark: '#5E2428',
  cream: '#F9F2E6',
  creamDark: '#EFE4D2',
  brown: '#694926',
  gold: '#B69A6E',
  goldLight: '#D8C5A6',
};

const LOGO_BURGUNDY = '__LOGO_BURGUNDY__';
const LOGO_CREAM = '__LOGO_CREAM__';

const BRAND_STYLES = `
@font-face {
  font-family: 'Thmanyah';
  src: url('data:font/woff2;base64,__THMANYAH_SANS_REGULAR__') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Thmanyah';
  src: url('data:font/woff2;base64,__THMANYAH_SANS_MEDIUM__') format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Thmanyah';
  src: url('data:font/woff2;base64,__THMANYAH_SANS_BOLD__') format('woff2');
  font-weight: 700 900;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'ThmanyahDisplay';
  src: url('data:font/woff2;base64,__THMANYAH_DISPLAY_BOLD__') format('woff2');
  font-weight: 700 900;
  font-style: normal;
  font-display: swap;
}
.daqqaq-root, .daqqaq-root * {
  font-family: 'Thmanyah', 'Tajawal', 'Cairo', system-ui, sans-serif !important;
}
.daqqaq-display {
  font-family: 'ThmanyahDisplay', 'Thmanyah', serif !important;
}
.daqqaq-pattern {
  background-color: #F9F2E6;
  background-image: url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23B69A6E' stroke-opacity='0.14' stroke-width='1'%3E%3Cpath d='M40 4L50 30L76 40L50 50L40 76L30 50L4 40L30 30Z'/%3E%3Ccircle cx='40' cy='40' r='8'/%3E%3Crect x='20' y='20' width='40' height='40' transform='rotate(45 40 40)'/%3E%3C/g%3E%3C/svg%3E");
}
@keyframes fadeSlideUp {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.tab-animate {
  animation: fadeSlideUp 0.24s cubic-bezier(0.16, 1, 0.3, 1);
}

/* الوضع الليلي الخمري الملكي (بدل الأسود) */
.daqqaq-night {
  background-color: #361316 !important;
  background-image: url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23D8C5A6' stroke-opacity='0.08' stroke-width='1'%3E%3Cpath d='M40 4L50 30L76 40L50 50L40 76L30 50L4 40L30 30Z'/%3E%3Ccircle cx='40' cy='40' r='8'/%3E%3C/g%3E%3C/svg%3E") !important;
  color: #F9F2E6 !important;
}
.daqqaq-night .bg-white,
.daqqaq-night .bg-white\/95,
.daqqaq-night .bg-white\/90 {
  background-color: #4D1D21 !important;
  border-color: rgba(216, 197, 166, 0.25) !important;
  color: #F9F2E6 !important;
}
.daqqaq-night .bg-\[\#F9F2E6\],
.daqqaq-night .bg-\[\#F9F2E6\]\/90,
.daqqaq-night .bg-\[\#F9F2E6\]\/80,
.daqqaq-night .bg-\[\#F9F2E6\]\/75,
.daqqaq-night .bg-\[\#F9F2E6\]\/70,
.daqqaq-night .bg-\[\#F9F2E6\]\/65,
.daqqaq-night .bg-\[\#F9F2E6\]\/60,
.daqqaq-night .bg-\[\#F9F2E6\]\/50,
.daqqaq-night .bg-\[\#F9F2E6\]\/45,
.daqqaq-night .bg-\[\#F9F2E6\]\/40 {
  background-color: #5E2428 !important;
  color: #F9F2E6 !important;
}
.daqqaq-night .text-\[\#81383C\],
.daqqaq-night .text-\[\#694926\],
.daqqaq-night .text-\[\#694926\]\/85,
.daqqaq-night .text-\[\#694926\]\/80,
.daqqaq-night .text-\[\#694926\]\/75,
.daqqaq-night .text-\[\#694926\]\/70 {
  color: #F9F2E6 !important;
}
.daqqaq-night input,
.daqqaq-night select,
.daqqaq-night textarea {
  background-color: #3D1619 !important;
  color: #F9F2E6 !important;
  border-color: rgba(216, 197, 166, 0.35) !important;
}
.daqqaq-night header,
.daqqaq-night nav.fixed {
  background-color: #45191C !important;
  border-color: rgba(216, 197, 166, 0.22) !important;
}

@media print {
  body * { visibility: hidden; }
  #daqqaq-qr-card, #daqqaq-qr-card * { visibility: visible; }
  #daqqaq-qr-card { position: fixed; inset: 0; margin: auto; width: 340px; height: fit-content; }
}
`;

// ضع رابط Google Apps Script المنتهي بـ /exec هنا مرة واحدة فقط قبل النشر على GitHub
// ملاحظة: الرابط مقفل برمجياً ولا يظهر للأهالي أو الطلاب إطلاقاً

// ============================================================================
// محرك الإشعارات الاحترافي للموبايل (Capacitor Android Native + Service Worker + Web)
// يعمل كإشعارات واتساب (شريط إشعارات + صوت + اهتزاز + تحكم كامل من إعدادات الموبايل)
// ============================================================================
function playAlertChime() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const notes = [587.33, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + idx * 0.14;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.22, t0 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.34);
    });
  } catch {}
  try {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate([220, 90, 220, 90, 300]);
    }
  } catch {}
}

async function ensureMobileNotificationChannel() {
  try {
    const capLocal = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.LocalNotifications : null;
    if (capLocal && typeof capLocal.createChannel === 'function') {
      await capLocal.createChannel({
        id: 'aldaqqaq_alerts',
        name: 'تنبيهات جامع الدقاق',
        description: 'إشعارات الدوام والإعلانات والتسميع بصوت ورنين واهتزاز',
        importance: 5,
        visibility: 1,
        sound: 'default',
        vibration: true,
        lights: true,
        lightColor: '#81383C',
      });
    }
  } catch {}
}

async function requestMobileNotificationPermission() {
  let granted = false;
  try {
    const capLocal = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.LocalNotifications : null;
    if (capLocal) {
      await ensureMobileNotificationChannel();
      const perm = await capLocal.requestPermissions();
      if (perm && (perm.display === 'granted' || perm.receive === 'granted')) granted = true;
    }
  } catch {}
  try {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'granted') {
        granted = true;
      } else if (Notification.permission !== 'denied') {
        const res = await Notification.requestPermission();
        if (res === 'granted') granted = true;
      }
    }
  } catch {}
  return granted;
}

async function fireMobileNotification(title, body, scheduleAtDate = null) {
  const cleanTitle = String(title || 'جامع الدقاق — دمشق');
  const cleanBody = String(body || '');
  if (!scheduleAtDate) playAlertChime();

  // 1) Capacitor Native Android LocalNotifications (يظهر في شريط الإشعارات ويرن حتى بالتطبيق)
  try {
    const capLocal = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.LocalNotifications : null;
    if (capLocal && typeof capLocal.schedule === 'function') {
      await ensureMobileNotificationChannel();
      const id = Math.floor(Date.now() % 2147480000);
      const notifObj = {
        id,
        title: cleanTitle,
        body: cleanBody,
        channelId: 'aldaqqaq_alerts',
        sound: 'default',
        schedule: { at: scheduleAtDate || new Date(Date.now() + 800), allowWhileIdle: true },
        extra: { source: 'aldaqqaq' },
      };
      await capLocal.schedule({ notifications: [notifObj] });
      return true;
    }
  } catch {}

  if (scheduleAtDate) return false;

  // 2) Service Worker Notification (يعمل على كروم الموبايل والـ PWA مع اهتزاز ورنين)
  try {
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      const reg = await navigator.serviceWorker.ready;
      if (reg && typeof reg.showNotification === 'function') {
        await reg.showNotification(cleanTitle, {
          body: cleanBody,
          icon: './icon-512.png',
          badge: './icon-512.png',
          vibrate: [250, 100, 250, 100, 300],
          tag: 'aldaqqaq-' + Date.now(),
          renotify: true,
          requireInteraction: false,
          dir: 'rtl',
          lang: 'ar',
        });
        return true;
      }
    }
  } catch {}

  // 3) Fallback Standard Web Notification
  try {
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      new Notification(cleanTitle, { body: cleanBody, icon: './icon-512.png', dir: 'rtl', lang: 'ar' });
      return true;
    }
  } catch {}

  return false;
}


// ============================================================================
// محرك مواقيت الدوام المرن (كل يوم لحاله + أكثر من موعد باليوم + أوقات نصية وساعة)
// ============================================================================
const AR_WEEK_DAYS = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
const PRAYER_TIME_PRESETS = ['بعد الفجر', 'بعد الظهر', 'بعد العصر', 'بعد المغرب', 'بعد العشاء'];
const PRAYER_APPROX_CLOCK = {
  'بعد الفجر': { hh: 5, mm: 30 },
  'قبل الظهر': { hh: 11, mm: 30 },
  'بعد الظهر': { hh: 13, mm: 0 },
  'بعد العصر': { hh: 15, mm: 45 },
  'بعد المغرب': { hh: 18, mm: 0 },
  'بعد العشاء': { hh: 19, mm: 30 },
  'صباحاً': { hh: 9, mm: 0 },
  'مساءً': { hh: 17, mm: 0 },
};

function normalizeArabicText(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/\s+/g, ' ');
}

function parseFlexibleSchedule(daysStr, timeStr) {
  const rawTime = String(timeStr || '').trim();
  const map = {};
  // صيغة متقدمة: "الأحد: بعد العصر، بعد المغرب | الثلاثاء: 16:00"
  if (rawTime.includes(':') && AR_WEEK_DAYS.some((d) => rawTime.includes(d + ':'))) {
    rawTime.split('|').forEach((part) => {
      const p = part.trim();
      if (!p) return;
      const idx = p.indexOf(':');
      if (idx === -1) return;
      const day = p.slice(0, idx).trim();
      const slotsStr = p.slice(idx + 1).trim();
      if (!AR_WEEK_DAYS.includes(day)) return;
      const slots = slotsStr.split(/[،,]/).map((s) => s.trim()).filter(Boolean);
      if (slots.length) map[day] = Array.from(new Set([...(map[day] || []), ...slots]));
    });
    if (Object.keys(map).length > 0) return map;
  }
  // توافق رجعي مع الصيغة القديمة (أيام مفصولة بفاصلة + وقت واحد)
  const cleanSingle = (rawTime.includes('1899') || !rawTime) ? '16:00' : rawTime;
  const days = String(daysStr || 'الأحد,الثلاثاء,الخميس').split(/[،,]/).map((d) => d.trim()).filter((d) => AR_WEEK_DAYS.includes(d));
  days.forEach((d) => { map[d] = [cleanSingle]; });
  return map;
}

function serializeFlexibleSchedule(map) {
  const activeDays = AR_WEEK_DAYS.filter((d) => Array.isArray(map[d]) && map[d].length > 0);
  const daysStr = activeDays.join(',');
  const timeStr = activeDays.map((d) => `${d}: ${map[d].join('، ')}`).join(' | ');
  return { أيام_الدوام: daysStr, وقت_الدوام: timeStr };
}

function resolveSlotClock(slotLabel) {
  const s = String(slotLabel || '').trim();
  const m = s.match(/(\d{1,2}):(\d{2})/);
  if (m) return { hh: Number(m[1]), mm: Number(m[2]) };
  for (const [k, v] of Object.entries(PRAYER_APPROX_CLOCK)) {
    if (s.includes(k)) return v;
  }
  return null;
}

function blobToBase64Pure(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = String(reader.result || '');
      const idx = dataUrl.indexOf(',');
      resolve(idx >= 0 ? dataUrl.slice(idx + 1) : dataUrl);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

async function saveOrShareFileMobile(blob, filename, mimeType = 'application/pdf') {
  const safeName = String(filename || 'aldaqqaq_file.pdf').replace(/[^\u0600-\u06FFa-zA-Z0-9._-]/g, '_');
  const extMatch = safeName.match(/\.[a-zA-Z0-9]+$/);
  const ext = extMatch ? extMatch[0].toLowerCase() : (mimeType === 'application/pdf' ? '.pdf' : '.bin');
  const asciiCacheName = `aldaqqaq_student_${Date.now()}${ext}`;
  // 1) Capacitor Native Android Filesystem + Share (يعمل مضموناً داخل تطبيق الـ APK)
  try {
    const capFs = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.Filesystem : null;
    const capShare = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.Share : null;
    if (capFs && typeof capFs.writeFile === 'function') {
      const base64Data = await blobToBase64Pure(blob);
      // حفظ نسخة في مجلد المستندات على الهاتف
      try {
        await capFs.writeFile({
          path: `AlDaqqaq/${safeName}`,
          data: base64Data,
          directory: 'DOCUMENTS',
          recursive: true,
        });
      } catch {}
      // كتابة نسخة باسم لاتيني في الكاش لتفادي مشاكل FileProvider على أندرويد
      const cacheRes = await capFs.writeFile({
        path: asciiCacheName,
        data: base64Data,
        directory: 'CACHE',
        recursive: true,
      });
      let fileUri = cacheRes?.uri;
      if (!fileUri && typeof capFs.getUri === 'function') {
        try {
          const uriRes = await capFs.getUri({ path: asciiCacheName, directory: 'CACHE' });
          fileUri = uriRes?.uri;
        } catch {}
      }
      if (capShare && typeof capShare.share === 'function' && fileUri) {
        try {
          await capShare.share({
            title: safeName,
            text: `ملف من منصة جامع الدقاق — ${safeName}`,
            files: [fileUri],
            dialogTitle: 'حفظ أو فتح أو مشاركة الملف',
          });
        } catch {
          await capShare.share({
            title: safeName,
            text: `ملف من منصة جامع الدقاق — ${safeName}`,
            url: fileUri,
            dialogTitle: 'حفظ أو فتح أو مشاركة الملف',
          });
        }
      }
      return { ok: true, mode: 'native' };
    }
  } catch (e) {
    // متابعة للخيار التالي
  }

  // 2) Web Share API مع الملفات (يعمل على كروم الموبايل الحديث)
  try {
    const file = new File([blob], safeName, { type: mimeType });
    if (typeof navigator !== 'undefined' && navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: safeName });
      return { ok: true, mode: 'webshare' };
    }
  } catch {}

  // 3) تنزيل تقليدي للمتصفح على الكمبيوتر أو الموبايل
  try {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = safeName;
    a.target = '_blank';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 12000);
    return { ok: true, mode: 'browser' };
  } catch {
    return { ok: false, mode: 'failed' };
  }
}

async function scheduleUpcomingClassAlarms(daysStr, timeStr, studentName = '', upcomingSabr = []) {
  try {
    const capLocal = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.LocalNotifications : null;
    if (!capLocal || typeof capLocal.schedule !== 'function') return false;
    await ensureMobileNotificationChannel();

    // إلغاء تنبيهات الدوام المجدولة مسبقاً (النطاق 50000 - 50099)
    try {
      const pending = await capLocal.getPending();
      const oldIds = (pending?.notifications || []).filter((n) => n.id >= 50000 && n.id < 50100).map((n) => ({ id: n.id }));
      if (oldIds.length > 0) await capLocal.cancel({ notifications: oldIds });
    } catch {}

    const schedMap = parseFlexibleSchedule(daysStr, timeStr);
    const dayNameToJs = { 'الأحد': 0, 'الاثنين': 1, 'الثلاثاء': 2, 'الأربعاء': 3, 'الخميس': 4, 'الجمعة': 5, 'السبت': 6 };
    const now = new Date();
    const toSchedule = [];
    let nid = 50001;

    // جدولة تنبيهات الـ 14 يوم القادمة قبل كل موعد بنصف ساعة في منبّه أندرويد الأصلي (تعمل حتى والتطبيق مغلق!)
    for (let offset = 0; offset < 14 && toSchedule.length < 24; offset++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
      const jsDay = d.getDay();
      const dayAr = Object.keys(dayNameToJs).find((k) => dayNameToJs[k] === jsDay);
      const slots = schedMap[dayAr] || [];
      for (const slot of slots) {
        const clk = resolveSlotClock(slot);
        if (!clk) continue;
        const target = new Date(d.getFullYear(), d.getMonth(), d.getDate(), clk.hh, clk.mm, 0);
        const alarmAt = new Date(target.getTime() - 30 * 60 * 1000);
        if (alarmAt.getTime() > Date.now() + 15000) {
          toSchedule.push({
            id: nid++,
            title: 'تذكير موعد حلقة جامع الدقاق 🔔',
            body: `${studentName ? studentName + ' — ' : ''}بقي نصف ساعة على موعد يوم ${dayAr} (${slot})`,
            channelId: 'aldaqqaq_alerts',
            sound: 'default',
            schedule: { at: alarmAt, allowWhileIdle: true },
          });
        }
      }
    }

    // جدولة تذكير بمواعيد السبر القادمة (صباح يوم السبر الساعة 08:30)
    (upcomingSabr || []).slice(0, 4).forEach((sb) => {
      if (!sb?.التاريخ) return;
      const dt = new Date(String(sb.التاريخ).slice(0, 10) + 'T08:30:00');
      if (!isNaN(dt.getTime()) && dt.getTime() > Date.now() + 15000) {
        toSchedule.push({
          id: nid++,
          title: 'تذكير بموعد السبر اليوم 🏆',
          body: `${sb.المادة || 'اختبار'} — ${sb.المقطع || ''} (${sb.التاريخ})`,
          channelId: 'aldaqqaq_alerts',
          sound: 'default',
          schedule: { at: dt, allowWhileIdle: true },
        });
      }
    });

    if (toSchedule.length > 0) {
      await capLocal.schedule({ notifications: toSchedule });
    }
    return true;
  } catch {
    return false;
  }
}


async function registerNativePushToken(gasUrl, sessionToken) {
  try {
    const capPush = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.PushNotifications : null;
    if (!capPush || !gasUrl || !sessionToken) return;
    const perm = await capPush.requestPermissions();
    if (perm?.receive !== 'granted') return;
    await capPush.addListener('registration', async (tokenObj) => {
      if (tokenObj?.value) {
        try {
          await apiPost(gasUrl, { action: 'registerPushToken', sessionToken, token: tokenObj.value });
        } catch {}
      }
    });
    await capPush.addListener('pushNotificationReceived', (notif) => {
      fireMobileNotification(notif?.title || 'جامع الدقاق', notif?.body || '');
    });
    await capPush.register();
  } catch {}
}

const QURAN_JUZ_NAMES = [
  'الم', 'سيقول', 'تلك الرسل', 'لن تنالوا', 'والمحصنات', 'لا يحب الله', 'وإذا سمعوا', 'ولو أننا', 'قال الملأ', 'واعلموا',
  'يعتذرون', 'وما من دابة', 'وما أبرئ', 'ربما', 'سبحان الذي', 'قال ألم', 'اقترب للناس', 'قد أفلح', 'وقال الذين', 'أمن خلق',
  'اتل ما أوحي', 'ومن يقنت', 'وما لي', 'فمن أظلم', 'إليه يرد', 'حم', 'قال فما خطبكم', 'قد سمع الله', 'تبارك الذي', 'عمّ يتساءلون'
];

function QuranJuzMapCard({ memorizedCount = 0 }) {
  const count = Math.max(0, Math.min(30, Math.floor(Number(memorizedCount) || 0)));
  const pct = Math.round((count / 30) * 100);
  const [selectedJuz, setSelectedJuz] = useState(null);

  return (
    <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/45 p-4 shadow-sm space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="daqqaq-display font-bold text-sm text-[#81383C]">خريطة حفظ القرآن الكريم (30 جزءاً) 📖</h3>
          <p className="text-[11px] opacity-75">اضغط على أي جزء لمعرفة اسمه وحالته</p>
        </div>
        <span style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-3 py-1 rounded-full text-xs font-extrabold shrink-0">
          {count} / 30 ({pct}%)
        </span>
      </div>

      <div className="w-full h-2.5 rounded-full bg-[#EFE4D2] overflow-hidden">
        <div style={{ width: `${pct}%`, backgroundColor: '#059669' }} className="h-full rounded-full transition-all duration-500" />
      </div>

      <div className="grid grid-cols-6 sm:grid-cols-10 gap-1.5">
        {QURAN_JUZ_NAMES.map((juzName, idx) => {
          const num = idx + 1;
          const isDone = num <= count;
          const isCurrent = num === count + 1 && count < 30;
          return (
            <button
              key={num}
              type="button"
              onClick={() => setSelectedJuz({ num, name: juzName, status: isDone ? 'محفوظ ومتقن ✓' : isCurrent ? 'قيد الحفظ حالياً ⭐' : 'الهدف القادم بإذن الله' })}
              className={`py-2 px-1 rounded-xl text-center border transition ${
                isDone
                  ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                  : isCurrent
                    ? 'bg-amber-300 text-[#2B1B0E] border-amber-500 font-black ring-2 ring-amber-400/60'
                    : 'bg-[#F9F2E6]/80 text-[#694926]/80 border-[#B69A6E]/35'
              }`}
            >
              <div className="text-[11px] font-extrabold leading-none">{num}</div>
              <div className="text-[8px] truncate mt-0.5 opacity-90">{juzName}</div>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold pt-1">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-600 inline-block" /> محفوظ ({count})</span>
          {count < 30 && <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-amber-300 border border-amber-500 inline-block" /> قيد الحفظ (جزء {count + 1})</span>}
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#F9F2E6] border border-[#B69A6E] inline-block" /> متبقٍ ({30 - count})</span>
        </div>
        {selectedJuz && (
          <span className="px-2.5 py-1 rounded-xl bg-[#F9F2E6] border border-[#B69A6E]/50 text-[#81383C]">
            الجزء {selectedJuz.num} ({selectedJuz.name}): {selectedJuz.status}
          </span>
        )}
      </div>
    </div>
  );
}

const HARDCODED_GAS_URL = 'https://script.google.com/macros/s/AKfycbw-WaRxc7slGMYMK-WtZUt5ZBUGD6N7_oXDp2veBWTr-3ZnlUWkNzTyCvP6n43L1VFrXg/exec';
const PARENT_SESSION_KEY = 'aldaqqaq_parent_session_v3';
const PARENT_TOKEN_KEY = 'aldaqqaq_parent_session_token_v3';
const PARENT_TAB_KEY = 'aldaqqaq_parent_tab_v2';
const safeStorage = {
  get: (k) => { try { return window.localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { window.localStorage.setItem(k, v); } catch {} },
  remove: (k) => { try { window.localStorage.removeItem(k); } catch {} },
};
const secureParentTokenStore = {
  // تخزين مشفّر عبر Android Keystore / iOS Keychain (SecureStoragePlugin) على الموبايل، وsessionStorage فقط على المتصفح
  _native: () => (typeof window !== 'undefined' ? window.Capacitor?.Plugins?.SecureStoragePlugin : null),
  getSync: () => {
    try { return window.sessionStorage.getItem(PARENT_TOKEN_KEY) || ''; } catch { return ''; }
  },
  getAsync: async () => {
    try {
      const sec = secureParentTokenStore._native();
      if (sec) {
        const res = await sec.get({ key: PARENT_TOKEN_KEY });
        if (res && res.value) {
          try { window.sessionStorage.setItem(PARENT_TOKEN_KEY, res.value); } catch {}
          return res.value;
        }
      }
    } catch {}
    return secureParentTokenStore.getSync();
  },
  set: async (token) => {
    try { if (token) window.sessionStorage.setItem(PARENT_TOKEN_KEY, token); else window.sessionStorage.removeItem(PARENT_TOKEN_KEY); } catch {}
    try {
      const sec = secureParentTokenStore._native();
      if (sec) {
        if (token) await sec.set({ key: PARENT_TOKEN_KEY, value: token });
        else await sec.remove({ key: PARENT_TOKEN_KEY });
      }
    } catch {}
  },
  clear: async () => {
    try { window.sessionStorage.removeItem(PARENT_TOKEN_KEY); } catch {}
    try {
      const sec = secureParentTokenStore._native();
      if (sec) await sec.remove({ key: PARENT_TOKEN_KEY });
    } catch {}
  },
};
function sanitizePortalForCache(payload) {
  if (!payload || typeof payload !== 'object') return null;
  const copy = { ...payload };
  delete copy.sessionToken;
  if (copy.student && typeof copy.student === 'object') {
    const stCopy = { ...copy.student };
    delete stCopy.رمز_ولي_الأمر;
    copy.student = stCopy;
  }
  return copy;
}

const todayStr = () => new Date().toISOString().slice(0, 10);

function cleanTimeLabel(val) {
  if (!val) return '';
  const s = String(val).trim();
  if (s.includes('1899') || s.includes('1900')) {
    const m = s.match(/(\d{2}:\d{2})/);
    return m ? m[1] : '';
  }
  return s.replace(/^'/, '');
}

function playReminderChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.22, ctx.currentTime + i * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.16);
      osc.stop(ctx.currentTime + i * 0.16 + 0.48);
    });
  } catch {}
}

const genId = (prefix) => `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;

// بيانات التجربة المطابقة لجامع الدقاق
const DEMO_STUDENTS = [
  { رقم_الطالب: 'طالب-101', رمز_QR: 'DAQQAQ|طالب-101', حالة_التواجد: 'في المسجد', آخر_تحديث_تواجد: '15:20', أيام_الدوام: 'الأحد,الثلاثاء,الخميس', وقت_الدوام: '16:00', الاسم_الكامل: 'محمد الحمصي', اسم_الأب: 'أحمد', الجنس: 'ذكور', السكن_الحالي: 'الميدان', معرف_الحلقة: 'حلقة الإمام بدر الدين الحسني', رصيد_النقاط: 480, رمز_ولي_الأمر: '1010', إمام_الدقاق: 'نعم', أسد_منابر: 'نعم', الأجزاء_المحفوظة: 25 },
  { رقم_الطالب: 'طالب-102', رمز_QR: 'DAQQAQ|طالب-102', حالة_التواجد: 'في المسجد', آخر_تحديث_تواجد: '15:15', أيام_الدوام: 'الأحد,الثلاثاء,الخميس', وقت_الدوام: '16:00', الاسم_الكامل: 'كريم السحار', اسم_الأب: 'محمود', الجنس: 'ذكور', السكن_الحالي: 'الميدان', معرف_الحلقة: 'حلقة الإمام بدر الدين الحسني', رصيد_النقاط: 410, رمز_ولي_الأمر: '1020', إمام_الدقاق: 'نعم', أسد_منابر: 'لا', الأجزاء_المحفوظة: 10 },
  { رقم_الطالب: 'طالب-103', رمز_QR: 'DAQQAQ|طالب-103', حالة_التواجد: 'خارج المسجد', آخر_تحديث_تواجد: '14:10', أيام_الدوام: 'السبت,الاثنين,الأربعاء', وقت_الدوام: '15:30', الاسم_الكامل: 'عبد الرحمن العجم', اسم_الأب: 'خالد', الجنس: 'ذكور', السكن_الحالي: 'الميدان', معرف_الحلقة: 'حلقة الصديق للناشئة', رصيد_النقاط: 350, رمز_ولي_الأمر: '1030', إمام_الدقاق: 'لا', أسد_منابر: 'نعم', الأجزاء_المحفوظة: 5 },
];

const DEMO_RECORDS = {
  التسميع_اليومي: [
    { رقم_السجل: 'تسميع-01', التاريخ: '2026-11-22', رقم_الطالب: 'طالب-101', التصنيف: 'قرآن كريم — حفظ جديد', السورة_أو_الموضوع: 'سورة الجاثية', عدد_الصفحات: 2, التقدير: 'ممتاز', الدرجة: 94, تحضير_الدرس_القادم: 'ص 502, ص 503', ملاحظات_المعلم: 'أداء جميل وثابت في المخارج' },
    { رقم_السجل: 'تسميع-02', التاريخ: '2026-11-25', رقم_الطالب: 'طالب-101', التصنيف: 'قرآن كريم — مراجعة', السورة_أو_الموضوع: 'سورة الدخان', عدد_الصفحات: 3, التقدير: 'ممتاز', الدرجة: 95, تحضير_الدرس_القادم: 'ص 504, ص 505', ملاحظات_المعلم: 'إتقان رائع لأحكام المد والغنة' },
    { رقم_السجل: 'تسميع-03', التاريخ: '2026-11-28', رقم_الطالب: 'طالب-101', التصنيف: 'حديث شريف', السورة_أو_الموضوع: 'الأربعون النووية (1-5)', عدد_الصفحات: 1.5, التقدير: 'ممتاز', الدرجة: 98, تحضير_الدرس_القادم: 'الحديث 6, ص 506', ملاحظات_المعلم: 'بارك الله فيك، قراءة خاشعة وهمة عالية' },
    { رقم_السجل: 'تسميع-04', التاريخ: '2026-11-28', رقم_الطالب: 'طالب-102', التصنيف: 'قرآن كريم — مراجعة', السورة_أو_الموضوع: 'سورة يوسف', عدد_الصفحات: 3, التقدير: 'جيد جداً', الدرجة: 89, تحضير_الدرس_القادم: 'ص 242, ص 243', ملاحظات_المعلم: 'مراجعة ثابتة مع الانتباه للإخفاء' },
    { رقم_السجل: 'تسميع-05', التاريخ: '2026-11-29', رقم_الطالب: 'طالب-103', التصنيف: 'قرآن كريم — حفظ جديد', السورة_أو_الموضوع: 'سورة الملك', عدد_الصفحات: 1.5, التقدير: 'ممتاز', الدرجة: 94, تحضير_الدرس_القادم: 'ص 563, ص 564', ملاحظات_المعلم: 'حماس رائع ومخارج واضحة' },
  ],
  الحضور_والصلوات: [
    { رقم_الحضور: 'حضور-01', التاريخ: '2026-11-27', المعرف: 'طالب-101', حالة_الحضور: 'حاضر', دقائق_التأخر: 0, صلوات_الجماعة: 'الفجر,المغرب,العشاء', السبب: '' },
    { رقم_الحضور: 'حضور-02', التاريخ: '2026-11-29', المعرف: 'طالب-101', حالة_الحضور: 'حاضر', دقائق_التأخر: 0, صلوات_الجماعة: 'الفجر,العصر,المغرب,العشاء', السبب: '' },
    { رقم_الحضور: 'حضور-03', التاريخ: '2026-11-29', المعرف: 'طالب-102', حالة_الحضور: 'متأخر', دقائق_التأخر: 5, صلوات_الجماعة: 'المغرب,العشاء', السبب: 'ازدحام طريق' },
    { رقم_الحضور: 'حضور-04', التاريخ: '2026-11-29', المعرف: 'طالب-103', حالة_الحضور: 'حاضر', دقائق_التأخر: 0, صلوات_الجماعة: 'الفجر,العصر,المغرب', السبب: '' },
  ],
  السلوك_الشهري: [
    { رقم_التقييم: 'سلوك-01', السنة: '2026', الشهر: '11', رقم_الطالب: 'طالب-101', أخلاق_الجامع: 10, أخلاق_المنزل: 9, ملاحظات: 'قدوة حسنة لزملائه ومحافظ على آداب المسجد' },
    { رقم_التقييم: 'سلوك-02', السنة: '2026', الشهر: '11', رقم_الطالب: 'طالب-102', أخلاق_الجامع: 9, أخلاق_المنزل: 9, ملاحظات: 'متعاون وهادئ داخل الحلقة' },
  ],
  الاختبارات_والسبر: [
    { رقم_الاختبار: 'سبر-01', التاريخ: '2026-11-25', رقم_الطالب: 'طالب-101', نوع_الاختبار: 'سبر أجزاء', المادة: 'القرآن الكريم', المقطع_المختبر: 'الأجزاء 21 إلى 25', الدرجة_العظمى: 100, الدرجة_المستحقة: 97, النتيجة: 'ممتاز', ملاحظات: 'إتقان متميز وتلاوة خاشعة' },
    { رقم_الاختبار: 'سبر-02', التاريخ: '2026-11-26', رقم_الطالب: 'طالب-102', نوع_الاختبار: 'اختبار شهري', المادة: 'التجويد', المقطع_المختبر: 'أحكام النون الساكنة', الدرجة_العظمى: 100, الدرجة_المستحقة: 88, النتيجة: 'جيد جداً', ملاحظات: 'أداء رائع' },
  ],
  البرامج_الدعوية: [
    { رقم_النشاط: 'دعوة-01', التاريخ: '2026-11-27', نوع_البرنامج: 'أئمة الدقاق', رقم_الطالب: 'طالب-101', عنوان_الكلمة_أو_السور: 'صلاة قيام الليل — سورة لقمان', وقت_الصلاة: '10:30 مساءً', التقييم: 'ممتاز' },
    { رقم_النشاط: 'دعوة-02', التاريخ: '2026-11-28', نوع_البرنامج: 'أسود المنابر', رقم_الطالب: 'طالب-103', عنوان_الكلمة_أو_السور: 'الشيخ بدر الدين الحسني', وقت_الصلاة: 'بعد الفجر', التقييم: 'ممتاز' },
  ],
  الإدارة_المالية: [
    { رقم_الحركة: 'قسط-01', التاريخ: '2026-11-14', نوع_الحركة: 'وارد', التصنيف: 'أقساط طلاب', العملة: 'ل.س', المبلغ: 150000, رقم_الطالب: 'طالب-101', الشهر_المرجعي: '2026-11', حالة_الإيصال: 'مسدد', البيان: 'قسط شهر تشرين الثاني' },
    { رقم_الحركة: 'قسط-02', التاريخ: '2026-10-12', نوع_الحركة: 'وارد', التصنيف: 'أقساط طلاب', العملة: 'ل.س', المبلغ: 150000, رقم_الطالب: 'طالب-101', الشهر_المرجعي: '2026-10', حالة_الإيصال: 'مسدد', البيان: 'قسط شهر تشرين الأول' },
    { رقم_الحركة: 'قسط-03', التاريخ: '2026-11-22', نوع_الحركة: 'وارد', التصنيف: 'كفالة يتيم', العملة: 'ل.س', المبلغ: 0, رقم_الطالب: 'طالب-103', الشهر_المرجعي: '2026-11', حالة_الإيصال: 'عفو / كفالة', البيان: 'إعفاء كامل ضمن برنامج الرعاية' },
  ],
  متجر_الجوائز: [
    { رقم_الجائزة: 'جائزة-01', اسم_الجائزة: 'مصحف التجويد الملون الفاخر', الوصف: 'مصحف برواية حفص مع فهرس موضوعي', تكلفة_النقاط: 300, الكمية_المتوفرة: 15 },
    { رقم_الجائزة: 'جائزة-02', اسم_الجائزة: 'بطاقة دعوة لرحلة المسجد الترفيهية', الوصف: 'تذكرة مجانية شاملة للرحلة القادمة', تكلفة_النقاط: 500, الكمية_المتوفرة: 20 },
    { رقم_الجائزة: 'جائزة-03', اسم_الجائزة: 'ساعة يد رياضية رقمية', الوصف: 'مقاومة للماء مع منبه لصلاة الفجر', تكلفة_النقاط: 800, الكمية_المتوفرة: 5 },
  ],
  طلبات_الجوائز: [
    { رقم_الطلب: 'طلب-01', التاريخ: '2026-11-26', رقم_الطالب: 'طالب-102', رقم_الجائزة: 'جائزة-01', النقاط_المخصومة: 300, حالة_التسليم: 'قيد التسليم' },
  ],
  الإعلانات: [
    { رقم_الإعلان: 'إعلان-01', التاريخ: '2026-11-29', العنوان: 'كلمة ضمن برنامج أسود المنابر', البرنامج: 'أسود المنابر', نص_الإعلان: 'موعدنا غداً مع كلمة مختصرة للطالب عبد الرحمن العجم بعنوان الشيخ بدر الدين الحسني بعد صلاة الفجر (يوجد مكان مخصص للنساء)', تاريخ_الفعالية: '2026-12-01', وقت_الفعالية: 'بعد صلاة الفجر' },
    { رقم_الإعلان: 'إعلان-02', التاريخ: '2026-11-29', العنوان: 'صلاة قيام الليل — أئمة الدقاق', البرنامج: 'أئمة الدقاق', نص_الإعلان: 'يؤم المصلين في صلاة قيام الليل الطالب الحافظ محمد الحمصي في تمام الساعة 10:30 مساءً', تاريخ_الفعالية: '2026-12-02', وقت_الفعالية: '10:30 مساءً' },
  ],
  السبر_القادم: [
    { رقم_الموعد: 'موعد-01', رقم_الطالب: 'طالب-101', عنوان_السبر: 'سبر الجزء السادس والعشرين', المطلوب_تجهيزه: 'سورة الأحقاف ومحمد والفتح مع مراجعة أحكام المد والغنة', تاريخ_السبر: '2026-12-05', ملاحظات: 'الحضور قبل الموعد بربع ساعة في صحن المسجد', الحالة: 'قادم' },
    { رقم_الموعد: 'موعد-02', رقم_الطالب: 'طالب-102', عنوان_السبر: 'سبر سورة يوسف وتثبيت التجويد', المطلوب_تجهيزه: 'مراجعة سورة يوسف كاملة + تطبيق أحكام الإخفاء الحقيقي', تاريخ_السبر: '2026-12-04', ملاحظات: 'التركيز على الوقف والابتداء', الحالة: 'قادم' },
    { رقم_الموعد: 'موعد-03', رقم_الطالب: 'طالب-103', عنوان_السبر: 'سبر جزء تبارك', المطلوب_تجهيزه: 'سورة الملك والقلم والحاقة مع التشكيل الصحيح', تاريخ_السبر: '2026-12-07', ملاحظات: 'تشجيع ولي الأمر على المراجعة اليومية', الحالة: 'قادم' },
  ],
};

// المصادر التعليمية والمكتبة الصوتية (ميزة بوابة ولي الأمر في إحكام)
const AUDIO_RESOURCES = [
  { id: 'au-1', title: 'مصحف المعلم — سورة الفاتحة ومخارج الحروف', sheikh: 'الشيخ أيمن رشدي سويد', duration: '06:15' },
  { id: 'au-2', title: 'تلاوة تعليمية — سورة الأحقاف (الآيات 1-20)', sheikh: 'الشيخ محمود خليل الحصري', duration: '08:40' },
  { id: 'au-3', title: 'أحكام النون الساكنة والتنوين مبسطة للناشئة', sheikh: 'أكاديمية التجويد — جامع الدقاق', duration: '11:20' },
  { id: 'au-4', title: 'حفظ الأربعين النووية (الأحاديث 1-5)', sheikh: 'برنامج المتون الشرعية', duration: '05:50' },
];

async function apiGet(baseUrl, action) {
  const sep = baseUrl.includes('?') ? '&' : '?';
  const res = await fetch(`${baseUrl}${sep}action=${encodeURIComponent(action)}`, { method: 'GET', redirect: 'follow' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

async function apiPost(baseUrl, payload) {
  const res = await fetch(baseUrl, {
    method: 'POST', redirect: 'follow',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

// ============================================================================
// التطبيق الرئيسي: بوابة الطالب وولي الأمر
// ============================================================================

// ============================================================================
// نظام فحص التحديثات التلقائي (يربط مباشرة بإصدارات GitHub Releases الموقّعة)
// ============================================================================
const CURRENT_APP_VERSION = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_APP_VERSION) ? String(import.meta.env.VITE_APP_VERSION).replace(/^v/i, '') : '1.0.0';
const GITHUB_RELEASE_API = 'https://api.github.com/repos/hmzah-kaakeh/daqqak-student/releases/latest';
const DIRECT_APK_DOWNLOAD_URL = 'https://github.com/hmzah-kaakeh/daqqak-student/releases/latest/download/aldaqqaq-student-release.apk';

function compareSemver(a, b) {
  const pa = String(a || '0.0.0').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const pb = String(b || '0.0.0').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < 3; i++) {
    if ((pa[i] || 0) > (pb[i] || 0)) return 1;
    if ((pa[i] || 0) < (pb[i] || 0)) return -1;
  }
  return 0;
}

async function checkLatestAppUpdate() {
  try {
    const res = await fetch(GITHUB_RELEASE_API, { cache: 'no-store' });
    if (!res.ok) return { hasUpdate: false, current: CURRENT_APP_VERSION };
    const rel = await res.json();
    const latest = String(rel.tag_name || '').replace(/^v/i, '').trim();
    if (!latest) return { hasUpdate: false, current: CURRENT_APP_VERSION };
    const apkAsset = Array.isArray(rel.assets) ? rel.assets.find((a) => String(a.name || '').endsWith('.apk')) : null;
    const downloadUrl = apkAsset?.browser_download_url || DIRECT_APK_DOWNLOAD_URL;
    return {
      hasUpdate: compareSemver(latest, CURRENT_APP_VERSION) > 0,
      current: CURRENT_APP_VERSION,
      latest,
      notes: String(rel.body || '').trim(),
      downloadUrl,
    };
  } catch {
    return { hasUpdate: false, current: CURRENT_APP_VERSION, offline: true };
  }
}

function AppUpdateBanner({ updateInfo, onDismiss }) {
  if (!updateInfo || !updateInfo.hasUpdate) return null;
  return (
    <div style={{ background: `linear-gradient(135deg, ${BRAND.burgundy} 0%, ${BRAND.burgundyDark} 100%)`, color: BRAND.cream }} className="rounded-2xl p-3.5 shadow-lg border-2 border-[#D8C5A6] flex flex-wrap items-center justify-between gap-3 mb-4">
      <div className="min-w-0 flex-1 space-y-0.5">
        <div className="font-extrabold text-xs sm:text-sm flex items-center gap-1.5">
          <span>🚀 يوجد تحديث جديد للتطبيق (الإصدار v{updateInfo.latest})</span>
        </div>
        <div className="text-[11px] text-[#D8C5A6]">
          إصدارك الحالي v{updateInfo.current} — اضغط تحميل ليتحدّث التطبيق مباشرة فوق النسخة الحالية بدون حذف بياناتك.
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <a
          href={updateInfo.downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ backgroundColor: BRAND.gold, color: '#2B1B0E' }}
          className="px-3.5 py-2 rounded-xl text-xs font-extrabold shadow-sm hover:opacity-95 transition"
        >
          ⬇ تحميل التحديث الآن
        </a>
        <button onClick={onDismiss} className="px-2.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-[11px] font-bold">
          لاحقاً
        </button>
      </div>
    </div>
  );
}

function StudentAppInner() {
  const gasUrl = HARDCODED_GAS_URL;
  const [portalData, setPortalData] = useState(() => {
    try {
      const s = safeStorage.get(PARENT_SESSION_KEY);
      if (!s) return null;
      const parsed = JSON.parse(s);
      return sanitizePortalForCache(parsed.portalData || parsed);
    } catch { return null; }
  });
  const [sessionToken, setSessionToken] = useState(() => secureParentTokenStore.getSync());
  const sessionTokenRef = useRef(sessionToken);
  useEffect(() => { sessionTokenRef.current = sessionToken; }, [sessionToken]);

  useEffect(() => {
    let mounted = true;
    safeStorage.remove('aldaqqaq_parent_session_v2');
    secureParentTokenStore.getAsync().then((tok) => {
      if (mounted && tok && !sessionTokenRef.current) {
        sessionTokenRef.current = tok;
        setSessionToken(tok);
      }
    });
    return () => { mounted = false; };
  }, []);

  const [activeTab, setActiveTabState] = useState(() => safeStorage.get(PARENT_TAB_KEY) || 'home');
  const setActiveTab = useCallback((t) => { setActiveTabState(t); safeStorage.set(PARENT_TAB_KEY, t); }, []);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => setToast((p) => (p && Date.now() - p.id >= 3200 ? null : p)), 3500);
  }, []);
  const [notifEnabled, setNotifEnabled] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [updateInfo, setUpdateInfo] = useState(null);
  useEffect(() => {
    let alive = true;
    checkLatestAppUpdate().then((info) => { if (alive && info?.hasUpdate) setUpdateInfo(info); });
    return () => { alive = false; };
  }, []);
  const handleManualUpdateCheck = useCallback(async () => {
    const info = await checkLatestAppUpdate();
    if (info.offline) { showToast('تعذّر التحقق من التحديثات — تحقق من اتصال الإنترنت', 'error'); return; }
    if (info.hasUpdate) {
      setUpdateInfo(info);
      showToast(`يوجد تحديث جديد (v${info.latest}) جاهز للتحميل 🚀`);
    } else {
      showToast(`تطبيقك على أحدث إصدار (v${info.current}) ✓`);
    }
  }, [showToast]);
  const [seenIds, setSeenIds] = useState(() => { try { return JSON.parse(safeStorage.get('aldaqqaq_seen_ads_v1') || '[]'); } catch { return []; } });
  const [ringingBanner, setRingingBanner] = useState(null);
  const [themeMode, setThemeMode] = useState(() => safeStorage.get('aldaqqaq_parent_theme_v2') || 'beige');
  const toggleTheme = () => { const next = themeMode === 'beige' ? 'burgundy' : 'beige'; setThemeMode(next); safeStorage.set('aldaqqaq_parent_theme_v2', next); };
  const [isOnline, setIsOnline] = useState(() => typeof navigator !== 'undefined' ? navigator.onLine : true);
  const prevPortalSnapRef = useRef(null);

  const clearParentSession = useCallback(async (reasonMsg) => {
    sessionTokenRef.current = '';
    setSessionToken('');
    setPortalData(null);
    safeStorage.remove(PARENT_SESSION_KEY);
    await secureParentTokenStore.clear();
    if (reasonMsg) setToast({ message: reasonMsg, type: 'error', id: Date.now() });
  }, []);

  const handleParentAuthFailure = useCallback((res) => {
    if (res && (res.code === 'SESSION_EXPIRED' || res.code === 'SESSION_REVOKED' || res.code === 'UNAUTHORIZED')) {
      clearParentSession('انتهت صلاحية الجلسة — يرجى تسجيل الدخول مجدداً');
      return true;
    }
    return false;
  }, [clearParentSession]);

  const silentRefreshParent = useCallback(async (silent = true) => {
    const tok = sessionTokenRef.current;
    if (!gasUrl || !tok) return;
    try {
      const res = await apiPost(gasUrl, { action: 'getParentPortalData', sessionToken: tok });
      if (handleParentAuthFailure(res)) return;
      if (res && res.success && res.student) {
        const clean = sanitizePortalForCache(res);
        const prev = prevPortalSnapRef.current;
        if (prev && silent) {
          const prevAds = prev.adsCount || 0;
          const curAds = (clean.الإعلانات || []).length;
          const prevTasmee = prev.tasmeeCount || 0;
          const curTasmee = (clean.التسميع_اليومي || []).length;
          const prevExams = prev.examsCount || 0;
          const curExams = (clean.الاختبارات_والسبر || []).length;
          if (curAds > prevAds) {
            const latestAd = (clean.الإعلانات || [])[curAds - 1];
            fireMobileNotification('إعلان جديد من جامع الدقاق 📢', `${latestAd?.العنوان || 'إعلان هام'}: ${String(latestAd?.المحتوى || '').slice(0, 90)}`);
          } else if (prev.presence && clean.student.حالة_التواجد && prev.presence !== clean.student.حالة_التواجد) {
            fireMobileNotification('تحديث حضور الطالب 🕌', `${clean.student.الاسم_الكامل}: ${clean.student.حالة_التواجد}`);
          } else if (curTasmee > prevTasmee) {
            const lastT = (clean.التسميع_اليومي || [])[curTasmee - 1];
            fireMobileNotification('تسميع جديد مسجّل 📖', `${lastT?.السورة_أو_الموضوع || 'تسميع اليوم'} — التقدير: ${lastT?.التقدير || ''}`);
          } else if (curExams > prevExams) {
            const lastE = (clean.الاختبارات_والسبر || [])[curExams - 1];
            fireMobileNotification('نتيجة سبر / اختبار جديدة 🏆', `${lastE?.المادة || 'اختبار'} — ${lastE?.النتيجة || ''}`);
          }
        }
        prevPortalSnapRef.current = {
          adsCount: (clean.الإعلانات || []).length,
          tasmeeCount: (clean.التسميع_اليومي || []).length,
          examsCount: (clean.الاختبارات_والسبر || []).length,
          presence: clean.student.حالة_التواجد || '',
        };
        setPortalData(clean);
        safeStorage.set(PARENT_SESSION_KEY, JSON.stringify({ portalData: clean }));
      }
    } catch {}
  }, [gasUrl, handleParentAuthFailure]);

  useEffect(() => {
    if (!gasUrl || !sessionToken) return;
    ensureMobileNotificationChannel();
    registerNativePushToken(gasUrl, sessionToken);
    silentRefreshParent(true);
    const iv = setInterval(() => silentRefreshParent(true), 15000);
    return () => clearInterval(iv);
  }, [gasUrl, sessionToken, silentRefreshParent]);

  useEffect(() => {
    const up = () => { setIsOnline(true); silentRefreshParent(true); };
    const down = () => setIsOnline(false);
    const onVis = () => { if (document.visibilityState === 'visible') silentRefreshParent(true); };
    const onFocus = () => silentRefreshParent(true);
    window.addEventListener('online', up);
    window.addEventListener('offline', down);
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('focus', onFocus);
    return () => {
      window.removeEventListener('online', up);
      window.removeEventListener('offline', down);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('focus', onFocus);
    };
  }, [silentRefreshParent]);


  const markAdSeen = useCallback(async (ad) => {
    if (!ad) return;
    setSeenIds((prev) => {
      const next = prev.includes(ad.رقم_الإعلان) ? prev : [...prev, ad.رقم_الإعلان];
      safeStorage.set('aldaqqaq_seen_ads_v1', JSON.stringify(next));
      return next;
    });
    if (gasUrl && sessionTokenRef.current) {
      try {
        const res = await apiPost(gasUrl, {
          action: 'markAnnouncementSeen',
          sessionToken: sessionTokenRef.current,
          announcementId: ad.رقم_الإعلان,
        });
        if (handleParentAuthFailure(res)) return;
      } catch {}
    }
    showToast('تم تأكيد مشاهدة الإعلان وإشعار الإدارة ✓');
  }, [gasUrl, portalData, showToast]);

  // منبّه الدوام التلقائي قبل 30 دقيقة + جدولة منبّهات أندرويد بالخلفية (تعمل حتى والتطبيق مغلق!)
  useEffect(() => {
    if (!portalData?.student) return;
    const st = portalData.student;
    const daysStr = st.أيام_الدوام || portalData.halaqa?.أيام_الدوام || 'الأحد,الثلاثاء,الخميس';
    const rawTimeStr = st.وقت_الدوام || portalData.halaqa?.وقت_الدوام || '16:00';
    scheduleUpcomingClassAlarms(daysStr, rawTimeStr, st.الاسم_الكامل, portalData.السبر_القادم || []);

    const checkSchedule = () => {
      const schedMap = parseFlexibleSchedule(daysStr, rawTimeStr);
      const daysMap = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
      const todayAr = daysMap[new Date().getDay()];
      const todaySlots = schedMap[todayAr] || [];
      const now = new Date();
      todaySlots.forEach((slot) => {
        const clk = resolveSlotClock(slot);
        if (!clk) return;
        const diffMin = (clk.hh * 60 + clk.mm) - (now.getHours() * 60 + now.getMinutes());
        const key = `aldaqqaq_ring_${todayStr()}_${slot}`;
        if (diffMin > 0 && diffMin <= 30 && !safeStorage.get(key)) {
          safeStorage.set(key, '1');
          playReminderChime();
          setRingingBanner(`🔔 تذكير الدوام: موعدك اليوم (${slot}) — بقي ${diffMin} دقيقة`);
          fireMobileNotification('موعد حلقة جامع الدقاق 🔔', `بقي ${diffMin} دقيقة على موعد اليوم (${slot})`);
        }
      });
    };
    checkSchedule();
    const iv = setInterval(checkSchedule, 60000);
    return () => clearInterval(iv);
  }, [portalData]);

  const handleLogin = async (studentId, pin) => {
    setLoading(true);
    try {
      if (gasUrl) {
        const res = await apiPost(gasUrl, { action: 'loginParent', studentId, pin });
        if (!res.success || !res.student || !res.sessionToken) return { ok: false, error: res.error || 'رقم الطالب أو رمز ولي الأمر غير صحيح' };
        const clean = sanitizePortalForCache(res);
        sessionTokenRef.current = res.sessionToken;
        setSessionToken(res.sessionToken);
        await secureParentTokenStore.set(res.sessionToken);
        setPortalData(clean);
        safeStorage.set(PARENT_SESSION_KEY, JSON.stringify({ portalData: clean }));
        showToast(`أهلاً بكم في ملف الطالب ${clean.student.الاسم_الكامل}`);
        return { ok: true };
      } else {
        const st = DEMO_STUDENTS.find((s) => s.رقم_الطالب === String(studentId).trim() && s.رمز_ولي_الأمر === String(pin).trim());
        if (!st) return { ok: false, error: 'رقم الطالب أو رمز ولي الأمر غير صحيح' };
        const sid = st.رقم_الطالب;
        setPortalData({
          student: { ...st },
          التسميع_اليومي: DEMO_RECORDS.التسميع_اليومي.filter((t) => t.رقم_الطالب === sid),
          الحضور_والصلوات: DEMO_RECORDS.الحضور_والصلوات.filter((a) => a.المعرف === sid),
          السلوك_الشهري: DEMO_RECORDS.السلوك_الشهري.filter((b) => b.رقم_الطالب === sid),
          الاختبارات_والسبر: DEMO_RECORDS.الاختبارات_والسبر.filter((ex) => ex.رقم_الطالب === sid),
          البرامج_الدعوية: DEMO_RECORDS.البرامج_الدعوية.filter((d) => d.رقم_الطالب === sid),
          الإدارة_المالية: DEMO_RECORDS.الإدارة_المالية.filter((f) => f.رقم_الطالب === sid),
          متجر_الجوائز: DEMO_RECORDS.متجر_الجوائز,
          طلبات_الجوائز: DEMO_RECORDS.طلبات_الجوائز.filter((r) => r.رقم_الطالب === sid),
          الإعلانات: DEMO_RECORDS.الإعلانات,
          السبر_القادم: DEMO_RECORDS.السبر_القادم.filter((s) => s.رقم_الطالب === sid),
        });
        safeStorage.set(PARENT_SESSION_KEY, JSON.stringify({ portalData: { student: { ...st }, التسميع_اليومي: DEMO_RECORDS.التسميع_اليومي.filter((t) => t.رقم_الطالب === sid), الحضور_والصلوات: DEMO_RECORDS.الحضور_والصلوات.filter((a) => a.المعرف === sid), السلوك_الشهري: DEMO_RECORDS.السلوك_الشهري.filter((b) => b.رقم_الطالب === sid), الاختبارات_والسبر: DEMO_RECORDS.الاختبارات_والسبر.filter((ex) => ex.رقم_الطالب === sid), البرامج_الدعوية: DEMO_RECORDS.البرامج_الدعوية.filter((d) => d.رقم_الطالب === sid), الإدارة_المالية: DEMO_RECORDS.الإدارة_المالية.filter((f) => f.رقم_الطالب === sid), متجر_الجوائز: DEMO_RECORDS.متجر_الجوائز, طلبات_الجوائز: DEMO_RECORDS.طلبات_الجوائز.filter((r) => r.رقم_الطالب === sid), الإعلانات: DEMO_RECORDS.الإعلانات, السبر_القادم: DEMO_RECORDS.السبر_القادم.filter((s) => s.رقم_الطالب === sid) } }));
        showToast(`أهلاً بكم في ملف الطالب ${st.الاسم_الكامل}`);
        return { ok: true };
      }
    } catch {
      const st = DEMO_STUDENTS.find((s) => s.رقم_الطالب === String(studentId).trim() && s.رمز_ولي_الأمر === String(pin).trim());
      if (st) {
        const sid = st.رقم_الطالب;
        const demoPayload = {
          student: { ...st },
          التسميع_اليومي: DEMO_RECORDS.التسميع_اليومي.filter((t) => t.رقم_الطالب === sid),
          الحضور_والصلوات: DEMO_RECORDS.الحضور_والصلوات.filter((a) => a.المعرف === sid),
          السلوك_الشهري: DEMO_RECORDS.السلوك_الشهري.filter((b) => b.رقم_الطالب === sid),
          الاختبارات_والسبر: DEMO_RECORDS.الاختبارات_والسبر.filter((ex) => ex.رقم_الطالب === sid),
          البرامج_الدعوية: DEMO_RECORDS.البرامج_الدعوية.filter((d) => d.رقم_الطالب === sid),
          الإدارة_المالية: DEMO_RECORDS.الإدارة_المالية.filter((f) => f.رقم_الطالب === sid),
          متجر_الجوائز: DEMO_RECORDS.متجر_الجوائز,
          طلبات_الجوائز: DEMO_RECORDS.طلبات_الجوائز.filter((r) => r.رقم_الطالب === sid),
          الإعلانات: DEMO_RECORDS.الإعلانات,
          السبر_القادم: DEMO_RECORDS.السبر_القادم.filter((s) => s.رقم_الطالب === sid),
        };
        setPortalData(demoPayload);
        safeStorage.set(PARENT_SESSION_KEY, JSON.stringify({ portalData: demoPayload }));
        showToast(`تم الدخول بوضع المعاينة — أهلاً بملف ${st.الاسم_الكامل}`);
        return { ok: true };
      }
      return { ok: false, error: 'تعذّر الاتصال بالخادم أو البيانات غير صحيحة' };
    } finally {
      setLoading(false);
    }
  };



  const handleParentLogout = useCallback(async () => {
    const tok = sessionTokenRef.current;
    if (gasUrl && tok) {
      try { await apiPost(gasUrl, { action: 'logout', sessionToken: tok }); } catch {}
    }
    await clearParentSession('');
    showToast('تم تسجيل الخروج وإبطال الجلسة بنجاح');
  }, [gasUrl, clearParentSession, showToast]);

  const handleChangeParentPin = useCallback(async (currentPin, newPin) => {
    if (!gasUrl || !sessionTokenRef.current) return { ok: false, error: 'يتطلب الاتصال بالخادم لتغيير الرمز' };
    try {
      const res = await apiPost(gasUrl, { action: 'changeParentPin', sessionToken: sessionTokenRef.current, currentPin, newPin });
      if (handleParentAuthFailure(res)) return { ok: false, error: res.error };
      if (!res.success) return { ok: false, error: res.error || 'تعذّر تغيير الرمز' };
      await clearParentSession('تم تحديث رمز ولي الأمر وإبطال الجلسات القديمة — يرجى الدخول بالرمز الجديد');
      return { ok: true };
    } catch {
      return { ok: false, error: 'تعذّر الاتصال بالخادم' };
    }
  }, [gasUrl, handleParentAuthFailure, showToast]);

  const redeemReward = async (reward) => {
    if (!portalData) return;
    const cost = Number(reward.تكلفة_النقاط) || 0;
    const curPts = Number(portalData.student.رصيد_النقاط) || 0;
    if (curPts < cost) { showToast('رصيد النقاط لا يكفي لهذه الجائزة', 'error'); return; }
    if (gasUrl && sessionTokenRef.current) {
      try {
        const res = await apiPost(gasUrl, {
          action: 'redeemReward',
          sessionToken: sessionTokenRef.current,
          rewardId: reward.رقم_الجائزة,
          operationId: genId('op'),
        });
        if (handleParentAuthFailure(res)) return;
        if (!res.success) { showToast(res.error || 'تعذّر استبدال الجائزة', 'error'); return; }
        const nextPts = typeof res.newPoints === 'number' ? res.newPoints : Math.max(0, curPts - cost);
        setPortalData((p) => {
          const updated = {
            ...p,
            student: { ...p.student, رصيد_النقاط: nextPts },
            طلبات_الجوائز: [...(p.طلبات_الجوائز || []), res.order || { رقم_الطلب: genId('طلب'), التاريخ: todayStr(), رقم_الطالب: p.student.رقم_الطالب, رقم_الجائزة: reward.رقم_الجائزة, النقاط_المخصومة: cost, حالة_التسليم: 'قيد التسليم' }],
          };
          safeStorage.set(PARENT_SESSION_KEY, JSON.stringify({ portalData: sanitizePortalForCache(updated) }));
          return updated;
        });
        showToast(`تم طلب «${reward.اسم_الجائزة}» وخصم ${cost} نقطة ✓`);
      } catch (err) { showToast(`تعذّر الإرسال السحابي: ${err.message}`, 'error'); }
    } else {
      const order = { رقم_الطلب: genId('طلب'), التاريخ: todayStr(), رقم_الطالب: portalData.student.رقم_الطالب, رقم_الجائزة: reward.رقم_الجائزة, النقاط_المخصومة: cost, حالة_التسليم: 'قيد التسليم' };
      setPortalData((p) => ({ ...p, student: { ...p.student, رصيد_النقاط: curPts - cost }, طلبات_الجوائز: [...(p.طلبات_الجوائز || []), order] }));
      showToast(`تم تقديم طلب «${reward.اسم_الجائزة}» بنجاح!`);
    }
  };

  const sendFeedback = async (senderName, subject, message) => {
    if (!portalData) return;
    const rec = { رقم_الرسالة: genId('رسالة'), التاريخ: todayStr(), صفة_المرسل: 'ولي أمر', اسم_المرسل: senderName, رقم_الطالب: portalData.student.رقم_الطالب, الموضوع: subject, نص_الرسالة: message, حالة_الرد: 'جديدة' };
    if (gasUrl && sessionTokenRef.current) {
      try {
        const res = await apiPost(gasUrl, { action: 'appendRow', sessionToken: sessionTokenRef.current, sheet: 'الملاحظات_والاقتراحات', record: rec });
        if (handleParentAuthFailure(res)) return;
        if (!res.success) { showToast(res.error || 'تعذّر إرسال الرسالة', 'error'); return; }
        showToast('تم إرسال رسالتك لإدارة جامع الدقاق');
      } catch (err) { showToast(`تعذّر الإرسال: ${err.message}`, 'error'); }
    } else showToast('تم استلام رسالتك بنجاح!');
  };

  if (!portalData) {
    return (
      <div dir="rtl" className="daqqaq-root daqqaq-pattern min-h-screen text-[#694926]">
        <style>{BRAND_STYLES}</style>
        <ParentLoginScreen onLogin={handleLogin} loading={loading} gasUrl={gasUrl} />
      {toast && <ToastBanner toast={toast} />}
      </div>
    );
  }

  const st = portalData.student;
  const NAV = [
    { id: 'home', label: 'الإنجاز', icon: Home },
    { id: 'leaderboard', label: 'الترتيب', icon: Trophy },
    { id: 'tasmee', label: 'التسميع', icon: BookOpen },
    { id: 'exams', label: 'الاختبارات', icon: Award },
    { id: 'library', label: 'المكتبة', icon: Headphones },
    { id: 'store', label: 'المتجر', icon: Gift },
    { id: 'finance', label: 'التواصل', icon: MessageSquare },
    { id: 'settings', label: 'الإعدادات', icon: Settings },
  ];

  return (
    <div dir="rtl" className={`daqqaq-root daqqaq-pattern min-h-screen pb-24 text-[#694926] transition-colors duration-300 ${themeMode === "burgundy" ? "daqqaq-night" : ""}`}>
      <style>{BRAND_STYLES}</style>

      <header style={{ background: `linear-gradient(135deg, ${BRAND.burgundy}, ${BRAND.burgundyDark})`, color: BRAND.cream }} className="sticky top-0 z-30 shadow-md">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <img src={LOGO_CREAM} alt="شعار جامع الدقاق" className="w-10 h-10 object-contain shrink-0" />
            <div className="min-w-0">
              <h1 className="daqqaq-display font-bold text-base leading-tight truncate">جامع الدقاق</h1>
              <p className="text-[11px] text-[#D8C5A6] truncate">{st.الاسم_الكامل} • {st.معرف_الحلقة}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span title={isOnline ? 'متصل بالإنترنت' : 'بدون إنترنت (ملفات PDF المحملة تعمل أوفلاين)'} className={`px-2 py-1 rounded-xl text-[10px] font-bold flex items-center gap-1 ${isOnline ? 'bg-emerald-500/20 text-emerald-100' : 'bg-amber-400/25 text-amber-100'}`}>
              <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-400' : 'bg-amber-300'}`} />
              <span className="hidden sm:inline">{isOnline ? 'متصل' : 'أوفلاين'}</span>
            </span>
            <button onClick={() => sessionTokenRef.current && gasUrl ? silentRefreshParent(false).then(() => showToast('تم تحديث البيانات من الخادم ✓')) : showToast('البيانات محدثة')} title="تحديث الشاشة" className="p-2 rounded-xl bg-white/15 hover:bg-white/25 transition">
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      <main key={activeTab} className="tab-animate max-w-3xl mx-auto p-4 space-y-5">
        <AppUpdateBanner updateInfo={updateInfo} onDismiss={() => setUpdateInfo(null)} />
        {activeTab === 'home' && (
          <AchievementView
            student={st}
            halaqa={portalData.halaqa || null}
            onOpenQr={() => setShowQrModal(true)}
            tasmee={portalData.التسميع_اليومي || []}
            attendance={portalData.الحضور_والصلوات || []}
            behavior={portalData.السلوك_الشهري || []}
            announcements={portalData.الإعلانات || []}
            seenIds={seenIds}
            onMarkAdSeen={markAdSeen}
            ringingBanner={ringingBanner}
            onDismissRing={() => setRingingBanner(null)}
            upcomingSabr={portalData.السبر_القادم || []}
            notifEnabled={notifEnabled}
            onEnableNotif={async () => {
              const ok = await requestMobileNotificationPermission();
              setNotifEnabled(true);
              if (portalData?.student) await scheduleUpcomingClassAlarms(portalData.student.أيام_الدوام || portalData.halaqa?.أيام_الدوام, portalData.student.وقت_الدوام || portalData.halaqa?.وقت_الدوام, portalData.student.الاسم_الكامل, portalData.السبر_القادم || []);
              await fireMobileNotification('تم تفعيل تنبيهات جامع الدقاق 🔔', 'ستصلك الإعلانات وتذكير الدوام قبل نصف ساعة بصوت ورنين مثل واتساب');
              showToast(ok ? 'تم تفعيل إشعارات الموبايل بنجاح 🔔 (يمكنك التحكم بها من إعدادات الهاتف)' : 'تم إرسال إشعار تجريبي — اسمح بالإشعارات من إعدادات الموبايل');
            }}
            onNavigate={setActiveTab}
          />
        )}
        {activeTab === 'leaderboard' && <StudentLeaderboardView board={portalData.الترتيب_العام} student={st} halaqaName={portalData.halaqa?.اسم_الحلقة || st.معرف_الحلقة} />}
        {activeTab === 'tasmee' && <TasmeeHistoryView tasmee={portalData.التسميع_اليومي || []} />}
        {activeTab === 'exams' && (
          <ExamsAttendanceView
            exams={portalData.الاختبارات_والسبر || []}
            attendance={portalData.الحضور_والصلوات || []}
            behavior={portalData.السلوك_الشهري || []}
            dawa={portalData.البرامج_الدعوية || []}
          />
        )}
        {activeTab === 'library' && (
          <div className="space-y-6">
            <MosqueLibraryTab docs={portalData.مكتبة_المسجد || []} canUpload={false} showToast={showToast} />
            <WhispersAndLibraryView tasmee={portalData.التسميع_اليومي || []} />
          </div>
        )}
        {activeTab === 'settings' && (
          <StudentSettingsView
            student={st}
            halaqaLabel={portalData.halaqa?.اسم_الحلقة || st.معرف_الحلقة}
            themeMode={themeMode}
            onToggleTheme={toggleTheme}
            onOpenQr={() => setShowQrModal(true)}
            onTestRing={async () => {
              await requestMobileNotificationPermission();
              await fireMobileNotification('تجربة إشعار جامع الدقاق 🔔', 'تذكير: موعد حلقتك اليوم بعد نصف ساعة — بارك الله فيك');
              showToast('🔔 تم إرسال إشعار صوتي تجريبي إلى شريط إشعارات الموبايل');
            }}
            onChangePin={handleChangeParentPin}
            onLogout={handleParentLogout}
            onCheckUpdate={handleManualUpdateCheck}
          />
        )}
        {activeTab === 'store' && <StoreView student={st} rewards={portalData.متجر_الجوائز || []} orders={portalData.طلبات_الجوائز || []} onRedeem={redeemReward} />}
        {activeTab === 'finance' && (
          <FinanceAndContactView
            finance={portalData.الإدارة_المالية || []}
            announcements={portalData.الإعلانات || []}
            student={st}
            onSend={sendFeedback}
          />
        )}
      </main>

      <nav className="fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-[#B69A6E]/40 shadow-lg">
        <div className="max-w-3xl mx-auto grid grid-cols-8 gap-0.5 px-1 py-2">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={active ? { color: BRAND.burgundy, backgroundColor: BRAND.cream } : {}}
                className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition ${active ? 'font-extrabold shadow-xs' : 'text-[#694926]/70'}`}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span className="text-[10px] truncate max-w-full">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {showQrModal && <StudentQrPdfModal student={st} halaqaLabel={portalData.halaqa?.اسم_الحلقة || st.معرف_الحلقة} onClose={() => setShowQrModal(false)} />}
      {toast && <ToastBanner toast={toast} />}
    </div>
  );
}

// ============================================================================
// شاشة الدخول بالهوية البصرية الرسمية
// ============================================================================
function ParentLoginScreen({ onLogin, loading, gasUrl }) {
  const [studentId, setStudentId] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await onLogin(studentId, pin);
    if (!res.ok) setError(res.error);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/95 rounded-3xl shadow-2xl border border-[#B69A6E]/45 overflow-hidden tab-animate">
        <div style={{ background: `linear-gradient(135deg, ${BRAND.burgundy}, ${BRAND.burgundyDark})`, color: BRAND.cream }} className="p-7 text-center">
          <div className="flex justify-center mb-3">
            <div className="p-2.5 rounded-2xl bg-white/10 border border-[#D8C5A6]/40">
              <img src={LOGO_CREAM} alt="شعار جامع الدقاق" className="w-16 h-16 object-contain" />
            </div>
          </div>
          <h1 className="daqqaq-display text-2xl font-bold">جامع الدقاق — دمشق</h1>
          <p className="text-xs text-[#D8C5A6] mt-1">تطبيق الطالب وولي الأمر لمتابعة الحلقات القرآنية</p>
        </div>

        <form onSubmit={submit} className="p-6 space-y-4">
          {error && <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2"><AlertCircle className="w-4 h-4" />{error}</div>}
          <div>
            <label className="block text-xs font-bold mb-1">رقم الطالب</label>
            <input value={studentId} onChange={(e) => setStudentId(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-[#B69A6E]/50 bg-[#F9F2E6]/50 text-sm" required />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">رمز ولي الأمر (PIN)</label>
            <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-[#B69A6E]/50 bg-[#F9F2E6]/50 text-sm tracking-widest" required />
          </div>
          <button type="submit" disabled={loading} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="w-full py-3 rounded-xl font-bold text-sm shadow-md">
            {loading ? 'جارٍ الدخول...' : 'فتح ملف الطالب'}
          </button>


        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 1. شاشة الإنجاز الرئيسية (مطابقة لصفحة 16 في إحكام + برامج جامع الدقاق)
// ============================================================================
function AchievementView({ student, halaqa, onOpenQr, tasmee, attendance, behavior = [], announcements, seenIds, onMarkAdSeen, ringingBanner, onDismissRing, upcomingSabr, notifEnabled, onEnableNotif, onNavigate }) {
  const [absenceModal, setAbsenceModal] = useState(null);
  const calcDaysLeft = (dateStr) => {
    if (!dateStr) return null;
    const now = new Date(); now.setHours(0, 0, 0, 0);
    const target = new Date(dateStr + 'T00:00:00');
    return Math.ceil((target - now) / (1000 * 60 * 60 * 24));
  };
  const ajza = Number(student.الأجزاء_المحفوظة) || 0;
  const pct = Math.min(100, Math.round((ajza / 30) * 100));
  const hifzPages = tasmee.filter((t) => String(t.التصنيف).includes('حفظ')).reduce((s, t) => s + (Number(t.عدد_الصفحات) || 0), 0);
  const revPages = tasmee.filter((t) => String(t.التصنيف).includes('مراجعة')).reduce((s, t) => s + (Number(t.عدد_الصفحات) || 0), 0);
  const hadithCount = tasmee.filter((t) => String(t.التصنيف).includes('حديث')).length;
  const fajrCount = attendance.filter((a) => String(a.صلوات_الجماعة || '').includes('الفجر')).length;
  const lastPrep = tasmee.length ? tasmee[tasmee.length - 1].تحضير_الدرس_القادم : '';

  const scheduleDaysStr = student.أيام_الدوام || halaqa?.أيام_الدوام || 'الأحد,الثلاثاء,الخميس';
  const rawScheduleTime = student.وقت_الدوام || halaqa?.وقت_الدوام || '16:00';
  const scheduleMap = parseFlexibleSchedule(scheduleDaysStr, rawScheduleTime);
  const scheduleTime = Object.keys(scheduleMap).length > 0
    ? (scheduleMap[AR_WEEK_DAYS.find((d) => d === ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'][new Date().getDay()])] || Object.values(scheduleMap)[0] || []).join(' • ')
    : (cleanTimeLabel(rawScheduleTime) || '16:00');
  const lastPresenceTime = cleanTimeLabel(student.آخر_تحديث_تواجد);
  const unreadAds = announcements.filter((ad) => !seenIds.includes(ad.رقم_الإعلان) && !String(ad.المشاهدات || '').includes(student.رقم_الطالب + ':'));
  const readAds = announcements.filter((ad) => !unreadAds.some((u) => u.رقم_الإعلان === ad.رقم_الإعلان));
  const scheduleDays = Object.keys(scheduleMap).length > 0 ? Object.keys(scheduleMap) : String(scheduleDaysStr).split(',').map((d) => d.trim()).filter(Boolean);
  const WEEK_DAYS = [
    { name: 'السبت', jsDay: 6 }, { name: 'الأحد', jsDay: 0 }, { name: 'الاثنين', jsDay: 1 },
    { name: 'الثلاثاء', jsDay: 2 }, { name: 'الأربعاء', jsDay: 3 }, { name: 'الخميس', jsDay: 4 }, { name: 'الجمعة', jsDay: 5 },
  ];
  const todayJs = new Date().getDay();
  const todayArabic = WEEK_DAYS.find((d) => d.jsDay === todayJs)?.name || 'الأحد';
  const hasClassToday = scheduleDays.includes(todayArabic);
  const todayAtt = attendance.find((a) => a.التاريخ === todayStr());
  const inMosque = student.حالة_التواجد === 'في المسجد';

  return (
    <div className="space-y-4">
      {ringingBanner && (
        <div className="bg-amber-50 border-2 border-amber-500 rounded-3xl p-4 shadow-lg flex items-center justify-between gap-3 tab-animate">
          <div className="flex items-center gap-2.5 text-xs font-extrabold text-amber-950">
            <Bell className="w-5 h-5 text-amber-700 animate-bounce shrink-0" />
            <span>{ringingBanner}</span>
          </div>
          <button onClick={onDismissRing} className="px-3 py-1 rounded-xl bg-amber-600 text-white text-xs font-bold shrink-0">حسناً</button>
        </div>
      )}

      {unreadAds.length > 0 && (
        <div className="space-y-2.5">
          {unreadAds.slice().reverse().map((ad) => (
            <div key={ad.رقم_الإعلان} style={{ borderColor: BRAND.burgundy }} className="bg-white rounded-3xl border-2 p-4 shadow-md space-y-2.5 tab-animate">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-red-100 text-red-800">
                  <Megaphone className="w-3.5 h-3.5" /> إعلان جديد من الإدارة
                </span>
                <span className="text-[10px] font-bold opacity-70">{ad.تاريخ_الفعالية || ad.التاريخ}</span>
              </div>
              <div className="font-extrabold text-sm text-[#81383C]">{ad.العنوان}</div>
              <p className="text-xs leading-relaxed opacity-90">{ad.نص_الإعلان}</p>
              <button
                onClick={() => onMarkAdSeen(ad)}
                style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }}
                className="w-full py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-sm hover:opacity-95 transition"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>تمت المشاهدة / موافق</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* شريط التواجد الحي بالمسجد + ملخص اليوم السريع + المسار الأسبوعي للدوام */}
      <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/45 p-4 shadow-sm space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-extrabold ${inMosque ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
            <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${inMosque ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
            <span>{inMosque ? 'متواجد في المسجد الآن' : 'خارج المسجد حالياً'}</span>
            {lastPresenceTime && <span className="text-[10px] opacity-75">({lastPresenceTime})</span>}
          </div>
          <button onClick={onOpenQr} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-3 py-1.5 rounded-xl text-[11px] font-bold shadow-xs">
            بطاقة QR / PDF
          </button>
        </div>

        {/* ملخص اليوم + تذكير قبل ساعة */}
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className="p-2.5 rounded-2xl bg-[#F9F2E6]/80 border border-[#B69A6E]/35">
            <div className="opacity-75">دوام اليوم ({todayArabic}):</div>
            <div className="font-extrabold text-[#81383C] mt-0.5">{hasClassToday ? `يوجد دوام الساعة ${scheduleTime}` : 'لا يوجد دوام اليوم (إجازة)'}</div>
          </div>
          <div className="p-2.5 rounded-2xl bg-[#F9F2E6]/80 border border-[#B69A6E]/35">
            <div className="opacity-75">حالة الحضور اليوم:</div>
            <div className="font-extrabold text-[#694926] mt-0.5">{todayAtt ? todayAtt.حالة_الحضور : (inMosque ? 'حاضر بالمسجد' : hasClassToday ? 'يرن تنبيه قبل نصف ساعة 🔔' : '—')}</div>
          </div>
        </div>

        {/* المسار الأسبوعي التفاعلي لأيام الدوام (يتجدد تلقائياً كل أسبوع) */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[10px] font-bold text-[#694926]/80">
            <span>المسار الأسبوعي للدوام (يتجدد كل أسبوع)</span>
            <span>اليوم/الموعد: {scheduleTime}</span>
          </div>
          {Object.keys(scheduleMap).length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {AR_WEEK_DAYS.filter((d) => scheduleMap[d]?.length).map((d) => (
                <span key={d} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#F9F2E6] border border-[#B69A6E]/45 text-[10px] font-bold text-[#694926]">
                  <strong className="text-[#81383C]">{d}:</strong> {scheduleMap[d].join(' + ')}
                </span>
              ))}
            </div>
          )}
          <div className="grid grid-cols-7 gap-1">
            {WEEK_DAYS.map((d, idx) => {
              const isScheduled = scheduleDays.includes(d.name);
              const isToday = d.name === todayArabic;
              const rec = attendance.find((a) => {
                const dt = new Date(a.التاريخ + 'T00:00:00');
                return dt.getDay() === d.jsDay;
              });
              const status = !isScheduled ? 'off' : rec?.حالة_الحضور === 'غائب' ? 'absent' : (rec?.حالة_الحضور === 'حاضر' || rec?.حالة_الحضور === 'متأخر' || (isToday && inMosque)) ? 'present' : 'upcoming';
              return (
                <button
                  key={d.name}
                  type="button"
                  onClick={() => status === 'absent' && setAbsenceModal({ day: d.name, reason: rec?.السبب || 'غياب بدون سبب مسجل' })}
                  className={`flex flex-col items-center py-2 px-1 rounded-2xl border text-[10px] font-bold transition ${
                    status === 'present' ? 'bg-emerald-50 border-emerald-300 text-emerald-800' :
                    status === 'absent' ? 'bg-red-50 border-red-300 text-red-700 cursor-pointer' :
                    isToday && isScheduled ? 'bg-[#81383C] border-[#81383C] text-[#F9F2E6]' :
                    isScheduled ? 'bg-[#F9F2E6] border-[#B69A6E]/50 text-[#694926]' :
                    'bg-gray-50 border-gray-200 text-gray-400 opacity-65'
                  }`}
                >
                  <span className="truncate">{d.name.replace('ال', '')}</span>
                  <span className={`w-4 h-4 mt-1 rounded-full flex items-center justify-center text-[10px] font-extrabold ${
                    status === 'present' ? 'bg-emerald-600 text-white' :
                    status === 'absent' ? 'bg-red-600 text-white' :
                    isScheduled ? 'bg-[#B69A6E]/35 text-[#81383C]' : 'bg-gray-200'
                  }`}>
                    {status === 'present' ? '✓' : status === 'absent' ? '!' : isScheduled ? '•' : ''}
                  </span>
                </button>
              );
            })}
          </div>
          {absenceModal && (
            <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-[11px] flex items-center justify-between">
              <span><strong>سبب غياب يوم {absenceModal.day}:</strong> {absenceModal.reason}</span>
              <button onClick={() => setAbsenceModal(null)} className="font-bold px-2">×</button>
            </div>
          )}
        </div>
      </div>

      <div style={{ background: `linear-gradient(135deg, ${BRAND.burgundy}, ${BRAND.brown})`, color: BRAND.cream }} className="rounded-3xl p-5 shadow-lg space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[11px] text-[#D8C5A6]">{student.معرف_الحلقة}</div>
            <h2 className="daqqaq-display text-2xl font-bold mt-0.5">{student.الاسم_الكامل}</h2>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {student.إمام_الدقاق === 'نعم' && <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-bold flex items-center gap-1"><Star className="w-3 h-3 text-[#D8C5A6]" /> إمام الدقاق</span>}
              {student.أسد_منابر === 'نعم' && <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-bold flex items-center gap-1"><Mic className="w-3 h-3 text-[#D8C5A6]" /> أسد منابر</span>}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 shrink-0">
            <div style={{ backgroundColor: BRAND.cream, color: BRAND.burgundy }} className="px-3.5 py-2 rounded-2xl text-center shadow-sm">
              <div className="text-[10px] font-bold opacity-80">🏆 نقاط التقدم</div>
              <div className="text-xl font-extrabold">{student.نقاط_التقدم !== undefined && student.نقاط_التقدم !== '' ? student.نقاط_التقدم : (student.رصيد_النقاط || 0)}</div>
            </div>
            <div className="px-3.5 py-2 rounded-2xl text-center shadow-sm bg-emerald-50 text-emerald-900 border border-emerald-200">
              <div className="text-[10px] font-bold opacity-85">🛒 رصيد الشراء</div>
              <div className="text-xl font-extrabold">{student.رصيد_النقاط || 0}</div>
            </div>
          </div>
        </div>

        <div className="bg-black/20 rounded-2xl p-3.5 space-y-2">
          <div className="flex justify-between text-xs font-bold"><span>رحلة ختم القرآن الكريم</span><span>{ajza} / 30 جزءاً ({pct}%)</span></div>
          <div className="h-2.5 bg-white/20 rounded-full overflow-hidden"><div style={{ width: `${pct}%`, backgroundColor: BRAND.gold }} className="h-full rounded-full transition-all duration-500" /></div>
        </div>
      </div>

      {/* إشعارات ثابتة تحت الإنجاز: التجهيز المطلوب للسبر القادم والعدّاد التنازلي للأيام */}
      {upcomingSabr.length > 0 && (
        <div className="space-y-2.5">
          {upcomingSabr.map((sb) => {
            const days = calcDaysLeft(sb.تاريخ_السبر);
            const urgent = days !== null && days <= 3;
            return (
              <div
                key={sb.رقم_الموعد}
                style={{ borderColor: urgent ? '#B91C1C' : BRAND.burgundy }}
                className="bg-white rounded-3xl border-2 p-4 shadow-md space-y-2.5 relative overflow-hidden"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div style={{ backgroundColor: urgent ? '#FEE2E2' : '#F9F2E6', color: urgent ? '#991B1B' : BRAND.burgundy }} className="p-2 rounded-xl shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-[#B69A6E]">إشعار ثابت — السبر القادم</div>
                      <h3 className="font-extrabold text-sm text-[#81383C]">{sb.عنوان_السبر}</h3>
                    </div>
                  </div>
                  <div
                    style={{ backgroundColor: urgent ? '#B91C1C' : BRAND.burgundy, color: BRAND.cream }}
                    className="px-3 py-1.5 rounded-2xl text-center shrink-0 shadow-xs"
                  >
                    <div className="text-xs font-extrabold leading-tight">
                      {days === null ? sb.تاريخ_السبر : days > 1 ? `بقي ${days} أيام` : days === 1 ? 'غداً الموعد!' : days === 0 ? 'اليوم السبر!' : 'موعد سابق'}
                    </div>
                    <div className="text-[9px] opacity-85">{sb.تاريخ_السبر}</div>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#F9F2E6] border border-[#B69A6E]/40 text-xs">
                  <span className="font-extrabold text-[#81383C] block mb-0.5">المطلوب تجهيزه للسبر:</span>
                  <span className="text-[#694926] leading-relaxed">{sb.المطلوب_تجهيزه}</span>
                </div>

                {sb.ملاحظات && (
                  <div className="text-[11px] text-[#694926]/80 flex items-center gap-1.5">
                    <Bell className="w-3.5 h-3.5 text-[#B69A6E] shrink-0" />
                    <span>{sb.ملاحظات}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* بطاقة تفعيل التنبيهات (ميزة إحكام) */}
      {!notifEnabled && (
        <div className="bg-white/95 rounded-2xl border border-[#B69A6E]/45 p-4 flex items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#F9F2E6] text-[#81383C]"><Bell className="w-5 h-5" /></div>
            <div>
              <div className="font-extrabold text-xs text-[#81383C]">فعّل التنبيهات على هاتفك</div>
              <div className="text-[11px] opacity-75">إشعار فوري عند تسجيل تسميع جديد أو غياب أو اختبار</div>
            </div>
          </div>
          <button onClick={onEnableNotif} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-3.5 py-2 rounded-xl text-xs font-bold shrink-0">تفعيل</button>
        </div>
      )}

      {/* حصيلة الإنجاز (شبكة 4 بطاقات مثل إحكام) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <MetricBox label="الحفظ الجديد" value={`${hifzPages} ص`} icon={BookOpen} />
        <MetricBox label="المراجعة" value={`${revPages} ص`} icon={RefreshCw} />
        <MetricBox label="الحديث الشريف" value={`${hadithCount} جلسة`} icon={Sparkles} />
        <MetricBox label="صلاة الفجر" value={`${fajrCount} مرة`} icon={Clock} />
      </div>

      {/* رادار المراجعة وتنبيه النسيان (إذا مرّ أكثر من 14 يوماً دون مراجعة) */}
      {(() => {
        if (ajza < 1) return null;
        const revs = (tasmee || [])
          .filter((t) => String(t.التصنيف || '').includes('مراجعة'))
          .sort((a, b) => String(b.التاريخ || '').localeCompare(String(a.التاريخ || '')));
        let daysSince = 99;
        if (revs.length > 0) {
          const ts = new Date(revs[0].التاريخ).getTime();
          daysSince = isNaN(ts) ? 0 : Math.floor((Date.now() - ts) / 86400000);
        }
        if (daysSince < 14) return null;
        return (
          <div className="bg-amber-50 rounded-2xl border-2 border-amber-300 p-4 flex items-start gap-3 shadow-xs">
            <div className="p-2 rounded-xl bg-amber-100 text-amber-800 shrink-0"><Bell className="w-5 h-5" /></div>
            <div className="text-xs space-y-0.5">
              <div className="font-extrabold text-[#81383C]">رادار المراجعة وتثبيت المحفوظ</div>
              <p className="text-[#694926] leading-relaxed">
                {daysSince >= 99
                  ? `لديك ${ajza} جزء محفوظ ولم تُسجّل مراجعة قريبة بعد — خصّص اليوم ورداً لمراجعة محفوظك حتى يثبت بإذن الله.`
                  : `مرّ ${daysSince} يوماً على آخر مراجعة مسجّلة — خصّص اليوم ورداً لتثبيت أجزائك المحفوظة (${ajza} جزء).`}
              </p>
            </div>
          </div>
        );
      })()}

      {/* أوسمة وشارات الإنجاز التحفيزية */}
      {(() => {
        const att = attendance || [];
        const tas = tasmee || [];
        const beh = behavior || [];
        const presentCnt = att.filter((a) => a.حالة_الحضور === 'حاضر' || a.حالة_الحضور === 'متأخر').length;
        const attRate = att.length ? Math.round((presentCnt / att.length) * 100) : 0;
        const avgSc = tas.length ? Math.round(tas.reduce((s, t) => s + (Number(t.الدرجة) || 0), 0) / tas.length) : 0;
        const avgBeh = beh.length ? Math.round(beh.reduce((s, b) => s + ((Number(b.أخلاق_الجامع) || 0) + (Number(b.أخلاق_المنزل) || 0)) / 2, 0) / beh.length) : 0;
        const badges = [
          { id: 'fajr', title: 'وسام الفجر الذهبي', earned: fajrCount >= 5, hint: `${fajrCount}/5 فجر`, color: '#B45309' },
          { id: 'hifz', title: 'وسام الحافظ المتقن', earned: tas.length >= 3 && avgSc >= 92, hint: `متوسط ${avgSc}%`, color: '#81383C' },
          { id: 'att', title: 'وسام المواظبة', earned: presentCnt >= 5 && attRate >= 85, hint: `حضور ${attRate}%`, color: '#047857' },
          { id: 'beh', title: 'وسام الأدب والسمت', earned: avgBeh >= 90, hint: `سلوك ${avgBeh}%`, color: '#6D28D9' },
          { id: 'star', title: 'وسام نجم الدقاق', earned: Number(student.رصيد_النقاط || 0) >= 150, hint: `${student.رصيد_النقاط || 0}/150 ن`, color: '#B69A6E' },
        ];
        const earnedCount = badges.filter((b) => b.earned).length;
        return (
          <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div className="font-extrabold text-xs text-[#81383C] flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#B69A6E]" />
                <span>أوسمة الإنجاز التحفيزية</span>
              </div>
              <span className="text-[11px] font-bold text-[#694926]">{earnedCount} / {badges.length} مكتسبة</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {badges.map((b) => (
                <div
                  key={b.id}
                  style={b.earned ? { backgroundColor: b.color, color: '#F9F2E6' } : {}}
                  className={`p-2.5 rounded-2xl border text-center transition ${b.earned ? 'border-transparent shadow-sm' : 'bg-[#F9F2E6]/50 border-[#B69A6E]/30 opacity-65'}`}
                >
                  <div className="text-xs font-extrabold">{b.earned ? '★ ' : '🔒 '}{b.title}</div>
                  <div className={`text-[10px] mt-0.5 ${b.earned ? 'text-[#F9F2E6]/90' : 'opacity-75'}`}>{b.hint}</div>
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {/* مقاطع التحضير للدرس القادم */}
      {lastPrep && (
        <div className="bg-white/95 rounded-2xl border-r-4 border-[#81383C] p-4 shadow-sm space-y-2">
          <div className="text-xs font-extrabold text-[#81383C]">مقاطع التحضير للدرس القادم</div>
          <div className="flex flex-wrap gap-2">
            {String(lastPrep).split(',').map((p, i) => (
              <span key={i} className="px-3 py-1 rounded-xl bg-[#F9F2E6] border border-[#B69A6E]/45 text-xs font-bold text-[#694926]">{p.trim()}</span>
            ))}
          </div>
        </div>
      )}

      {/* أحدث الإعلانات */}
      <QuranJuzMapCard memorizedCount={student.الأجزاء_المحفوظة || 0} />

      {readAds.length > 0 && (
        <div className="bg-white/95 rounded-2xl border border-[#B69A6E]/40 p-4 space-y-2 shadow-sm">
          <div className="flex justify-between items-center"><h3 className="font-extrabold text-xs text-[#81383C]">الإعلانات المقروءة سابقاً ✓</h3><button onClick={() => onNavigate('finance')} className="text-[11px] font-bold hover:underline">الكل</button></div>
          {readAds.slice().reverse().map((ad) => (
            <div key={ad.رقم_الإعلان} className="p-3 rounded-xl bg-[#F9F2E6]/70 text-xs">
              <div className="font-bold text-[#81383C]">{ad.العنوان}</div>
              <p className="opacity-85 mt-0.5">{ad.نص_الإعلان}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 2. سجل التسميع والمنحنى البياني
// ============================================================================
function TasmeeHistoryView({ tasmee }) {
  const chartData = tasmee.map((t) => ({ date: String(t.التاريخ).slice(5), الدرجة: Number(t.الدرجة) || 0 }));
  return (
    <div className="space-y-4">
      {chartData.length > 0 && (
        <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-4 shadow-sm">
          <h3 className="font-extrabold text-xs text-[#81383C] mb-3">المنحنى البياني للتسميع</h3>
          <div className="relative h-48 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EFE4D2" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: BRAND.brown }} />
                <YAxis domain={[60, 100]} tick={{ fontSize: 11, fill: BRAND.brown }} />
                <Tooltip />
                <Area type="monotone" dataKey="الدرجة" stroke={BRAND.burgundy} fill="#81383C25" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
      <div className="space-y-2.5">
        {tasmee.slice().reverse().map((t) => (
          <div key={t.رقم_السجل} className="bg-white/95 rounded-2xl border border-[#B69A6E]/40 p-4 shadow-sm space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="font-extrabold text-sm text-[#81383C]">{t.السورة_أو_الموضوع}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-extrabold">{t.الدرجة}% • {t.التقدير}</span>
            </div>
            <div className="text-[11px] opacity-75">{t.التاريخ} • {t.التصنيف} • {t.عدد_الصفحات} صفحة</div>
            {t.تحضير_الدرس_القادم && <div className="text-xs font-bold text-[#81383C]">التحضير القادم: {t.تحضير_الدرس_القادم}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 3. الاختبارات وإحصائية الانضباط والسلوك والبرامج الدعوية
// ============================================================================
function ExamsAttendanceView({ exams, attendance, behavior, dawa }) {
  const present = attendance.filter((a) => a.حالة_الحضور === 'حاضر').length;
  const late = attendance.filter((a) => a.حالة_الحضور === 'متأخر').length;
  const absent = attendance.filter((a) => a.حالة_الحضور === 'غائب').length;

  return (
    <div className="space-y-5">
      <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-4 shadow-sm space-y-2">
        <h3 className="font-extrabold text-sm text-[#81383C]">إحصائية الانضباط والحضور</h3>
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-800 font-extrabold">حضور: {present}</div>
          <div className="p-3 rounded-2xl bg-amber-50 text-amber-800 font-extrabold">تأخر: {late}</div>
          <div className="p-3 rounded-2xl bg-red-50 text-red-800 font-extrabold">غياب: {absent}</div>
        </div>
      </div>

      <div className="space-y-2.5">
        <h3 className="font-extrabold text-sm text-[#81383C]">سجل الاختبارات والسبر</h3>
        {exams.map((ex) => (
          <div key={ex.رقم_الاختبار} className="bg-white/95 rounded-2xl border border-[#B69A6E]/40 p-4 flex justify-between items-center shadow-sm">
            <div>
              <div className="font-extrabold text-sm text-[#81383C]">{ex.نوع_الاختبار} — {ex.المادة}</div>
              <div className="text-xs opacity-75">{ex.المقطع_المختبر} • {ex.التاريخ}</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-extrabold text-emerald-700">{ex.الدرجة_المستحقة}/{ex.الدرجة_العظمى}</div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">{ex.النتيجة}</span>
            </div>
          </div>
        ))}
      </div>

      {behavior.length > 0 && (
        <div className="space-y-2.5">
          <h3 className="font-extrabold text-sm text-[#81383C]">تقييم السلوك الشهري (من 10)</h3>
          {behavior.map((b) => (
            <div key={b.رقم_التقييم} className="bg-white/95 rounded-2xl border border-[#B69A6E]/40 p-4 shadow-sm flex justify-between items-center text-xs">
              <div><strong>شهر {b.الشهر}/{b.السنة}</strong> — {b.ملاحظات}</div>
              <div className="flex gap-1.5 font-bold">
                <span className="px-2 py-1 rounded-lg bg-emerald-50 text-emerald-800">الجامع {b.أخلاق_الجامع}/10</span>
                <span className="px-2 py-1 rounded-lg bg-[#F9F2E6] text-[#81383C]">المنزل {b.أخلاق_المنزل}/10</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {dawa.length > 0 && (
        <div className="space-y-2.5">
          <h3 className="font-extrabold text-sm text-[#81383C]">مشاركات أئمة الدقاق وأسود المنابر</h3>
          {dawa.map((d) => (
            <div key={d.رقم_النشاط} className="bg-white/95 rounded-2xl border border-[#B69A6E]/40 p-4 shadow-sm">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#81383C]/10 text-[#81383C] font-bold">{d.نوع_البرنامج}</span>
              <div className="font-bold text-sm mt-1">{d.عنوان_الكلمة_أو_السور}</div>
              <div className="text-[11px] opacity-75">{d.التاريخ} • {d.وقت_الصلاة}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 4. همسات المعلم والمكتبة الصوتية التعليمية (ميزة إحكام)
// ============================================================================
function WhispersAndLibraryView({ tasmee }) {
  const [playingId, setPlayingId] = useState(null);
  const whispers = tasmee.filter((t) => t.ملاحظات_المعلم);

  return (
    <div className="space-y-5">
      <div className="space-y-2.5">
        <h3 className="font-extrabold text-sm text-[#81383C] flex items-center gap-2"><Heart className="w-4 h-4" /> همسات المعلم</h3>
        {whispers.length === 0 ? <div className="bg-white rounded-2xl p-6 text-center text-xs opacity-70">لا توجد ملاحظات مسجلة بعد</div> : whispers.slice().reverse().map((w) => (
          <div key={w.رقم_السجل} className="bg-white/95 rounded-2xl border-r-4 border-[#B69A6E] p-4 shadow-sm space-y-1">
            <div className="flex justify-between text-[11px] font-bold text-[#81383C]"><span>{w.السورة_أو_الموضوع}</span><span>{w.التاريخ}</span></div>
            <p className="text-xs leading-relaxed">«{w.ملاحظات_المعلم}»</p>
          </div>
        ))}
      </div>

      <div className="space-y-2.5">
        <h3 className="font-extrabold text-sm text-[#81383C] flex items-center gap-2"><Headphones className="w-4 h-4" /> المكتبة الصوتية والمصادر التعليمية</h3>
        <div className="space-y-2">
          {AUDIO_RESOURCES.map((au) => {
            const playing = playingId === au.id;
            return (
              <div key={au.id} className="bg-white/95 rounded-2xl border border-[#B69A6E]/40 p-3.5 shadow-sm flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    onClick={() => setPlayingId(playing ? null : au.id)}
                    style={{ backgroundColor: playing ? BRAND.brown : BRAND.burgundy, color: BRAND.cream }}
                    className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition"
                  >
                    {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 mr-0.5" />}
                  </button>
                  <div className="min-w-0">
                    <div className="font-bold text-xs text-[#81383C] truncate">{au.title}</div>
                    <div className="text-[10px] opacity-75 truncate">{au.sheikh} • {au.duration}</div>
                  </div>
                </div>
                {playing && <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold shrink-0">قيد التشغيل</span>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. متجر الجوائز
// ============================================================================
// ============================================================================
// لوحة الشرف والترتيب العام (ترتيب الحلقات والطلاب بنقاط التقدم — تتجدد تلقائياً)
// ============================================================================
function StudentLeaderboardView({ board, student, halaqaName }) {
  const safeBoard = board && (board.ترتيب_الحلقات?.length || board.ترتيب_الطلاب?.length)
    ? board
    : {
        تحديث: new Date().toISOString().slice(0, 10),
        ترتيب_الحلقات: [
          { الترتيب: 1, اسم_الحلقة: halaqaName || 'حلقتك الحالية', إجمالي_النقاط: Number(student.نقاط_التقدم || student.رصيد_النقاط || 0), عدد_الطلاب: 1 },
        ],
        ترتيب_الطلاب: [
          { الترتيب: 1, الاسم: student.الاسم_الكامل, الحلقة: halaqaName || '', نقاط_التقدم: Number(student.نقاط_التقدم || student.رصيد_النقاط || 0), الأجزاء_المحفوظة: Number(student.الأجزاء_المحفوظة || 0) },
        ],
      };
  const medal = (r) => (r === 1 ? '🥇' : r === 2 ? '🥈' : r === 3 ? '🥉' : `#${r}`);

  return (
    <div className="space-y-5">
      <div style={{ background: `linear-gradient(135deg, ${BRAND.burgundy}, ${BRAND.burgundyDark})`, color: BRAND.cream }} className="rounded-3xl p-4 shadow-md flex items-center justify-between gap-3">
        <div>
          <h2 className="daqqaq-display font-bold text-lg flex items-center gap-2"><Trophy className="w-5 h-5 text-[#D8C5A6]" /> لوحة الشرف والترتيب العام</h2>
          <p className="text-[11px] text-[#D8C5A6] mt-0.5">ترتيب الحلقات والطلاب بناءً على «نقاط التقدم والشرف» — يتجدد تلقائياً.</p>
        </div>
      </div>

      <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/45 p-4 shadow-sm space-y-2.5">
        <h3 className="daqqaq-display font-bold text-sm text-[#81383C]">🕌 ترتيب الحلقات بالنقاط</h3>
        {(safeBoard.ترتيب_الحلقات || []).map((h) => {
          const isMine = h.معرف_الحلقة === student.معرف_الحلقة || h.اسم_الحلقة === halaqaName;
          return (
            <div key={h.معرف_الحلقة || h.الترتيب} className={`p-3 rounded-2xl border flex items-center justify-between gap-2 text-xs ${isMine ? 'bg-amber-50 border-amber-400 ring-1 ring-amber-300' : 'bg-[#F9F2E6]/55 border-[#B69A6E]/30'}`}>
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-base font-extrabold w-7 text-center shrink-0">{medal(h.الترتيب)}</span>
                <div className="min-w-0">
                  <div className="font-extrabold text-[#81383C] truncate">{h.اسم_الحلقة} {isMine && <span className="text-[10px] text-amber-800">(حلقتك)</span>}</div>
                  <div className="text-[10px] opacity-75">{h.عدد_الطلاب} طالب</div>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-xl bg-[#81383C] text-[#F9F2E6] font-extrabold shrink-0">{h.إجمالي_النقاط} نقطة</span>
            </div>
          );
        })}
      </div>

      <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/45 p-4 shadow-sm space-y-2">
        <h3 className="daqqaq-display font-bold text-sm text-[#81383C]">🌟 ترتيب الطلاب بالنقاط</h3>
        {(safeBoard.ترتيب_الطلاب || []).map((s) => {
          const isMe = s.الاسم === student.الاسم_الكامل;
          return (
            <div key={`${s.الترتيب}-${s.الاسم}`} className={`p-2.5 rounded-2xl border flex items-center justify-between gap-2 text-xs ${isMe ? 'bg-emerald-50 border-emerald-400 ring-1 ring-emerald-300' : 'bg-[#F9F2E6]/40 border-[#B69A6E]/25'}`}>
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-sm font-extrabold w-7 text-center shrink-0">{medal(s.الترتيب)}</span>
                <div className="min-w-0">
                  <div className="font-extrabold text-[#81383C] truncate">{s.الاسم} {isMe && <span className="text-[10px] text-emerald-800">(أنت ⭐)</span>}</div>
                  <div className="text-[10px] opacity-75 truncate">{s.الحلقة} • {s.الأجزاء_المحفوظة || 0} جزء</div>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-xl bg-amber-100 text-amber-900 font-extrabold shrink-0">{s.نقاط_التقدم} 🏆</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StoreView({ student, rewards, orders, onRedeem }) {
  const pts = Number(student.رصيد_النقاط) || 0;
  const progPts = student.نقاط_التقدم !== undefined && student.نقاط_التقدم !== '' ? Number(student.نقاط_التقدم) : pts;
  return (
    <div className="space-y-5">
      <div style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="rounded-3xl p-4 flex items-center justify-between gap-3 shadow-md">
        <div>
          <div className="text-xs text-[#D8C5A6]">🛒 رصيدك المتاح للشراء والأنشطة</div>
          <div className="text-2xl font-extrabold">{pts} نقطة</div>
          <div className="text-[10px] text-[#D8C5A6]/90 mt-0.5">🏆 نقاط التقدم والشرف الخاصة بك ({progPts} نقطة) محفوظة ولا تنقص عند الشراء أو اللعب.</div>
        </div>
        <Gift className="w-8 h-8 text-[#D8C5A6] shrink-0" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {rewards.map((r) => {
          const ok = pts >= Number(r.تكلفة_النقاط);
          return (
            <div key={r.رقم_الجائزة} className="bg-white/95 rounded-2xl border border-[#B69A6E]/40 p-4 shadow-sm flex flex-col justify-between gap-3">
              <div>
                <div className="flex justify-between gap-2"><h4 className="font-extrabold text-sm text-[#81383C]">{r.اسم_الجائزة}</h4><span className="px-2.5 py-0.5 rounded-full bg-[#F9F2E6] text-xs font-extrabold">{r.تكلفة_النقاط} نقطة</span></div>
                <p className="text-xs opacity-75 mt-1">{r.الوصف}</p>
              </div>
              <button disabled={!ok} onClick={() => onRedeem(r)} style={ok ? { backgroundColor: BRAND.burgundy, color: BRAND.cream } : {}} className={`w-full py-2 rounded-xl text-xs font-bold ${ok ? '' : 'bg-gray-100 text-gray-400'}`}>
                {ok ? 'طلب استبدال الجائزة' : `ينقصك ${Number(r.تكلفة_النقاط) - pts} نقطة`}
              </button>
            </div>
          );
        })}
      </div>
      {orders.length > 0 && (
        <div className="bg-white/95 rounded-2xl border border-[#B69A6E]/40 p-4 space-y-2">
          <h4 className="font-extrabold text-xs text-[#81383C]">طلباتك السابقة</h4>
          {orders.slice().reverse().map((o) => (
            <div key={o.رقم_الطلب} className="flex justify-between text-xs p-2.5 rounded-xl bg-[#F9F2E6]/60">
              <span>{o.رقم_الجائزة} (-{o.النقاط_المخصومة} نقطة) • {o.التاريخ}</span>
              <span className="font-bold text-[#81383C]">{o.حالة_التسليم}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 6. السجل المالي + الإعلانات + مراسلة الإدارة
// ============================================================================
function FinanceAndContactView({ finance, announcements, student, onSend }) {
  const [sender, setSender] = useState(student.اسم_الأب ? `${student.اسم_الأب} (ولي الأمر)` : '');
  const [subject, setSubject] = useState('');
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    await onSend(sender, subject, msg);
    setSubject(''); setMsg('');
  };

  return (
    <div className="space-y-5">
      <div className="space-y-2.5">
        <h3 className="font-extrabold text-sm text-[#81383C] flex items-center gap-2"><Receipt className="w-4 h-4" /> السجل المالي والإيصالات</h3>
        {finance.length === 0 ? <div className="bg-white rounded-2xl p-5 text-center text-xs opacity-70">لا توجد أقساط مسجلة حالياً</div> : finance.map((f) => (
          <div key={f.رقم_الحركة} className="bg-white/95 rounded-2xl border border-[#B69A6E]/40 p-4 flex justify-between items-center text-xs shadow-sm">
            <div><div className="font-extrabold text-[#81383C]">{f.البيان}</div><div className="opacity-70">{f.التاريخ} • {f.التصنيف}</div></div>
            <div className="text-left">
              <div className="font-extrabold">{Number(f.المبلغ).toLocaleString()} {f.العملة}</div>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">{f.حالة_الإيصال}</span>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={submit} className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-3">
        <h3 className="font-extrabold text-sm text-[#81383C] flex items-center gap-2"><MessageSquare className="w-4 h-4" /> مراسلة إدارة جامع الدقاق</h3>
        <input value={sender} onChange={(e) => setSender(e.target.value)} placeholder="اسم ولي الأمر" className="w-full px-3.5 py-2 rounded-xl border border-[#B69A6E]/50 bg-[#F9F2E6]/40 text-xs" required />
        <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="الموضوع" className="w-full px-3.5 py-2 rounded-xl border border-[#B69A6E]/50 bg-[#F9F2E6]/40 text-xs" required />
        <textarea rows={3} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="اكتب ملاحظتك أو اقتراحك..." className="w-full px-3.5 py-2 rounded-xl border border-[#B69A6E]/50 bg-[#F9F2E6]/40 text-xs" required />
        <button type="submit" style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2"><Send className="w-4 h-4" /> إرسال الرسالة</button>
      </form>
    </div>
  );
}

function MetricBox({ label, value, icon: Icon }) {
  return (
    <div className="bg-white/95 rounded-2xl border border-[#B69A6E]/40 p-3.5 text-center shadow-sm">
      <Icon className="w-5 h-5 mx-auto text-[#81383C]" />
      <div className="text-base font-extrabold text-[#694926] mt-1">{value}</div>
      <div className="text-[10px] opacity-75">{label}</div>
    </div>
  );
}

function ConnectModal({ currentUrl, onSave, onClose, loading }) {
  const [url, setUrl] = useState(currentUrl || '');
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-[#B69A6E]/45 overflow-hidden">
        <div style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-5 py-4 flex justify-between items-center">
          <span className="font-bold text-sm flex items-center gap-2"><Link2 className="w-4 h-4" /> ربط Google Apps Script</span>
          <button onClick={onClose}><X className="w-4 h-4" /></button>
        </div>
        <div className="p-5 space-y-4">
          <input type="url" dir="ltr" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://script.google.com/macros/s/.../exec" className="w-full px-3.5 py-2.5 rounded-xl border border-[#B69A6E]/60 text-xs font-mono" />
          <div className="flex justify-end gap-2">
            {currentUrl && <button onClick={() => onSave('')} className="px-3 py-2 rounded-xl border border-red-200 text-red-700 text-xs font-bold">فصل</button>}
            <button onClick={onClose} className="px-4 py-2 rounded-xl border border-[#B69A6E]/50 text-xs font-bold">إلغاء</button>
            <button disabled={loading} onClick={() => onSave(url)} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-5 py-2 rounded-xl text-xs font-bold">{loading ? 'جارٍ الاختبار...' : 'حفظ وربط'}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ToastBanner({ toast }) {
  return (
    <div className="fixed bottom-20 left-4 z-50 max-w-xs tab-animate">
      <div className={`px-4 py-3 rounded-2xl shadow-xl text-xs font-bold flex items-center gap-2 border ${toast.type === 'error' ? 'bg-red-700 text-white border-red-800' : 'bg-[#694926] text-[#F9F2E6] border-[#B69A6E]'}`}>
        {toast.type === 'error' ? <AlertCircle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 shrink-0 text-[#D8C5A6]" />}
        <span>{toast.message}</span>
      </div>
    </div>
  );
}


// ============================================================================
// مولّد رمز QR حقيقي (ISO/IEC 18004 Version 2-L) بدون إنترنت + تصدير PDF
// ============================================================================
function encodeQRv2L(text) {
  let bytes = [];
  try {
    bytes = Array.from(new TextEncoder().encode(String(text || ''))).slice(0, 32);
  } catch {
    const utf8 = unescape(encodeURIComponent(String(text || '')));
    for (let i = 0; i < utf8.length && bytes.length < 32; i++) bytes.push(utf8.charCodeAt(i) & 0xFF);
  }
  const bits = [];
  const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
  pushBits(0b0100, 4); // Byte mode
  pushBits(bytes.length, 8);
  bytes.forEach((b) => pushBits(b, 8));
  pushBits(0, Math.min(4, 272 - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);
  const data = [];
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
    data.push(b);
  }
  const pads = [0xEC, 0x11];
  let pi = 0;
  while (data.length < 34) { data.push(pads[pi % 2]); pi++; }

  // GF(256) Reed-Solomon for 10 EC codewords (V2-L: 34 data + 10 EC = 44 bytes)
  const exp = new Uint8Array(512), log = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) { exp[i] = x; log[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11D; }
  for (let i = 255; i < 512; i++) exp[i] = exp[i - 255];
  const mul = (a, b) => (a === 0 || b === 0) ? 0 : exp[log[a] + log[b]];
  let gen = [1];
  for (let i = 0; i < 10; i++) {
    const next = new Array(gen.length + 1).fill(0);
    for (let j = 0; j < gen.length; j++) {
      next[j] ^= gen[j];
      next[j + 1] ^= mul(gen[j], exp[i]);
    }
    gen = next;
  }
  const rem = new Array(10).fill(0);
  for (const d of data) {
    const factor = d ^ rem.shift();
    rem.push(0);
    for (let j = 0; j < 10; j++) rem[j] ^= mul(gen[j + 1], factor);
  }
  const codewords = data.concat(rem);

  const N = 25;
  const grid = Array.from({ length: N }, () => new Int8Array(N)); // 0 empty, 1 black, -1 white
  const res = Array.from({ length: N }, () => new Uint8Array(N));
  const setMod = (r, c, dark, isRes = true) => {
    if (r >= 0 && r < N && c >= 0 && c < N) { grid[r][c] = dark ? 1 : -1; if (isRes) res[r][c] = 1; }
  };
  const finder = (r0, c0) => {
    for (let dr = -1; dr <= 7; dr++) for (let dc = -1; dc <= 7; dc++) {
      const dark = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
      setMod(r0 + dr, c0 + dc, dark);
    }
  };
  finder(0, 0); finder(0, N - 7); finder(N - 7, 0);
  // Alignment pattern at (18, 18) for V2
  for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) {
    setMod(18 + dr, 18 + dc, Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0));
  }
  for (let i = 8; i < N - 8; i++) { setMod(6, i, i % 2 === 0); setMod(i, 6, i % 2 === 0); }
  setMod(N - 8, 8, true); // Dark module
  // Reserve format info
  for (let i = 0; i < 9; i++) { res[8][i] = 1; res[i][8] = 1; }
  for (let i = 0; i < 8; i++) { res[8][N - 1 - i] = 1; res[N - 1 - i][8] = 1; }

  // Place data bits with mask 0 ((r + c) % 2 === 0)
  let bitIdx = 0;
  const totalBits = codewords.length * 8;
  for (let col = N - 1; col >= 1; col -= 2) {
    if (col === 6) col = 5;
    const upward = ((N - 1 - col) >> 1) % 2 === 0;
    for (let step = 0; step < N; step++) {
      const r = upward ? N - 1 - step : step;
      for (let dc = 0; dc < 2; dc++) {
        const c = col - dc;
        if (!res[r][c]) {
          let bit = 0;
          if (bitIdx < totalBits) bit = (codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
          bitIdx++;
          if ((r + c) % 2 === 0) bit ^= 1;
          grid[r][c] = bit ? 1 : -1;
        }
      }
    }
  }
  // Format info for ECC L (01) + Mask 0 (000) -> 0b111011111000100
  const fmt = 0b111011111000100;
  const coords1 = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
  const coords2 = [[N-1,8],[N-2,8],[N-3,8],[N-4,8],[N-5,8],[N-6,8],[N-7,8],[8,N-8],[8,N-7],[8,N-6],[8,N-5],[8,N-4],[8,N-3],[8,N-2],[8,N-1]];
  for (let i = 0; i < 15; i++) {
    const bit = (fmt >> (14 - i)) & 1;
    grid[coords1[i][0]][coords1[i][1]] = bit ? 1 : -1;
    grid[coords2[i][0]][coords2[i][1]] = bit ? 1 : -1;
  }
  return grid;
}

function StudentQrSvg({ value, size = 156 }) {
  const matrix = useMemo(() => encodeQRv2L(String(value || 'DAQQAQ')), [value]);
  const cells = [];
  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix.length; c++) {
      if (matrix[r][c] === 1) cells.push(<rect key={`${r}-${c}`} x={c + 2} y={r + 2} width={1} height={1} fill="#81383C" />);
    }
  }
  return (
    <svg viewBox="0 0 29 29" width={size} height={size} className="bg-white rounded-2xl p-2 border-2 border-[#B69A6E]/50 shadow-xs mx-auto">
      <rect width="29" height="29" fill="#FFFFFF" />
      {cells}
    </svg>
  );
}

function StudentQrPdfModal({ student, halaqaLabel, onClose }) {
  if (!student) return null;
  const qrVal = student.رمز_QR || `DAQQAQ|${student.رقم_الطالب}`;
  return (
    <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl border-4 border-[#B69A6E]">
        <div id="daqqaq-qr-card" className="daqqaq-pattern p-6 text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <img src={LOGO_BURGUNDY} alt="شعار جامع الدقاق" className="w-12 h-12 object-contain" />
            <div className="text-right">
              <div className="daqqaq-display font-bold text-base text-[#81383C]">جامع الدقاق — دمشق</div>
              <div className="text-[10px] font-bold text-[#694926]">بطاقة الطالب الذكية (QR)</div>
            </div>
          </div>
          <div className="bg-white/95 rounded-3xl p-4 border border-[#B69A6E]/45 space-y-3 shadow-sm">
            <StudentQrSvg value={qrVal} size={172} />
            <div>
              <div className="daqqaq-display text-lg font-bold text-[#81383C]">{student.الاسم_الكامل}</div>
              <div className="text-xs font-bold text-[#694926]">{halaqaLabel}</div>
              <div className="text-[11px] font-mono text-[#694926]/80 mt-1">{qrVal}</div>
            </div>
          </div>
        </div>
        <div className="p-4 bg-white flex gap-2 justify-center border-t border-[#B69A6E]/25">
          <button onClick={() => window.print()} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="flex-1 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5">
            <span>حفظ / طباعة PDF</span>
          </button>
          <button onClick={onClose} className="px-4 py-2.5 rounded-xl border border-[#B69A6E]/60 text-xs font-bold text-[#694926]">إغلاق</button>
        </div>
      </div>
    </div>
  );
}


// ============================================================================
// مكتبة المسجد والملفات الدينية (PDF) + قارئ تفاعلي بالرسم والهايلايتر والحفظ أوفلاين
// ============================================================================
const DEFAULT_MOSQUE_DOCS = [
  {
    رقم_الملف: 'ملف-01',
    العنوان: 'مذكرة أحكام التجويد المبسطة — جامع الدقاق',
    التصنيف: 'التجويد والقرآن',
    الرابط: '',
    الوصف: 'أحكام النون الساكنة والتنوين والمدود مع أمثلة عملية لحلقات الناشئة',
    تاريخ_الرفع: '2026-11-20',
    بواسطة: 'إدارة الحلقات',
    pages: [
      { title: 'الصفحة 1: أحكام النون الساكنة والتنوين', body: 'للنون الساكنة والتنوين أربعة أحكام رئيسية عند التقائها بحروف الهجاء:\n\n1. الإظهار الحلقي: إذا جاء بعدها أحد الحروف الستة (ء، هـ، ع، ح، غ، خ). مثال: مَنْ آمَنَ — عَلِيمٌ حَكِيمٌ.\n\n2. الإدغام: وهو إدخال حرف ساكن بحرف متحرك، وحروفه مجموعة في كلمة (يرملون)، وينقسم إلى إدغام بغنة (ينمو) وإدغام بغير غنة (ل، ر).' },
      { title: 'الصفحة 2: الإقلاب والإخفاء الحقيقي', body: '3. الإقلاب: هو قلب النون الساكنة أو التنوين ميماً مخفاة بغنة عند حرف الباء فقط. مثال: مِنْ بَعْدِ — سَمِيعٌ بَصِيرٌ.\n\n4. الإخفاء الحقيقي: هو النطق بالحرف بصفة بين الإظهار والإدغام مع بقاء الغنة بمقدار حركتين، وحروفه 15 حرفاً مجموعة في أوائل بيت: صف ذا ثنا كم جاد شخص قد سما...' },
      { title: 'الصفحة 3: أحكام المد الطبيعي والفرعي', body: 'المد الطبيعي (الأصلي): يُمد بمقدار حركتين فقط ولا يتوقف على سبب همز أو سكون، وحروفه ثلاثة (ا، و، ي) بشروطها.\n\nالمد المتصل: أن يأتي حرف المد وبعده همز في كلمة واحدة مثل (السَّمَاء)، ويُمد 4 أو 5 حركات وجوباً.\n\nالمد المنفصل: أن يأتي حرف المد آخر الكلمة والهمز أول الكلمة التالية مثل (إِنَّا أَعْطَيْنَاكَ).' },
    ],
  },
  {
    رقم_الملف: 'ملف-02',
    العنوان: 'متن الأربعين النووية (للحفظ والمراجعة)',
    التصنيف: 'الحديث الشريف',
    الرابط: '',
    الوصف: 'أهم الأحاديث النبوية المعتمدة في منهج حلقات جامع الدقاق',
    تاريخ_الرفع: '2026-11-24',
    بواسطة: 'أ. عمر رمضان',
    pages: [
      { title: 'الحديث الأول: إنما الأعمال بالنيات', body: 'عن أمير المؤمنين أبي حفص عمر بن الخطاب رضي الله عنه قال: سمعت رسول الله ﷺ يقول:\n\n«إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى، فمن كانت هجرته إلى الله ورسوله فهجرته إلى الله ورسوله، ومن كانت هجرته لدنيا يصيبها أو امرأة ينكحها فهجرته إلى ما هاجر إليه».\n\nرواه البخاري ومسلم.' },
      { title: 'الحديث الثاني: مراتب الدين (الإسلام والإيمان والإحسان)', body: 'عن عمر رضي الله عنه أيضاً قال: بينما نحن جلوس عند رسول الله ﷺ ذات يوم إذ طلع علينا رجل شديد بياض الثياب شديد سواد الشعر...\n\nفأخبره النبي ﷺ عن الإسلام (الشهادتان، الصلاة، الزكاة، الصوم، الحج)، وعن الإيمان (بالله وملائكته وكتبه ورسله واليوم الآخر والقدر)، وعن الإحسان (أن تعبد الله كأنك تراه).' },
    ],
  },
];

// تخزين الملفات المحمّلة أوفلاين عبر IndexedDB (يسمح بفتحها وتعديلها بدون إنترنت)
const pdfDbApi = {
  open() {
    return new Promise((resolve, reject) => {
      try {
        const req = window.indexedDB.open('AlDaqqaqOfflinePDFs', 1);
        req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains('files')) req.result.createObjectStore('files', { keyPath: 'id' }); };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      } catch (e) { reject(e); }
    });
  },
  async save(id, dataUrl, meta) {
    try {
      const db = await this.open();
      return new Promise((res) => {
        const tx = db.transaction('files', 'readwrite');
        tx.objectStore('files').put({ id, dataUrl, meta, savedAt: Date.now() });
        tx.oncomplete = () => res(true);
        tx.onerror = () => res(false);
      });
    } catch { return false; }
  },
  async get(id) {
    try {
      const db = await this.open();
      return new Promise((res) => {
        const tx = db.transaction('files', 'readonly');
        const req = tx.objectStore('files').get(id);
        req.onsuccess = () => res(req.result || null);
        req.onerror = () => res(null);
      });
    } catch { return null; }
  },
  async listIds() {
    try {
      const db = await this.open();
      return new Promise((res) => {
        const tx = db.transaction('files', 'readonly');
        const req = tx.objectStore('files').getAllKeys();
        req.onsuccess = () => res(req.result || []);
        req.onerror = () => res([]);
      });
    } catch { return []; }
  }
};

function MosqueLibraryTab({ docs, canUpload, currentUserName, onAddDoc, onDeleteDoc, showToast }) {
  const [offlineIds, setOfflineIds] = useState([]);
  const [activeDoc, setActiveDoc] = useState(null);
  const [activePdfBlob, setActivePdfBlob] = useState(null);
  const [form, setForm] = useState({ العنوان: '', التصنيف: 'التجويد والقرآن', الرابط: '', الوصف: '' });
  const [localPdfData, setLocalPdfData] = useState(null);

  const allDocs = useMemo(() => {
    const remote = (docs || []).map((d) => ({ ...d }));
    const existingIds = new Set(remote.map((d) => d.رقم_الملف));
    return [...remote, ...DEFAULT_MOSQUE_DOCS.filter((d) => !existingIds.has(d.رقم_الملف))];
  }, [docs]);

  useEffect(() => {
    pdfDbApi.listIds().then(setOfflineIds);
  }, []);

  const getProgress = (docId) => {
    try {
      const raw = window.localStorage.getItem(`daqqaq_pdf_prog_${docId}`);
      return raw ? JSON.parse(raw) : { page: 1, total: 1, pct: 0 };
    } catch { return { page: 1, total: 1, pct: 0 }; }
  };

  const handleFilePick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!form.العنوان) setForm((p) => ({ ...p, العنوان: file.name.replace(/\.pdf$/i, '') }));
    const reader = new FileReader();
    reader.onload = (ev) => setLocalPdfData(ev.target?.result || null);
    reader.readAsDataURL(file);
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    const id = `ملف-${Math.floor(1000 + Math.random() * 9000)}`;
    if (localPdfData) {
      await pdfDbApi.save(id, localPdfData, { العنوان: form.العنوان });
      setOfflineIds((p) => [...new Set([...p, id])]);
    }
    if (onAddDoc) {
      await onAddDoc('مكتبة_المسجد', {
        رقم_الملف: id,
        العنوان: form.العنوان,
        التصنيف: form.التصنيف,
        الرابط: form.الرابط || (localPdfData ? 'محفوظ أوفلاين' : ''),
        الوصف: form.الوصف,
        تاريخ_الرفع: new Date().toISOString().slice(0, 10),
        بواسطة: currentUserName || 'الإدارة',
      });
    }
    setForm({ العنوان: '', التصنيف: 'التجويد والقرآن', الرابط: '', الوصف: '' });
    setLocalPdfData(null);
    if (showToast) showToast('تم رفع الملف إلى مكتبة المسجد وحفظه للقراءة أوفلاين');
  };

  const openDocument = async (doc) => {
    const cached = await pdfDbApi.get(doc.رقم_الملف);
    if (cached && cached.dataUrl) {
      setActivePdfBlob(cached.dataUrl);
    } else {
      setActivePdfBlob(null);
      // حفظ النسخة النصية أوفلاين تلقائياً فور فتحها لأول مرة
      await pdfDbApi.save(doc.رقم_الملف, '', { العنوان: doc.العنوان });
      setOfflineIds((p) => [...new Set([...p, doc.رقم_الملف])]);
    }
    setActiveDoc(doc);
  };

  if (activeDoc) {
    return (
      <InteractivePdfReader
        doc={activeDoc}
        pdfDataUrl={activePdfBlob}
        onClose={() => { setActiveDoc(null); setActivePdfBlob(null); }}
        showToast={showToast}
      />
    );
  }

  return (
    <div className="space-y-5">
      {canUpload && (
        <form onSubmit={handleUploadSubmit} className="bg-white/95 rounded-3xl border border-[#B69A6E]/45 p-5 shadow-sm space-y-3">
          <h3 className="font-extrabold text-sm text-[#81383C]">رفع ملف PDF ديني أو تعليمي لمكتبة المسجد (يظهر للطلاب والأساتذة)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold mb-1">عنوان الملف</label>
              <input value={form.العنوان} onChange={(e) => setForm({ ...form, العنوان: e.target.value })} placeholder="مثال: مذكرة التجويد المصورة" className="w-full px-3 py-2 rounded-xl border border-[#B69A6E]/50 bg-[#F9F2E6]/45 text-xs" required />
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1">التصنيف</label>
              <select value={form.التصنيف} onChange={(e) => setForm({ ...form, التصنيف: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-[#B69A6E]/50 bg-[#F9F2E6]/45 text-xs">
                <option value="التجويد والقرآن">التجويد والقرآن</option>
                <option value="الحديث الشريف">الحديث الشريف</option>
                <option value="الفقه والسيرة">الفقه والسيرة</option>
                <option value="الآداب والأذكار">الآداب والأذكار</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1">اختر ملف PDF من جهازك</label>
              <input type="file" accept="application/pdf" onChange={handleFilePick} className="w-full px-2 py-1.5 rounded-xl border border-[#B69A6E]/50 bg-[#F9F2E6]/45 text-[11px]" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold mb-1">رابط PDF مباشر أو Google Drive (اختياري للمزامنة السحابية)</label>
              <input dir="ltr" value={form.الرابط} onChange={(e) => setForm({ ...form, الرابط: e.target.value })} placeholder="https://drive.google.com/file/d/.../preview" className="w-full px-3 py-2 rounded-xl border border-[#B69A6E]/50 bg-[#F9F2E6]/45 text-xs" />
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1">وصف مختصر</label>
              <input value={form.الوصف} onChange={(e) => setForm({ ...form, الوصف: e.target.value })} placeholder="محتوى الملف..." className="w-full px-3 py-2 rounded-xl border border-[#B69A6E]/50 bg-[#F9F2E6]/45 text-xs" />
            </div>
          </div>
          <div className="flex justify-end">
            <button type="submit" style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-6 py-2.5 rounded-xl text-xs font-bold">نشر الملف في المكتبة</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {allDocs.map((doc) => {
          const prog = getProgress(doc.رقم_الملف);
          const isCached = offlineIds.includes(doc.رقم_الملف) || !!doc.pages;
          return (
            <div key={doc.رقم_الملف} className="bg-white/95 rounded-3xl border border-[#B69A6E]/45 p-5 shadow-sm flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F9F2E6] text-[#81383C] text-[10px] font-extrabold">{doc.التصنيف}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isCached ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}`}>
                    {isCached ? 'متاح بدون إنترنت ✓' : 'يُحفظ أوفلاين عند الفتح'}
                  </span>
                </div>
                <h4 className="font-extrabold text-sm text-[#81383C]">{doc.العنوان}</h4>
                <p className="text-xs opacity-80 leading-relaxed">{doc.الوصف}</p>
                <div className="pt-1">
                  <div className="flex justify-between text-[10px] font-bold mb-1">
                    <span>تقدم القراءة المحفوظ</span>
                    <span>صفحة {prog.page} ({prog.pct}%)</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#EFE4D2] overflow-hidden">
                    <div style={{ width: `${prog.pct}%`, backgroundColor: BRAND.burgundy }} className="h-full rounded-full" />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-[#B69A6E]/20">
                <button
                  onClick={() => openDocument(doc)}
                  style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }}
                  className="flex-1 py-2 rounded-xl text-xs font-bold shadow-xs"
                >
                  فتح القارئ والتخطيط باليد
                </button>
                {canUpload && onDeleteDoc && !DEFAULT_MOSQUE_DOCS.some((d) => d.رقم_الملف === doc.رقم_الملف) && (
                  <button onClick={() => onDeleteDoc('مكتبة_المسجد', 'رقم_الملف', doc.رقم_الملف)} className="px-3 py-2 rounded-xl text-xs text-red-600 hover:bg-red-50 font-bold">حذف</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function InteractivePdfReader({ doc, pdfDataUrl, onClose, showToast }) {
  const totalPages = doc.pages ? doc.pages.length : 5;
  const progKey = `daqqaq_pdf_prog_${doc.رقم_الملف}`;
  const [page, setPage] = useState(() => {
    try { const s = JSON.parse(window.localStorage.getItem(progKey) || '{}'); return s.page || 1; } catch { return 1; }
  });
  const [tool, setTool] = useState('highlighter'); // 'highlighter' | 'pen' | 'eraser'
  const [color, setColor] = useState('#FACC15');
  const [noteInput, setNoteInput] = useState('');
  const [notes, setNotes] = useState(() => {
    try { return JSON.parse(window.localStorage.getItem(`daqqaq_pdf_notes_${doc.رقم_الملف}_${page}`) || '[]'); } catch { return []; }
  });
  const canvasRef = React.useRef(null);
  const drawingRef = React.useRef(false);

  // حفظ التقدم تلقائياً عند تغيير الصفحة
  useEffect(() => {
    const pct = Math.round((page / totalPages) * 100);
    try { window.localStorage.setItem(progKey, JSON.stringify({ page, total: totalPages, pct })); } catch {}
    try { setNotes(JSON.parse(window.localStorage.getItem(`daqqaq_pdf_notes_${doc.رقم_الملف}_${page}`) || '[]')); } catch { setNotes([]); }
    // استرجاع الرسم والهايلايتر المحفوظ لهذه الصفحة
    const cvs = canvasRef.current;
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    ctx.clearRect(0, 0, cvs.width, cvs.height);
    try {
      const savedImg = window.localStorage.getItem(`daqqaq_pdf_draw_${doc.رقم_الملف}_${page}`);
      if (savedImg) {
        const img = new window.Image();
        img.onload = () => ctx.drawImage(img, 0, 0);
        img.src = savedImg;
      }
    } catch {}
  }, [page, totalPages, doc.رقم_الملف, progKey]);

  const saveCanvas = () => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    try { window.localStorage.setItem(`daqqaq_pdf_draw_${doc.رقم_الملف}_${page}`, cvs.toDataURL('image/png')); } catch {}
  };

  const getPos = (e) => {
    const cvs = canvasRef.current;
    const rect = cvs.getBoundingClientRect();
    const scaleX = cvs.width / rect.width;
    const scaleY = cvs.height / rect.height;
    return { x: (e.clientX - rect.left) * scaleX, y: (e.clientY - rect.top) * scaleY };
  };

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const ctx = canvasRef.current.getContext('2d');
    const p = getPos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 24;
    } else if (tool === 'highlighter') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = color === '#FACC15' ? 'rgba(250, 204, 21, 0.35)' : color === '#34D399' ? 'rgba(52, 211, 153, 0.35)' : 'rgba(244, 114, 182, 0.35)';
      ctx.lineWidth = 22;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = color;
      ctx.lineWidth = 3.5;
    }
  };

  const onPointerMove = (e) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    const p = getPos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };

  const onPointerUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    saveCanvas();
  };

  const clearPageDraw = () => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    cvs.getContext('2d').clearRect(0, 0, cvs.width, cvs.height);
    saveCanvas();
  };

  const addNote = () => {
    if (!noteInput.trim()) return;
    const next = [...notes, { id: Date.now(), text: noteInput.trim() }];
    setNotes(next);
    try { window.localStorage.setItem(`daqqaq_pdf_notes_${doc.رقم_الملف}_${page}`, JSON.stringify(next)); } catch {}
    setNoteInput('');
    if (showToast) showToast('تم حفظ ملاحظتك على هذه الصفحة أوفلاين');
  };

  const currentPageObj = doc.pages ? doc.pages[page - 1] : null;

  return (
    <div className="bg-white rounded-3xl border-2 border-[#B69A6E]/55 shadow-xl overflow-hidden space-y-0">
      {/* شريط أدوات القارئ والهايلايتر */}
      <div style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="p-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="font-extrabold text-xs truncate">{doc.العنوان}</div>
          <div className="text-[10px] text-[#D8C5A6]">صفحة {page} من {totalPages} • يُحفظ التقدم والهايلايتر تلقائياً بدون إنترنت</div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button onClick={() => { setTool('highlighter'); setColor('#FACC15'); }} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${tool === 'highlighter' ? 'bg-amber-300 text-[#2B1B0E]' : 'bg-white/15'}`}>هايلايتر</button>
          <button onClick={() => { setTool('pen'); setColor('#81383C'); }} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${tool === 'pen' ? 'bg-[#F9F2E6] text-[#81383C]' : 'bg-white/15'}`}>قلم يدوي</button>
          <button onClick={() => setTool('eraser')} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${tool === 'eraser' ? 'bg-red-200 text-red-900' : 'bg-white/15'}`}>ممحاة</button>
          <button onClick={clearPageDraw} className="px-2.5 py-1 rounded-lg text-[11px] bg-white/10 hover:bg-white/20">مسح الصفحة</button>
          <button onClick={onClose} className="px-3 py-1 rounded-lg text-[11px] font-extrabold bg-black/30 hover:bg-black/45">إغلاق ×</button>
        </div>
      </div>

      {/* اختيار اللون */}
      <div className="px-4 py-2 bg-[#F9F2E6] border-b border-[#B69A6E]/30 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-bold">اللون:</span>
          {(tool === 'highlighter' ? ['#FACC15', '#34D399', '#F472B6'] : ['#81383C', '#694926', '#1D4ED8', '#047857']).map((c) => (
            <button key={c} onClick={() => setColor(c)} style={{ backgroundColor: c }} className={`w-5 h-5 rounded-full border-2 ${color === c ? 'border-black scale-110' : 'border-white'}`} />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="px-3 py-1 rounded-lg bg-white border border-[#B69A6E]/50 font-bold disabled:opacity-40">السابقة</button>
          <span className="font-extrabold text-[#81383C]">{page} / {totalPages}</span>
          <button disabled={page >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="px-3 py-1 rounded-lg bg-white border border-[#B69A6E]/50 font-bold disabled:opacity-40">التالية</button>
        </div>
      </div>

      {/* مساحة الصفحة + طبقة الرسم والتظليل بالإصبع/الماوس */}
      <div className="relative bg-[#FFFDF9] min-h-[420px] select-none overflow-hidden">
        {pdfDataUrl ? (
          <iframe src={pdfDataUrl} title={doc.العنوان} className="w-full h-[460px] border-0 pointer-events-none" />
        ) : doc.الرابط && doc.الرابط.startsWith('http') ? (
          <iframe src={doc.الرابط} title={doc.العنوان} className="w-full h-[460px] border-0" />
        ) : (
          <div className="p-6 md:p-10 space-y-4 text-[#2B1B0E]">
            <h3 className="daqqaq-display text-xl font-bold text-[#81383C] border-b border-[#B69A6E]/40 pb-2">
              {currentPageObj?.title || `${doc.العنوان} — صفحة ${page}`}
            </h3>
            <p className="text-sm leading-8 whitespace-pre-line">{currentPageObj?.body || doc.الوصف}</p>
          </div>
        )}
        <canvas
          ref={canvasRef}
          width={900}
          height={520}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          style={{ touchAction: 'none' }}
          className="absolute inset-0 w-full h-full cursor-crosshair"
        />
      </div>

      {/* إضافة ملاحظات نصية محفوظة على الصفحة */}
      <div className="p-4 bg-[#F9F2E6]/70 border-t border-[#B69A6E]/35 space-y-2.5">
        <div className="flex gap-2">
          <input value={noteInput} onChange={(e) => setNoteInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addNote()} placeholder="أضف ملاحظة كتابية محفوظة على هذه الصفحة..." className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#B69A6E]/50 text-xs" />
          <button onClick={addNote} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-4 py-2 rounded-xl text-xs font-bold">حفظ الملاحظة</button>
        </div>
        {notes.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {notes.map((n) => (
              <span key={n.id} className="px-3 py-1 rounded-xl bg-white border border-[#B69A6E]/45 text-xs font-bold text-[#81383C]">📝 {n.text}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


// ============================================================================
// تبويب الإعدادات والحساب الشخصي للطالب (المعلومات + المود الخمري/البيج + تسجيل الخروج)
// ============================================================================
function StudentSettingsView({ student, halaqaLabel, themeMode, onToggleTheme, onOpenQr, onTestRing, onChangePin, onLogout, onCheckUpdate }) {
  const [showProfileDetails, setShowProfileDetails] = useState(true);
  const [curPin, setCurPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [pinMsg, setPinMsg] = useState('');
  const [pinBusy, setPinBusy] = useState(false);
  return (
    <div className="space-y-4">
      {/* بطاقة الحساب الشخصي */}
      <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/45 p-5 shadow-sm space-y-4">
        <button
          type="button"
          onClick={() => setShowProfileDetails(!showProfileDetails)}
          className="w-full flex items-center justify-between gap-3 text-right"
        >
          <div className="flex items-center gap-3">
            <div style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm shrink-0">
              <User className="w-7 h-7" />
            </div>
            <div>
              <div className="daqqaq-display text-lg font-bold text-[#81383C]">{student.الاسم_الكامل}</div>
              <div className="text-xs opacity-75">{halaqaLabel} • اضغط لعرض معلومات الحساب</div>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-xl bg-[#F9F2E6] text-[11px] font-bold text-[#81383C]">حسابي</span>
        </button>

        {showProfileDetails && (
          <div className="pt-3 border-t border-[#B69A6E]/25 space-y-3">
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 rounded-2xl bg-[#F9F2E6]/75"><span className="opacity-70 block text-[10px]">الاسم الكامل</span><strong>{student.الاسم_الكامل}</strong></div>
              <div className="p-3 rounded-2xl bg-[#F9F2E6]/75"><span className="opacity-70 block text-[10px]">اسم الأب</span><strong>{student.اسم_الأب || '—'}</strong></div>
              <div className="p-3 rounded-2xl bg-[#F9F2E6]/75"><span className="opacity-70 block text-[10px]">الحلقة</span><strong>{halaqaLabel}</strong></div>
              <div className="p-3 rounded-2xl bg-[#F9F2E6]/75"><span className="opacity-70 block text-[10px]">السكن</span><strong>{student.السكن_الحالي || 'دمشق'}</strong></div>
              <div className="p-3 rounded-2xl bg-[#F9F2E6]/75"><span className="opacity-70 block text-[10px]">الأجزاء المحفوظة</span><strong>{student.الأجزاء_المحفوظة || 0} جزء</strong></div>
              <div className="p-3 rounded-2xl bg-[#F9F2E6]/75"><span className="opacity-70 block text-[10px]">رصيد النقاط</span><strong>{student.رصيد_النقاط || 0} نقطة</strong></div>
            </div>

            <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200 text-[11px] text-amber-900 space-y-2.5">
              <div className="flex items-center gap-1.5 font-bold">
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>رقم الدخول: <span className="font-mono">{student.رقم_الطالب}</span> • الجلسة مشفّرة بالكامل</span>
              </div>
              {onChangePin && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                  <input type="password" value={curPin} onChange={(e) => setCurPin(e.target.value)} placeholder="الرمز الحالي" className="px-2.5 py-2 rounded-xl border border-amber-300 bg-white text-xs text-[#2B1B0E]" />
                  <input type="password" value={newPin} onChange={(e) => setNewPin(e.target.value)} placeholder="الرمز الجديد (4+)" className="px-2.5 py-2 rounded-xl border border-amber-300 bg-white text-xs text-[#2B1B0E]" />
                  <button
                    type="button"
                    disabled={pinBusy}
                    onClick={async () => {
                      if (!curPin || newPin.length < 4) { setPinMsg('أدخل الرمز الحالي وجديداً من 4 خانات على الأقل'); return; }
                      setPinBusy(true); setPinMsg('');
                      const r = await onChangePin(curPin, newPin);
                      setPinBusy(false);
                      if (r?.ok) { setCurPin(''); setNewPin(''); setPinMsg('تم التحديث بنجاح ✓'); }
                      else setPinMsg(r?.error || 'تعذّر التغيير');
                    }}
                    style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }}
                    className="py-2 rounded-xl text-xs font-bold disabled:opacity-50"
                  >{pinBusy ? 'جارٍ الحفظ...' : 'تغيير الرمز السري'}</button>
                </div>
              )}
              {pinMsg && <div className="text-[11px] font-bold text-[#81383C]">{pinMsg}</div>}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button onClick={onOpenQr} style={{ backgroundColor: BRAND.brown, color: BRAND.cream }} className="py-2.5 rounded-xl text-xs font-bold">بطاقة QR (PDF)</button>
              <button onClick={onTestRing} className="py-2.5 rounded-xl bg-[#F9F2E6] border border-[#B69A6E] text-xs font-bold text-[#81383C]">اختبار رنين الدوام 🔔</button>
            </div>
          </div>
        )}
      </div>

      {/* تبديل المظهر: بيج نهاري / خمري ليلي */}
      <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/45 p-5 shadow-sm space-y-3">
        <h3 className="font-extrabold text-sm text-[#81383C]">مظهر التطبيق</h3>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => themeMode !== 'beige' && onToggleTheme()}
            className={`p-3.5 rounded-2xl border-2 text-xs font-extrabold transition ${themeMode === 'beige' ? 'border-[#81383C] bg-[#F9F2E6] text-[#81383C]' : 'border-[#B69A6E]/35 opacity-75'}`}
          >
            المود البيج النهاري
          </button>
          <button
            type="button"
            onClick={() => themeMode !== 'burgundy' && onToggleTheme()}
            className={`p-3.5 rounded-2xl border-2 text-xs font-extrabold transition ${themeMode === 'burgundy' ? 'border-[#D8C5A6] bg-[#5E2428] text-[#F9F2E6]' : 'border-[#B69A6E]/35 opacity-75'}`}
          >
            المود الخمري الليلي
          </button>
        </div>
      </div>

      {/* تسجيل الخروج داخل الإعدادات فقط */}
      <div className="bg-white/95 rounded-3xl border border-red-200/70 p-4 shadow-sm">
        <button
          type="button"
          onClick={onLogout}
          className="w-full py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold flex items-center justify-center gap-2 transition"
        >
          <LogOut className="w-4 h-4" />
          <span>تسجيل الخروج من الحساب</span>
        </button>
        <button onClick={() => onCheckUpdate?.()} className="w-full py-2.5 rounded-2xl bg-[#F9F2E6] border border-[#B69A6E]/55 text-[#81383C] text-xs font-extrabold mt-2">
          🔄 الإصدار v{CURRENT_APP_VERSION} — التحقق من وجود تحديث جديد
        </button>
      </div>
    </div>
  );
}

class AppErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false, msg: '' }; }
  static getDerivedStateFromError(err) { return { hasError: true, msg: String(err?.message || err || '') }; }
  render() {
    if (this.state.hasError) {
      return (
        <div dir="rtl" className="min-h-screen flex items-center justify-center p-6 bg-[#F9F2E6] text-[#694926]">
          <div className="max-w-md w-full bg-white rounded-3xl border-2 border-[#81383C] p-6 text-center space-y-4 shadow-xl">
            <h2 className="text-lg font-extrabold text-[#81383C]">حدث خطأ مؤقت في عرض التطبيق</h2>
            <p className="text-xs opacity-80">{this.state.msg}</p>
            <button onClick={() => { try { localStorage.clear(); } catch {} window.location.reload(); }} style={{ backgroundColor: '#81383C', color: '#F9F2E6' }} className="w-full py-2.5 rounded-xl text-xs font-bold">
              إعادة تشغيل التطبيق
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
export default function App() { return <AppErrorBoundary><StudentAppInner /></AppErrorBoundary>; }
