// me2Bible 2.0 (나도성경일독) Free iOS/Web PWA Application

const STORAGE_KEY = 'me2bible_pwa_v1';

const CONFESSIONS = [
  {
    key: '사도신경',
    title: '사도신경',
    ref: '초대교회 신앙고백 (개역한글판)',
    body:
      '전능하사 천지를 만드신 하나님 아버지를 내가 믿사오며,\n' +
      '그 외아들 우리 주 예수 그리스도를 믿사오니,\n' +
      '이는 성령으로 잉태하사 동정녀 마리아에게 나시고,\n' +
      '본디오 빌라도에게 고난을 받으사,\n' +
      '십자가에 못 박혀 죽으시고,\n' +
      '장사한 지 사흘 만에 죽은 자 가운데서 다시 살아나시며,\n' +
      '하늘에 오르사 전능하신 하나님 우편에 앉아 계시다가,\n' +
      '저리로서 산 자와 죽은 자를 심판하러 오시리라.\n\n' +
      '성령을 믿사오며,\n' +
      '거룩한 공회와 성도가 서로 교통하는 것과,\n' +
      '죄를 사하여 주시는 것과,\n' +
      '몸이 다시 사는 것과,\n' +
      '영원히 사는 것을 믿사옵나이다. 아멘.',
  },
  {
    key: '주기도문',
    title: '주기도문',
    ref: '마태복음 6:9~13 (개역한글판)',
    body:
      '하늘에 계신 우리 아버지여,\n' +
      '이름이 거룩히 여김을 받으시오며,\n' +
      '나라이 임하옵시며,\n' +
      '뜻이 하늘에서 이룬 것 같이 땅에서도 이루어지이다.\n\n' +
      '오늘날 우리에게 일용할 양식을 주옵시고,\n' +
      '우리가 우리에게 죄 지은 자를 사하여 준 것 같이\n' +
      '우리 죄를 사하여 주옵시고,\n' +
      '우리를 시험에 들게 하지 마옵시고,\n' +
      '다만 악에서 구하옵소서.\n\n' +
      '대개 나라와 권세와 영광이\n' +
      '아버지께 영원히 있사옵나이다. 아멘.',
  },
  {
    key: '십계명',
    title: '십계명',
    ref: '출애굽기 20:1~17 요약 (개역한글판)',
    body:
      '1. 너는 나 외에는 다른 신들을 네게 있게 말지니라.\n\n' +
      '2. 너를 위하여 새긴 우상을 만들지 말고, 또 위로 하늘에 있는 것이나 아래로 땅에 있는 것이나 땅 아래 물 속에 있는 것의 아무 형상이든지 만들지 말며, 그것들에게 절하지 말며 그것들을 섬기지 말라.\n\n' +
      '3. 너는 너의 하나님 여호와의 이름을 망령되이 일컫지 말라.\n\n' +
      '4. 안식일을 기억하여 거룩히 지키라.\n\n' +
      '5. 네 부모를 공경하라.\n\n' +
      '6. 살인하지 말지니라.\n\n' +
      '7. 간음하지 말지니라.\n\n' +
      '8. 도적질하지 말지니라.\n\n' +
      '9. 네 이웃에 대하여 거짓 증거하지 말지니라.\n\n' +
      '10. 네 이웃의 집을 탐내지 말지니라.',
  },
  {
    key: '니케아신조',
    title: '니케아 신조',
    ref: '니케아-콘스탄티노플 신조 (325/381년)',
    body:
      '나는 전능하신 아버지 하나님,\n' +
      '하늘과 땅과 보이는 것과 보이지 않는 모든 것의 창조주를 믿습니다.\n\n' +
      '나는 오직 한 분이신 주 예수 그리스도, 하나님의 독생자를 믿습니다.\n' +
      '그분은 모든 세대보다 앞서 아버지에게서 나셨으며,\n' +
      '하나님에게서 나오신 하나님이요, 빛에서 나오신 빛이요,\n' +
      '참 하나님에게서 나오신 참 하나님으로서,\n' +
      '피조되지 않고 나셨으며, 아버지와 본질이 같으십니다.\n' +
      '만물이 그분으로 말미암아 창조되었습니다.\n\n' +
      '그분은 우리 인간을 위하여, 우리의 구원을 위하여 하늘에서 내려오셔서,\n' +
      '성령으로 말미암아 동정녀 마리아에게서 육신을 취하시어 사람이 되셨습니다.\n' +
      '본디오 빌라도 치하에서 우리를 위하여 십자가에 못 박히셨고,\n' +
      '고난을 당하시고 묻히셨으며,\n' +
      '성경 말씀대로 사흘 만에 부활하시고,\n' +
      '하늘에 오르시어 아버지 오른편에 앉아 계십니다.\n' +
      '그분은 산 자와 죽은 자를 심판하러 영광 중에 다시 오실 것이며,\n' +
      '그분의 나라는 끝이 없을 것입니다.\n\n' +
      '나는 주님이시며 생명을 주시는 성령을 믿습니다.\n' +
      '성령은 아버지(와 아들)에게서 나오시며,\n' +
      '아버지와 아들과 더불어 한가지로 경배와 영광을 받으시고,\n' +
      '선지자들을 통하여 말씀하셨습니다.\n\n' +
      '나는 하나의 거룩하고 보편적이며 사도적인 교회를 믿습니다.\n' +
      '죄 사함을 위한 하나의 세례를 인정하며,\n' +
      '죽은 자들의 부활과 장차 올 세상의 영원한 생명을 기다립니다. 아멘.',
  },
];

const HIGHLIGHT_COLORS = [
  { hex: '#FEF08A', darkHex: '#71651C', label: '노랑' },
  { hex: '#BBF7D0', darkHex: '#1F5C35', label: '초록' },
  { hex: '#BFDBFE', darkHex: '#1E467A', label: '파랑' },
  { hex: '#FBCFE8', darkHex: '#70294E', label: '분홍' },
];

const TAB_TITLES = [
  '나도성경일독 · 투데이',
  '52주 성경 1독 표',
  '성경 본문 대조',
  '내서재 · 설정',
];

const state = {
  meta: null,
  plan: [],
  planMap: new Map(),
  bookCache: new Map(),
  xrefCache: new Map(),
  tab: 0,
  libSeg: 'notes', // 'notes' | 'highlights' | 'confession' | 'settings'
  confessionIdx: 0,
  daySeq: 1,
  overviewExpanded: true,
  onlyIncomplete: false,
  showHeatmap: true,
  speaking: false,
  speechToken: 0,
  speechPauseTimer: null,
  user: loadUserState(),
};

function loadUserState() {
  const fallback = {
    theme: 'papyrus',
    bodyFontSize: 17,
    overviewFontSize: 15,
    currentRound: 1,
    rounds: [1],
    startDate: null,
    readerBookNo: 1,
    readerChapter: 1,
    activeVersions: ['krv'],
    progress: {}, // key: `${roundNo}:${daySeq}` -> { done, ans1..4, memo }
    highlights: {}, // key: `${verseCode}` -> { color, note, bookNo, chapter, verse }
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return { ...fallback, ...parsed };
  } catch {
    return fallback;
  }
}

function saveUserState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.user));
  } catch {
    showToast('저장 공간이 부족합니다.');
  }
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 2400);
}

function openModal(html) {
  const backdrop = document.getElementById('modal-backdrop');
  document.getElementById('modal-body').innerHTML = html;
  backdrop.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal-backdrop').classList.add('hidden');
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.user.theme || 'papyrus');
}

function stopSpeech() {
  state.speechToken += 1;
  if (state.speechPauseTimer) {
    clearTimeout(state.speechPauseTimer);
    state.speechPauseTimer = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  state.speaking = false;
}

// Pick a natural-sounding voice for the target language when available.
function pickBestVoice(lang) {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  const prefix = String(lang || 'ko-KR').slice(0, 2).toLowerCase();
  const candidates = voices.filter((v) => String(v.lang || '').toLowerCase().startsWith(prefix));
  if (candidates.length === 0) return null;
  const preferredKeywords = ['google', 'yuna', 'sora', 'natural', 'enhanced', 'neural'];
  const scoreVoice = (v) => {
    const name = String(v.name || '').toLowerCase();
    let score = 0;
    for (const kw of preferredKeywords) {
      if (name.includes(kw)) score += 2;
    }
    if (!v.localService) score += 1;
    return score;
  };
  candidates.sort((a, b) => scoreVoice(b) - scoreVoice(a));
  return candidates[0];
}

function speakText(text, lang = 'ko-KR', onFinished = null) {
  if (!('speechSynthesis' in window)) {
    showToast('이 브라우저는 음성 듣기(TTS)를 지원하지 않습니다.');
    return;
  }
  stopSpeech();
  const token = state.speechToken;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang;
  const bestVoice = pickBestVoice(lang);
  if (bestVoice) utter.voice = bestVoice;
  utter.rate = 0.92;
  utter.pitch = 0.98;
  utter.onend = () => {
    if (token !== state.speechToken) return;
    const wasSpeaking = state.speaking;
    state.speaking = false;
    render();
    if (wasSpeaking && typeof onFinished === 'function') {
      onFinished();
    }
  };
  state.speaking = true;
  window.speechSynthesis.speak(utter);
  render();
}

// Speak verses one by one with a 600ms breathing pause between verses.
function speakVersesSequentially(verseTexts, lang = 'ko-KR', onFinished = null) {
  if (!('speechSynthesis' in window)) {
    showToast('이 브라우저는 음성 듣기(TTS)를 지원하지 않습니다.');
    return;
  }
  const items = (verseTexts || []).map((t) => String(t || '').trim()).filter(Boolean);
  if (items.length === 0) return;

  stopSpeech();
  const token = state.speechToken;
  const bestVoice = pickBestVoice(lang);
  state.speaking = true;
  render();

  let index = 0;
  const speakNext = () => {
    if (token !== state.speechToken) return;
    if (index >= items.length) {
      state.speaking = false;
      render();
      if (typeof onFinished === 'function') {
        onFinished();
      }
      return;
    }

    const utter = new SpeechSynthesisUtterance(items[index]);
    utter.lang = lang;
    if (bestVoice) utter.voice = bestVoice;
    utter.rate = 0.92;
    utter.pitch = 0.98;
    utter.onend = () => {
      if (token !== state.speechToken) return;
      index += 1;
      if (index >= items.length) {
        state.speaking = false;
        render();
        if (typeof onFinished === 'function') {
          onFinished();
        }
        return;
      }
      state.speechPauseTimer = setTimeout(speakNext, 600);
    };
    utter.onerror = () => {
      if (token !== state.speechToken) return;
      state.speaking = false;
      render();
    };
    window.speechSynthesis.speak(utter);
  };

  speakNext();
}

function getDayProgress(roundNo, daySeq) {
  const key = `${roundNo}:${daySeq}`;
  return (
    state.user.progress[key] || {
      done: false,
      ans1: '',
      ans2: '',
      ans3: '',
      ans4: '',
      memo: '',
    }
  );
}

function setDayProgress(roundNo, daySeq, patch) {
  const key = `${roundNo}:${daySeq}`;
  const current = getDayProgress(roundNo, daySeq);
  state.user.progress[key] = { ...current, ...patch };
  saveUserState();
}

function getCompletedSet(roundNo) {
  const set = new Set();
  const prefix = `${roundNo}:`;
  for (const [k, v] of Object.entries(state.user.progress)) {
    if (k.startsWith(prefix) && v && v.done) {
      set.add(Number(k.slice(prefix.length)));
    }
  }
  return set;
}

function computeStreak(roundNo) {
  const completed = getCompletedSet(roundNo);
  if (completed.size === 0) return 0;
  const maxDay = Math.max(...completed);
  let streak = 0;
  for (let seq = maxDay; seq >= 1; seq--) {
    const day = state.planMap.get(seq);
    const isWeekend = day ? day.weekdayNo >= 6 : (seq - 1) % 7 >= 5;
    if (completed.has(seq)) {
      streak++;
    } else if (!isWeekend) {
      break;
    }
  }
  return streak;
}

function computeScheduledDaySeq() {
  if (!state.user.startDate) return null;
  const start = new Date(`${state.user.startDate}T00:00:00`);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = Math.floor((today - start) / 86400000) + 1;
  if (diff < 1) return 1;
  if (diff > 364) return 364;
  return diff;
}

function parseVerseCode(code) {
  if (!code || code < 1000000) return { bookNo: 1, chapter: 1, verse: 1 };
  const bookNo = Math.floor(code / 1000000);
  const rem = code % 1000000;
  const chapter = Math.floor(rem / 1000);
  const verse = rem % 1000;
  return { bookNo, chapter, verse };
}

function computeTodayEndChapter(daySeq) {
  const day = state.planMap.get(daySeq);
  if (!day || day.isBufferDay || !day.startVerseCode) return null;
  for (let seq = daySeq + 1; seq <= 364; seq++) {
    const next = state.planMap.get(seq);
    if (!next || next.isBufferDay || !next.startVerseCode) continue;
    const p = parseVerseCode(next.startVerseCode);
    if (p.chapter > 1) return { bookNo: p.bookNo, chapter: p.chapter - 1 };
    if (p.bookNo > 1) {
      const prevBook = state.meta.books.find((b) => b.bookNo === p.bookNo - 1);
      if (prevBook) return { bookNo: prevBook.bookNo, chapter: prevBook.chapterCount };
    }
    break;
  }
  return { bookNo: 66, chapter: 22 };
}

function promptTtsReadingComplete(day) {
  const roundNo = state.user.currentRound;
  if (getDayProgress(roundNo, day.daySeq).done) return;
  openModal(`
    <h2 class="card-title">🎉 오늘 말씀 듣기 완료!</h2>
    <p>${day.weekNo}주차 ${esc(day.weekdayLabel)} (${esc(day.title)}) 본문 듣기를 마치셨습니다.<br/>오늘 말씀 완독 스탬프를 찍을까요?</p>
    <div class="row-between" style="margin-top:16px">
      <button class="btn" id="tts-done-no">아니오</button>
      <button class="btn btn-primary" id="tts-done-yes">완독 스탬프 찍기</button>
    </div>
  `);
  document.getElementById('tts-done-no').onclick = closeModal;
  document.getElementById('tts-done-yes').onclick = () => {
    setDayProgress(roundNo, day.daySeq, { done: true });
    closeModal();
    showToast('수고하셨습니다! 오늘 분량을 완독하셨습니다. 😊');
    render();
  };
}

async function fetchBook(versionId, bookNo) {
  const key = `${versionId}:${bookNo}`;
  if (state.bookCache.has(key)) return state.bookCache.get(key);
  try {
    const res = await fetch(`./data/bible/${versionId}/${bookNo}.json`);
    if (!res.ok) return null;
    const data = await res.json();
    state.bookCache.set(key, data);
    return data;
  } catch {
    return null;
  }
}

async function fetchXrefs(bookNo) {
  if (state.xrefCache.has(bookNo)) return state.xrefCache.get(bookNo);
  try {
    const res = await fetch(`./data/xrefs/${bookNo}.json`);
    if (!res.ok) return {};
    const data = await res.json();
    state.xrefCache.set(bookNo, data);
    return data;
  } catch {
    return {};
  }
}

function showConfessionSheet(initialIdx = 0) {
  state.confessionIdx = initialIdx;
  const renderSheet = () => {
    const item = CONFESSIONS[state.confessionIdx];
    const segHtml = CONFESSIONS.map(
      (c, i) =>
        `<button class="seg-btn ${i === state.confessionIdx ? 'active' : ''}" data-cidx="${i}">${esc(c.key)}</button>`,
    ).join('');
    openModal(`
      <div class="seg-group">${segHtml}</div>
      <h2 class="card-title">${esc(item.title)}</h2>
      <p class="muted" style="margin-top:-4px">${esc(item.ref)}</p>
      <div class="divider"></div>
      <div style="white-space:pre-line; line-height:1.75; font-size:0.95rem">${esc(item.body)}</div>
    `);
    document.querySelectorAll('#modal-body [data-cidx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.confessionIdx = Number(btn.dataset.cidx);
        renderSheet();
      });
    });
  };
  renderSheet();
}

function showHelpSheet() {
  const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent);
  openModal(`
    <h2 class="card-title">📖 여러분도 성경을 1년에 1독 할 수 있습니다!</h2>
    <div class="card card-accent" style="font-size:0.88rem">
      나도성경일독은 본문을 읽기 전 <strong>[개관]</strong>으로 흐름을 잡고, 읽은 후 <strong>[묵상 질문]</strong>으로 말씀을 되새기며,
      주중 5일 통독 + 토요일 보충 + 주일 예배(5+2 리듬)로 지치지 않고 1독을 완주하도록 돕습니다.
    </div>
    <p><strong>1. 안식일 스트릭 보호:</strong> 토·일요일은 쉬더라도 평일 연속 통독 기록이 끊기지 않습니다.</p>
    <p><strong>2. 5개 공개 도메인 역본 대조:</strong> 개역한글·WEB·KJV·히브리어(WLC)·일본어 구어역을 한 화면에서 대조하고 관주·형광펜을 기록할 수 있습니다.</p>
    <p><strong>3. 아이폰 홈 화면에 추가 (${isIos ? '현재 iOS 기기' : 'Safari 안내'}):</strong><br/>
       Safari 하단 <strong>공유(↑)</strong> 버튼 → <strong>[홈 화면에 추가]</strong>를 누르면 일반 앱처럼 전체 화면으로 실행됩니다.</p>
    <div class="divider"></div>
    <p class="muted" style="text-align:center">© 2026 Kairos J. (Kairosys). All rights reserved.</p>
  `);
}

function renderToday(container) {
  const day = state.planMap.get(state.daySeq);
  if (!day) {
    container.innerHTML = '<div class="card">일독 데이터를 찾을 수 없습니다.</div>';
    return;
  }
  const roundNo = state.user.currentRound;
  const weekDays = state.plan.filter((d) => d.weekNo === day.weekNo);
  const completed = getCompletedSet(roundNo);
  const weekDone = weekDays.filter((d) => completed.has(d.daySeq)).length;
  const weekPct = Math.round((weekDone / weekDays.length) * 100);
  const streak = computeStreak(roundNo);
  const scheduled = computeScheduledDaySeq();
  const prog = getDayProgress(roundNo, day.daySeq);

  let topBanner = '';
  if (!state.user.startDate) {
    topBanner = `
      <div class="card card-accent row-between">
        <div>
          <div style="font-weight:700;font-size:0.9rem">🎯 오늘부터 1년 1독을 시작해 보세요!</div>
          <div class="muted" style="font-size:0.8rem">시작일을 지정하면 매일 오늘의 진도로 안내합니다.</div>
        </div>
        <button class="btn btn-primary btn-sm" id="btn-start-journey">1일차 시작</button>
      </div>`;
  } else if (scheduled && scheduled !== day.daySeq) {
    topBanner = `
      <div style="text-align:right;margin-bottom:8px">
        <button class="chip" id="btn-jump-today">📅 오늘 진도(${scheduled}일차)로 이동</button>
      </div>`;
  }

  const stripHtml = weekDays
    .map((d) => {
      const cls = ['day-pill'];
      if (d.daySeq === day.daySeq) cls.push('selected');
      if (completed.has(d.daySeq)) cls.push('done');
      const mark = completed.has(d.daySeq) ? '✓' : d.isBufferDay ? '🌿' : '·';
      return `<button class="${cls.join(' ')}" data-seq="${d.daySeq}">${esc(d.weekdayLabel)}<br/><span>${mark}</span></button>`;
    })
    .join('');

  const sundayChips =
    day.weekdayNo === 7
      ? `
      <div class="divider"></div>
      <div style="font-weight:700;font-size:0.86rem;margin-bottom:6px">주일 예배 · 신앙고백</div>
      <div class="row-wrap">
        ${CONFESSIONS.map((c, idx) => `<button class="chip" data-open-conf="${idx}">${esc(c.key)}</button>`).join('')}
      </div>`
      : '';

  const readingAction =
    !day.isBufferDay && day.startVerseCode > 0
      ? `<button class="btn btn-full" id="btn-open-reading" style="margin-bottom:12px">📖 오늘의 성경 본문 읽기</button>`
      : '';

  container.innerHTML = `
    ${topBanner}
    <div class="card">
      <div class="row-between">
        <div class="row-wrap">
          <span class="chip">제${roundNo}독 · ${day.weekNo}주 ${esc(day.weekdayLabel)}</span>
          <span class="chip">🔥 연속 ${streak}일</span>
        </div>
        <span class="chip selected">${weekPct}%</span>
      </div>
      <h2 style="margin:10px 0 6px;font-size:1.05rem">${esc(day.title)}</h2>
      <div class="weekday-strip">${stripHtml}</div>
      <div class="row-between">
        <button class="btn btn-sm" id="btn-prev-day" ${day.daySeq <= 1 ? 'disabled' : ''}>‹ 이전일</button>
        <span class="muted">${day.daySeq} / 364일차</span>
        <button class="btn btn-sm" id="btn-next-day" ${day.daySeq >= 364 ? 'disabled' : ''}>다음일 ›</button>
      </div>
    </div>

    <div class="card">
      <div class="row-between">
        <span class="card-title" style="margin:0">오늘의 성경 개관</span>
        <div class="row-wrap">
          <button class="btn btn-sm" id="btn-tts-overview">${state.speaking ? '⏹ 중지' : '🔊 듣기'}</button>
          <button class="btn btn-sm" id="btn-toggle-overview">${state.overviewExpanded ? '접기' : '펼치기'}</button>
        </div>
      </div>
      ${
        state.overviewExpanded
          ? `<p style="margin:10px 0 0;font-size:${state.user.overviewFontSize}px;line-height:1.68">${esc(day.overview)}</p>`
          : ''
      }
      ${sundayChips}
    </div>

    ${readingAction}

    <div class="card">
      <div class="card-title">묵상 워크북</div>
      ${day.q1 ? `<label class="q-label">Q1. ${esc(day.q1)}</label><textarea data-q="ans1" placeholder="묵상 내용을 기록하세요">${esc(prog.ans1)}</textarea>` : ''}
      ${day.q2 ? `<label class="q-label">Q2. ${esc(day.q2)}</label><textarea data-q="ans2" placeholder="묵상 내용을 기록하세요">${esc(prog.ans2)}</textarea>` : ''}
      ${day.q3 ? `<label class="q-label">Q3. ${esc(day.q3)}</label><textarea data-q="ans3" placeholder="묵상 내용을 기록하세요">${esc(prog.ans3)}</textarea>` : ''}
      ${day.q4 ? `<label class="q-label">Q4. ${esc(day.q4)}</label><textarea data-q="ans4" placeholder="묵상 내용을 기록하세요">${esc(prog.ans4)}</textarea>` : ''}
      <label class="q-label">자유 묵상 메모</label>
      <textarea data-q="memo" placeholder="오늘 받은 은혜와 기도를 기록하세요">${esc(prog.memo)}</textarea>
      <div style="margin-top:12px">
        <button class="btn btn-full ${prog.done ? '' : 'btn-primary'}" id="btn-toggle-done">
          ${prog.done ? '✅ 완독 완료 (취소하려면 터치)' : '오늘 말씀 완독 스탬프 찍기'}
        </button>
      </div>
    </div>
  `;

  document.getElementById('btn-start-journey')?.addEventListener('click', () => {
    const now = new Date();
    const iso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    state.user.startDate = iso;
    state.daySeq = 1;
    saveUserState();
    showToast('🎉 성경 1독 시작을 축하합니다! God Bless You!');
    render();
  });

  document.getElementById('btn-jump-today')?.addEventListener('click', () => {
    state.daySeq = scheduled;
    render();
  });

  container.querySelectorAll('[data-seq]').forEach((el) => {
    el.addEventListener('click', () => {
      state.daySeq = Number(el.dataset.seq);
      render();
    });
  });

  document.getElementById('btn-prev-day')?.addEventListener('click', () => {
    if (state.daySeq > 1) {
      state.daySeq--;
      render();
    }
  });

  document.getElementById('btn-next-day')?.addEventListener('click', () => {
    if (state.daySeq < 364) {
      state.daySeq++;
      render();
    }
  });

  document.getElementById('btn-toggle-overview')?.addEventListener('click', () => {
    state.overviewExpanded = !state.overviewExpanded;
    render();
  });

  document.getElementById('btn-tts-overview')?.addEventListener('click', () => {
    if (state.speaking) {
      stopSpeech();
      render();
    } else {
      speakText(day.overview, 'ko-KR');
    }
  });

  container.querySelectorAll('[data-open-conf]').forEach((el) => {
    el.addEventListener('click', () => showConfessionSheet(Number(el.dataset.openConf)));
  });

  document.getElementById('btn-open-reading')?.addEventListener('click', () => {
    const parsed = parseVerseCode(day.startVerseCode);
    state.user.readerBookNo = parsed.bookNo;
    state.user.readerChapter = parsed.chapter;
    saveUserState();
    state.tab = 2;
    render();
  });

  container.querySelectorAll('textarea[data-q]').forEach((ta) => {
    ta.addEventListener('input', () => {
      setDayProgress(roundNo, day.daySeq, { [ta.dataset.q]: ta.value });
    });
  });

  document.getElementById('btn-toggle-done')?.addEventListener('click', () => {
    const nextDone = !prog.done;
    setDayProgress(roundNo, day.daySeq, { done: nextDone });
    showToast(nextDone ? '수고하셨습니다! 오늘 분량을 완독하셨습니다. 😊' : '읽음 상태가 취소되었습니다.');
    render();
  });
}

function renderPlan(container) {
  const roundNo = state.user.currentRound;
  const rounds = state.user.rounds || [1];
  const completed = getCompletedSet(roundNo);
  const pct = ((completed.size / 364) * 100).toFixed(1);
  const streak = computeStreak(roundNo);

  const roundOptions = rounds
    .map((r) => `<option value="${r}" ${r === roundNo ? 'selected' : ''}>제${r}독</option>`)
    .join('');

  let heatmapHtml = '';
  if (state.showHeatmap) {
    const cols = [];
    for (let w = 0; w < 52; w++) {
      const cells = [];
      for (let d = 0; d < 7; d++) {
        const seq = w * 7 + d + 1;
        const done = completed.has(seq);
        const cls = ['hm-cell'];
        if (d >= 5) cls.push('weekend');
        if (done) cls.push('done');
        cells.push(`<div class="${cls.join(' ')}" title="${w + 1}주 ${d + 1}일차"></div>`);
      }
      cols.push(`<div class="hm-col">${cells.join('')}</div>`);
    }
    heatmapHtml = `<div class="heatmap">${cols.join('')}</div>`;
  }

  const weeks = [];
  for (let w = 1; w <= 52; w++) {
    const start = (w - 1) * 7 + 1;
    let doneCount = 0;
    for (let s = start; s < start + 7; s++) {
      if (completed.has(s)) doneCount++;
    }
    if (state.onlyIncomplete && doneCount === 7) continue;
    weeks.push(`
      <div class="week-card ${doneCount === 7 ? 'done' : ''}" data-week="${w}">
        <div style="font-weight:700;font-size:0.9rem">${w}주</div>
        <div class="muted" style="font-size:0.78rem">${doneCount}/7일</div>
      </div>`);
  }

  container.innerHTML = `
    <div class="card">
      <div class="row-between">
        <select id="sel-round" style="width:auto;font-weight:700">${roundOptions}</select>
        <div class="row-wrap">
          ${roundNo > 1 && completed.size === 0 ? `<button class="btn btn-sm" id="btn-undo-round">↩ 이전</button>` : ''}
          <button class="btn btn-sm" id="btn-add-round">⊕ 새 회독</button>
        </div>
      </div>
      <div class="row-between" style="margin-top:8px">
        <strong>달성률 ${pct}% (${completed.size}/364일)</strong>
        <span class="muted">🔥 연속 ${streak}일 통독 중</span>
      </div>
      <div class="row-between" style="margin-top:10px">
        <button class="chip ${state.onlyIncomplete ? 'selected' : ''}" id="btn-filter-inc">미완료 주차만</button>
        <button class="btn btn-sm" id="btn-toggle-hm">연간 통독 잔디 ${state.showHeatmap ? '▲' : '▼'}</button>
      </div>
      ${heatmapHtml}
    </div>
    <div class="week-grid">${weeks.join('')}</div>
  `;

  document.getElementById('sel-round').addEventListener('change', (e) => {
    state.user.currentRound = Number(e.target.value);
    saveUserState();
    render();
  });

  document.getElementById('btn-undo-round')?.addEventListener('click', () => {
    state.user.currentRound = roundNo - 1;
    saveUserState();
    render();
  });

  document.getElementById('btn-add-round').addEventListener('click', () => {
    const next = Math.max(...rounds) + 1;
    openModal(`
      <h2 class="card-title">새 회독(제${next}독) 시작</h2>
      <p>제${roundNo}독 기록(${completed.size}/364일)은 그대로 보관되며, 0%부터 제${next}독을 새로 시작합니다.</p>
      <div class="row-between" style="margin-top:16px">
        <button class="btn" id="m-cancel">취소</button>
        <button class="btn btn-primary" id="m-ok">제${next}독 시작하기</button>
      </div>
    `);
    document.getElementById('m-cancel').onclick = closeModal;
    document.getElementById('m-ok').onclick = () => {
      state.user.rounds.push(next);
      state.user.currentRound = next;
      state.daySeq = 1;
      saveUserState();
      closeModal();
      render();
    };
  });

  document.getElementById('btn-filter-inc').addEventListener('click', () => {
    state.onlyIncomplete = !state.onlyIncomplete;
    render();
  });

  document.getElementById('btn-toggle-hm').addEventListener('click', () => {
    state.showHeatmap = !state.showHeatmap;
    render();
  });

  container.querySelectorAll('[data-week]').forEach((el) => {
    el.addEventListener('click', () => {
      const w = Number(el.dataset.week);
      const days = state.plan.filter((d) => d.weekNo === w);
      openModal(`
        <h2 class="card-title">${w}주차 일독 목록</h2>
        ${days
          .map(
            (d) => `
          <div class="card" style="padding:10px;cursor:pointer" data-pick-seq="${d.daySeq}">
            <div class="row-between">
              <strong>${esc(d.weekdayLabel)}요일</strong>
              <span>${completed.has(d.daySeq) ? '✅ 완료' : '미완료'}</span>
            </div>
            <div class="muted" style="font-size:0.84rem">${esc(d.title)}</div>
          </div>`,
          )
          .join('')}
      `);
      document.querySelectorAll('[data-pick-seq]').forEach((dEl) => {
        dEl.addEventListener('click', () => {
          state.daySeq = Number(dEl.dataset.pickSeq);
          state.tab = 0;
          closeModal();
          render();
        });
      });
    });
  });
}

async function renderBibleReader(container) {
  const books = state.meta.books;
  const versions = state.meta.versions;
  const book = books.find((b) => b.bookNo === state.user.readerBookNo) || books[0];
  const chapter = Math.min(Math.max(1, state.user.readerChapter), book.chapterCount);
  state.user.readerChapter = chapter;

  const active = state.user.activeVersions.length ? state.user.activeVersions : ['krv'];
  const versionChips = versions
    .map(
      (v) =>
        `<button class="chip ${active.includes(v.versionId) ? 'selected' : ''}" data-vid="${v.versionId}">${esc(v.shortName)}</button>`,
    )
    .join('');

  container.innerHTML = `
    <div class="row-between" style="margin-bottom:8px">
      <button class="chip selected" id="btn-pick-book">${esc(book.nameKo)} ${chapter}장 ▾</button>
      <div class="row-wrap">
        <button class="btn btn-sm" id="btn-prev-ch">‹</button>
        <button class="btn btn-sm" id="btn-next-ch">›</button>
        <button class="btn btn-sm" id="btn-tts-ch">${state.speaking ? '⏹' : '🔊'}</button>
      </div>
    </div>
    <div class="row-wrap" style="margin-bottom:10px">${versionChips}</div>
    <div id="verses-box"><div class="loading-box">본문을 불러오는 중...</div></div>
  `;

  document.getElementById('btn-pick-book').onclick = () => showBookPicker(books, book);
  document.getElementById('btn-prev-ch').onclick = () => moveChapter(-1, books);
  document.getElementById('btn-next-ch').onclick = () => moveChapter(1, books);
  container.querySelectorAll('[data-vid]').forEach((btn) => {
    btn.onclick = () => {
      const vid = btn.dataset.vid;
      const list = [...active];
      if (list.includes(vid)) {
        if (list.length === 1) {
          showToast('최소 1개 역본은 선택해야 합니다.');
          return;
        }
        state.user.activeVersions = list.filter((x) => x !== vid);
      } else {
        state.user.activeVersions = [...list, vid];
      }
      saveUserState();
      render();
    };
  });

  const loaded = await Promise.all(active.map((vid) => fetchBook(vid, book.bookNo)));
  const byVerse = new Map();
  active.forEach((vid, i) => {
    const bookData = loaded[i];
    if (!bookData) return;
    const chRows = bookData[String(chapter)] || [];
    for (const [vNo, content] of chRows) {
      if (!byVerse.has(vNo)) byVerse.set(vNo, {});
      byVerse.get(vNo)[vid] = content;
    }
  });

  const sortedVerses = [...byVerse.keys()].sort((a, b) => a - b);
  const isDark = state.user.theme === 'dark';

  document.getElementById('btn-tts-ch').onclick = () => {
    if (state.speaking) {
      stopSpeech();
      render();
      return;
    }
    const primary = active[0];
    const vMeta = versions.find((v) => v.versionId === primary);
    const verseTexts = sortedVerses.map((vNo) => byVerse.get(vNo)[primary] || '');
    const langMap = { ko: 'ko-KR', en: 'en-US', ja: 'ja-JP', he: 'he-IL' };
    const todayDay = state.planMap.get(state.daySeq);
    const todayEnd = computeTodayEndChapter(state.daySeq);
    speakVersesSequentially(verseTexts, langMap[vMeta?.language] || 'ko-KR', () => {
      if (todayDay && todayEnd && book.bookNo === todayEnd.bookNo && chapter === todayEnd.chapter) {
        promptTtsReadingComplete(todayDay);
      }
    });
  };

  const versesBox = document.getElementById('verses-box');
  if (!versesBox) return;
  if (sortedVerses.length === 0) {
    versesBox.innerHTML = '<div class="card">선택하신 역본에 해당 장 본문이 없습니다. (예: 히브리어 WLC는 구약만 포함)</div>';
    return;
  }

  versesBox.innerHTML = sortedVerses
    .map((vNo) => {
      const verseCode = book.bookNo * 1000000 + chapter * 1000 + vNo;
      const hl = state.user.highlights[String(verseCode)];
      let bgStyle = '';
      if (hl && hl.color) {
        const pal = HIGHLIGHT_COLORS.find((c) => c.hex === hl.color);
        bgStyle = `style="background:${isDark ? pal?.darkHex || hl.color : hl.color}"`;
      }
      const textsHtml = active
        .map((vid) => {
          const text = byVerse.get(vNo)[vid];
          if (!text) return '';
          const vMeta = versions.find((v) => v.versionId === vid);
          return `<p class="verse-text ${vMeta?.isRtl ? 'rtl' : ''}" style="font-size:${state.user.bodyFontSize}px">${esc(text)}</p>`;
        })
        .join('');
      const noteHtml = hl && hl.note ? `<div class="muted" style="font-weight:600">📝 ${esc(hl.note)}</div>` : '';
      return `
        <div class="verse-card" ${bgStyle} data-vcode="${verseCode}" data-vno="${vNo}">
          <div class="verse-no">${chapter}:${vNo}</div>
          ${textsHtml}
          ${noteHtml}
        </div>`;
    })
    .join('');

  versesBox.querySelectorAll('[data-vcode]').forEach((card) => {
    card.addEventListener('click', () => {
      const verseCode = Number(card.dataset.vcode);
      const vNo = Number(card.dataset.vno);
      const primary = active[0];
      const text = byVerse.get(vNo)[primary] || Object.values(byVerse.get(vNo))[0] || '';
      openVerseSheet(book, chapter, vNo, verseCode, text);
    });
  });
}

function moveChapter(delta, books) {
  let bno = state.user.readerBookNo;
  let ch = state.user.readerChapter + delta;
  const curr = books.find((b) => b.bookNo === bno) || books[0];
  if (ch < 1) {
    if (bno > 1) {
      bno--;
      const prev = books.find((b) => b.bookNo === bno);
      ch = prev.chapterCount;
    } else {
      ch = 1;
    }
  } else if (ch > curr.chapterCount) {
    if (bno < 66) {
      bno++;
      ch = 1;
    } else {
      ch = curr.chapterCount;
    }
  }
  state.user.readerBookNo = bno;
  state.user.readerChapter = ch;
  saveUserState();
  render();
}

function showBookPicker(books, currentBook) {
  let selectedBook = currentBook;
  const renderPicker = () => {
    const ot = books.filter((b) => b.testament === 'OT');
    const nt = books.filter((b) => b.testament === 'NT');
    const chBtns = Array.from({ length: selectedBook.chapterCount }, (_, i) => i + 1)
      .map((c) => `<button class="chip ${c === state.user.readerChapter && selectedBook.bookNo === currentBook.bookNo ? 'selected' : ''}" data-pch="${c}">${c}</button>`)
      .join('');
    openModal(`
      <div class="row-wrap" style="margin-bottom:10px">
        <span class="muted">부록:</span>
        ${CONFESSIONS.map((c, i) => `<button class="chip" data-pconf="${i}">${esc(c.key)}</button>`).join('')}
      </div>
      <div class="card-title">성경 권 선택 (${esc(selectedBook.nameKo)})</div>
      <div class="muted" style="margin-bottom:4px">구약</div>
      <div class="row-wrap" style="margin-bottom:10px">
        ${ot.map((b) => `<button class="chip ${b.bookNo === selectedBook.bookNo ? 'selected' : ''}" data-pbno="${b.bookNo}">${esc(b.nameKo)}</button>`).join('')}
      </div>
      <div class="muted" style="margin-bottom:4px">신약</div>
      <div class="row-wrap" style="margin-bottom:12px">
        ${nt.map((b) => `<button class="chip ${b.bookNo === selectedBook.bookNo ? 'selected' : ''}" data-pbno="${b.bookNo}">${esc(b.nameKo)}</button>`).join('')}
      </div>
      <div class="card-title">${esc(selectedBook.nameKo)} 장 선택</div>
      <div class="row-wrap">${chBtns}</div>
    `);
    document.querySelectorAll('[data-pconf]').forEach((b) => {
      b.onclick = () => showConfessionSheet(Number(b.dataset.pconf));
    });
    document.querySelectorAll('[data-pbno]').forEach((b) => {
      b.onclick = () => {
        selectedBook = books.find((x) => x.bookNo === Number(b.dataset.pbno));
        renderPicker();
      };
    });
    document.querySelectorAll('[data-pch]').forEach((b) => {
      b.onclick = () => {
        state.user.readerBookNo = selectedBook.bookNo;
        state.user.readerChapter = Number(b.dataset.pch);
        saveUserState();
        closeModal();
        render();
      };
    });
  };
  renderPicker();
}

async function openVerseSheet(book, chapter, vNo, verseCode, text) {
  const existing = state.user.highlights[String(verseCode)] || { color: null, note: '' };
  let pickedColor = existing.color;
  const xrefsMap = await fetchXrefs(book.bookNo);
  const targets = xrefsMap[String(verseCode)] || [];

  const colorDots = HIGHLIGHT_COLORS.map(
    (c) => `<button class="hl-dot ${pickedColor === c.hex ? 'active' : ''}" style="background:${c.hex}" data-hl="${c.hex}" title="${c.label}"></button>`,
  ).join('');

  const xrefHtml = targets.length
    ? targets
        .map((tCode) => {
          const p = parseVerseCode(tCode);
          const tb = state.meta.books.find((b) => b.bookNo === p.bookNo);
          return `<button class="chip" data-jump="${tCode}">${esc(tb?.nameKo || p.bookNo)} ${p.chapter}:${p.verse}</button>`;
        })
        .join('')
    : '<span class="muted">연결된 관주 구절이 없습니다.</span>';

  openModal(`
    <h2 class="card-title">${esc(book.nameKo)} ${chapter}:${vNo}</h2>
    <p style="margin-top:0">${esc(text)}</p>
    <div style="font-weight:700;font-size:0.85rem">형광펜 색상</div>
    <div class="hl-colors">
      ${colorDots}
      <button class="btn btn-sm" id="btn-hl-clear">지우기</button>
    </div>
    <input type="text" id="inp-hl-note" value="${esc(existing.note)}" placeholder="구절 한줄 메모..." />
    <div class="row-between" style="margin-top:10px">
      <button class="btn btn-sm" id="btn-share-verse">말씀 공유</button>
      <button class="btn btn-primary btn-sm" id="btn-save-hl">저장</button>
    </div>
    <div class="divider"></div>
    <div class="card-title">🔗 관련 관주 말씀 (${targets.length}건)</div>
    <div class="row-wrap">${xrefHtml}</div>
  `);

  document.querySelectorAll('[data-hl]').forEach((dot) => {
    dot.onclick = () => {
      pickedColor = dot.dataset.hl;
      document.querySelectorAll('[data-hl]').forEach((d) => d.classList.toggle('active', d.dataset.hl === pickedColor));
    };
  });

  document.getElementById('btn-hl-clear').onclick = () => {
    delete state.user.highlights[String(verseCode)];
    saveUserState();
    closeModal();
    render();
  };

  document.getElementById('btn-save-hl').onclick = () => {
    const note = document.getElementById('inp-hl-note').value.trim();
    if (!pickedColor && !note) {
      delete state.user.highlights[String(verseCode)];
    } else {
      state.user.highlights[String(verseCode)] = {
        color: pickedColor || '#FEF08A',
        note,
        bookNo: book.bookNo,
        chapter,
        verse: vNo,
        text,
      };
    }
    saveUserState();
    closeModal();
    showToast('형광펜 및 메모가 저장되었습니다.');
    render();
  };

  document.getElementById('btn-share-verse').onclick = () => {
    const shareMsg = `${text}\n- ${book.nameKo} ${chapter}:${vNo} (나도성경일독)`;
    if (navigator.share) {
      navigator.share({ text: shareMsg }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(shareMsg);
      showToast('구절이 클립보드에 복사되었습니다.');
    }
  };

  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.onclick = () => {
      const p = parseVerseCode(Number(btn.dataset.jump));
      state.user.readerBookNo = p.bookNo;
      state.user.readerChapter = p.chapter;
      saveUserState();
      closeModal();
      render();
    };
  });
}

function renderLibrary(container) {
  const segs = [
    ['notes', '묵상노트'],
    ['highlights', '형광펜'],
    ['confession', '신앙고백'],
    ['settings', '설정'],
  ];
  const segHtml = `<div class="seg-group">${segs
    .map(([k, label]) => `<button class="seg-btn ${state.libSeg === k ? 'active' : ''}" data-lseg="${k}">${label}</button>`)
    .join('')}</div>`;

  let bodyHtml = '';
  if (state.libSeg === 'notes') {
    const roundNo = state.user.currentRound;
    const prefix = `${roundNo}:`;
    const entries = Object.entries(state.user.progress)
      .filter(([k, v]) => k.startsWith(prefix) && (v.done || v.ans1 || v.ans2 || v.ans3 || v.ans4 || v.memo))
      .map(([k, v]) => ({ seq: Number(k.slice(prefix.length)), ...v }))
      .sort((a, b) => a.seq - b.seq);

    bodyHtml = `
      <button class="btn btn-primary btn-full no-print" id="btn-print-pdf" style="margin-bottom:12px">🖨️ 제${roundNo}독 묵상록 PDF 저장 / 인쇄</button>
      ${
        entries.length === 0
          ? '<div class="card muted" style="text-align:center;padding:24px">투데이 탭에서 묵상 질문이나 완료 스탬프를 기록하면 이곳에 모입니다.</div>'
          : entries
              .map((e) => {
                const d = state.planMap.get(e.seq);
                if (!d) return '';
                return `
                <div class="card" data-go-seq="${d.daySeq}" style="cursor:pointer">
                  <div class="row-between">
                    <strong>[${d.weekNo}주 ${esc(d.weekdayLabel)}] ${esc(d.title)}</strong>
                    <span>${e.done ? '✅' : '📝'}</span>
                  </div>
                  ${e.ans1 ? `<div class="muted">Q1. ${esc(e.ans1)}</div>` : ''}
                  ${e.ans2 ? `<div class="muted">Q2. ${esc(e.ans2)}</div>` : ''}
                  ${e.ans3 ? `<div class="muted">Q3. ${esc(e.ans3)}</div>` : ''}
                  ${e.ans4 ? `<div class="muted">Q4. ${esc(e.ans4)}</div>` : ''}
                  ${e.memo ? `<div class="muted">📝 ${esc(e.memo)}</div>` : ''}
                </div>`;
              })
              .join('')
      }`;
  } else if (state.libSeg === 'highlights') {
    const items = Object.entries(state.user.highlights).sort((a, b) => Number(a[0]) - Number(b[0]));
    bodyHtml =
      items.length === 0
        ? '<div class="card muted" style="text-align:center;padding:24px">성경본문 탭에서 구절을 터치해 색상 형광펜과 메모를 저장해 보세요.</div>'
        : items
            .map(([code, hl]) => {
              const b = state.meta.books.find((x) => x.bookNo === hl.bookNo);
              return `
              <div class="card" data-hl-jump="${code}" style="cursor:pointer">
                <div class="row-between">
                  <strong>${esc(b?.nameKo || hl.bookNo)} ${hl.chapter}:${hl.verse}</strong>
                  <span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${hl.color}"></span>
                </div>
                ${hl.text ? `<div class="muted">${esc(hl.text)}</div>` : ''}
                ${hl.note ? `<div style="font-weight:600;margin-top:4px">📝 ${esc(hl.note)}</div>` : ''}
              </div>`;
            })
            .join('');
  } else if (state.libSeg === 'confession') {
    const item = CONFESSIONS[state.confessionIdx];
    bodyHtml = `
      <div class="seg-group">
        ${CONFESSIONS.map((c, i) => `<button class="seg-btn ${i === state.confessionIdx ? 'active' : ''}" data-icidx="${i}">${esc(c.key)}</button>`).join('')}
      </div>
      <div class="card">
        <h2 class="card-title">${esc(item.title)}</h2>
        <p class="muted" style="margin-top:-4px">${esc(item.ref)}</p>
        <div class="divider"></div>
        <div style="white-space:pre-line;line-height:1.78;font-size:0.95rem">${esc(item.body)}</div>
      </div>`;
  } else {
    bodyHtml = `
      <div class="card">
        <div class="card-title">화면 테마 및 글꼴 크기</div>
        <div class="seg-group">
          <button class="seg-btn ${state.user.theme === 'light' ? 'active' : ''}" data-theme-pick="light">라이트</button>
          <button class="seg-btn ${state.user.theme === 'papyrus' ? 'active' : ''}" data-theme-pick="papyrus">파피루스</button>
          <button class="seg-btn ${state.user.theme === 'dark' ? 'active' : ''}" data-theme-pick="dark">다크</button>
        </div>
        <label class="q-label">본문 글꼴 (${state.user.bodyFontSize}pt)</label>
        <input type="range" id="rng-body" min="13" max="24" value="${state.user.bodyFontSize}" style="width:100%" />
        <label class="q-label">개관 글꼴 (${state.user.overviewFontSize}pt)</label>
        <input type="range" id="rng-over" min="12" max="22" value="${state.user.overviewFontSize}" style="width:100%" />
      </div>

      <div class="card">
        <div class="card-title">진도 백업 및 초기화</div>
        <div class="row-wrap">
          <button class="btn btn-sm" id="btn-export-json">💾 백업 내보내기(JSON)</button>
          <button class="btn btn-sm" id="btn-import-json">📂 백업 불러오기</button>
          <button class="btn btn-sm" id="btn-reset-round" style="color:#c62828">↺ 현재 회독 초기화</button>
        </div>
        <input type="file" id="inp-import-file" accept=".json" style="display:none" />
      </div>

      <div class="card card-accent">
        <div class="card-title">🍎 아이폰(iOS) 홈 화면에 앱으로 설치하기</div>
        <p class="muted" style="margin:0">
          Safari 하단 <strong>공유(↑)</strong> 버튼 → <strong>[홈 화면에 추가]</strong>를 누르면 바탕화면에 앱 아이콘이 생성되어 주소창 없이 실행됩니다.
        </p>
      </div>

      <div class="card">
        <div class="card-title">앱 정보 및 저작권</div>
        <p style="margin:4px 0"><strong>나도성경일독 (me2Bible) Web/PWA v2.0.0</strong></p>
        <p class="muted" style="margin:4px 0">© 2026 Kairos J. (Kairosys). All rights reserved.</p>
        <p class="muted" style="margin:4px 0">개발자 블로그: <a href="https://blog.naver.com/kairosys" target="_blank" rel="noopener noreferrer">blog.naver.com/kairosys</a></p>
      </div>`;
  }

  container.innerHTML = segHtml + bodyHtml;

  container.querySelectorAll('[data-lseg]').forEach((btn) => {
    btn.onclick = () => {
      state.libSeg = btn.dataset.lseg;
      render();
    };
  });

  document.getElementById('btn-print-pdf')?.addEventListener('click', () => window.print());

  container.querySelectorAll('[data-go-seq]').forEach((el) => {
    el.onclick = () => {
      state.daySeq = Number(el.dataset.goSeq);
      state.tab = 0;
      render();
    };
  });

  container.querySelectorAll('[data-hl-jump]').forEach((el) => {
    el.onclick = () => {
      const p = parseVerseCode(Number(el.dataset.hlJump));
      state.user.readerBookNo = p.bookNo;
      state.user.readerChapter = p.chapter;
      saveUserState();
      state.tab = 2;
      render();
    };
  });

  container.querySelectorAll('[data-icidx]').forEach((btn) => {
    btn.onclick = () => {
      state.confessionIdx = Number(btn.dataset.icidx);
      render();
    };
  });

  container.querySelectorAll('[data-theme-pick]').forEach((btn) => {
    btn.onclick = () => {
      state.user.theme = btn.dataset.themePick;
      saveUserState();
      applyTheme();
      render();
    };
  });

  document.getElementById('rng-body')?.addEventListener('input', (e) => {
    state.user.bodyFontSize = Number(e.target.value);
    saveUserState();
  });

  document.getElementById('rng-over')?.addEventListener('input', (e) => {
    state.user.overviewFontSize = Number(e.target.value);
    saveUserState();
  });

  document.getElementById('btn-export-json')?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state.user, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `me2bible_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  });

  document.getElementById('btn-import-json')?.addEventListener('click', () => {
    document.getElementById('inp-import-file').click();
  });

  document.getElementById('inp-import-file')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      state.user = { ...state.user, ...parsed };
      saveUserState();
      applyTheme();
      showToast('백업 데이터를 복원했습니다.');
      render();
    } catch {
      showToast('올바른 백업 JSON 파일이 아닙니다.');
    }
  });

  document.getElementById('btn-reset-round')?.addEventListener('click', () => {
    const roundNo = state.user.currentRound;
    if (!confirm(`제${roundNo}독의 읽음 표시를 초기화할까요?`)) return;
    const prefix = `${roundNo}:`;
    for (const k of Object.keys(state.user.progress)) {
      if (k.startsWith(prefix)) {
        state.user.progress[k].done = false;
      }
    }
    saveUserState();
    showToast(`제${roundNo}독 진행률이 초기화되었습니다.`);
    render();
  });
}

function render() {
  document.getElementById('app-title').textContent = TAB_TITLES[state.tab];
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.tab) === state.tab);
  });
  const container = document.getElementById('main-content');
  if (state.tab === 0) renderToday(container);
  else if (state.tab === 1) renderPlan(container);
  else if (state.tab === 2) renderBibleReader(container);
  else renderLibrary(container);
}

async function bootstrap() {
  applyTheme();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  document.getElementById('modal-backdrop').addEventListener('click', (e) => {
    if (e.target.id === 'modal-backdrop') closeModal();
  });

  document.getElementById('btn-help').addEventListener('click', showHelpSheet);
  document.getElementById('btn-share-app').addEventListener('click', () => {
    const msg =
      '나도성경일독 (me2Bible 2.0) 앱을 추천합니다!\n' +
      '"이와 같이 우리 많은 사람이 그리스도 안에서 한 몸이 되어 서로 지체가 되었느니라" (롬 12:5)\n\n' +
      '📥 다운로드 및 아이폰/웹 안내:\nhttps://kairos67.github.io/';
    if (navigator.share) {
      navigator.share({ title: '나도성경일독 (me2Bible)', text: msg, url: 'https://kairos67.github.io/' }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(msg);
      showToast('추천 링크가 복사되었습니다.');
    }
  });

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tab = Number(btn.dataset.tab);
      render();
    });
  });

  try {
    const [metaRes, planRes] = await Promise.all([fetch('./data/meta.json'), fetch('./data/plan.json')]);
    state.meta = await metaRes.json();
    state.plan = await planRes.json();
    state.plan.forEach((d) => state.planMap.set(d.daySeq, d));
    const scheduled = computeScheduledDaySeq();
    if (scheduled) state.daySeq = scheduled;
    render();
  } catch {
    document.getElementById('main-content').innerHTML =
      '<div class="card">데이터를 불러오지 못했습니다. 새로고침해 주세요.</div>';
  }
}

bootstrap();
