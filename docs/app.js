'use strict';
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const key = 'mankiw-study-v1';
const labels = {quiz: '간단한 퀴즈', application: '응용 문제', ox: '개념 OX'};
const ranges = {};
const focusKey = 'mankiw-final-focus-v1';
const focusIds = ["10-quiz-2","10-quiz-5","10-application-9","11-quiz-2","11-quiz-4","11-application-7","21-quiz-5","21-quiz-10","23-quiz-7","23-application-9","24-quiz-4","24-quiz-7","26-quiz-4","26-quiz-7","26-application-5","27-quiz-1","27-quiz-5","27-application-9"];
const focusOverrides = {"10-application-9":{"id":"10-application-9","prompt":"세 공장의 현재 배출량은 A 30, B 40, C 20단위다. 1단위 감축비용은 각각 20, 30, 10달러로 일정하다. 배출 상한을 총 60단위로 낮추려고 공장마다 20단위의 배출권을 지급했다. 거래를 허용할 때 어느 공장이 얼마나 감축하고 거래하며, 감축비용은 얼마인가? 거래 금지 시 비용 증가분도 구하시오.","explanation":"총 30단위 감축이 필요하다. 최저비용으로는 C가 20, A가 10, B는 0을 감축한다. C가 남는 배출권 20개를 B에 팔고, A는 자기 몫을 쓴다. 감축비용 20×10 + 10×20 = 400달러. 거래 금지 시 A 10, B 20을 감축해 800달러이므로 400달러가 더 든다.","statement":"세 공장의 현재 배출량은 A 30, B 40, C 20단위다. 1단위 감축비용은 각각 20, 30, 10달러로 일정하다. 배출 상한을 총 60단위로 낮추려고 공장마다 20단위의 배출권을 지급했다. 거래를 허용할 때 어느 공장이 얼마나 감축하고 거래하며, 감축비용은 얼마인가? 거래 금지 시 비용 증가분도 구하시오.","images":[],"restored":false,"source":"교재 사진에서 확인한 유형 · 지문 재구성","explanationSource":"학습용 자체 작성 해설"},"11-application-7":{"id":"11-application-7","prompt":"두 도시가 각각 비용 360달러의 공동 행사를 검토한다. 첫 도시 주민 세 명의 지불의사액은 50·100·300달러, 둘째 도시는 20·140·160달러다. 도시별로 (1) 비용·편익 분석 결과, (2) 비용을 3명이 똑같이 부담할 때 다수결 결과를 구하고, 두 판단이 다른 이유를 설명하시오.","explanation":"첫 도시 편익 450 > 비용 360으로 시행이 효율적이다. 개인 부담은 120이므로 300인 사람만 찬성하여 부결된다. 둘째 도시 편익은 320 < 360으로 시행하지 않는 편이 효율적이지만, 140과 160인 두 명이 찬성해 가결된다. 다수결은 사람 수를 세고 비용·편익 분석은 편익과 비용의 크기를 비교한다.","statement":"두 도시가 각각 비용 360달러의 공동 행사를 검토한다. 첫 도시 주민 세 명의 지불의사액은 50·100·300달러, 둘째 도시는 20·140·160달러다. 도시별로 (1) 비용·편익 분석 결과, (2) 비용을 3명이 똑같이 부담할 때 다수결 결과를 구하고, 두 판단이 다른 이유를 설명하시오.","images":[],"restored":false,"source":"교재 사진에서 확인한 유형 · 지문 재구성","explanationSource":"학습용 자체 작성 해설"},"23-application-9":{"id":"23-application-9","prompt":"같은 해에 국내 농가가 밀을 100달러에 방앗간에 팔았다. 방앗간은 만든 밀가루를 150달러에 제과점으로 넘겼고, 제과점은 빵을 만들어 가계에 180달러에 판매했다. 제시된 재료 외에는 중간 투입물이 없다. (1) 최종재 방식 GDP, (2) 생산 단계별 부가가치, (3) 부가가치 합계가 GDP와 같은 이유를 설명하시오.","explanation":"(1) 최종재인 빵만 포함하여 GDP는 180달러다. (2) 농가 100, 방앗간 150−100=50, 제과점 180−150=30달러. (3) 부가가치 합계 100+50+30=180달러. 밀·밀가루의 가치는 이미 빵 가격 안에 들어 있으므로 모든 판매액 430달러를 합하면 중복계산이다.","statement":"같은 해에 국내 농가가 밀을 100달러에 방앗간에 팔았다. 방앗간은 만든 밀가루를 150달러에 제과점으로 넘겼고, 제과점은 빵을 만들어 가계에 180달러에 판매했다. 제시된 재료 외에는 중간 투입물이 없다. (1) 최종재 방식 GDP, (2) 생산 단계별 부가가치, (3) 부가가치 합계가 GDP와 같은 이유를 설명하시오.","images":[],"restored":false,"source":"교재 사진에서 확인한 유형 · 지문 재구성","explanationSource":"학습용 자체 작성 해설"},"29-16":{"id":"29-16","chapter":29,"kind":"quiz","answer":"b","prompt":"다른 조건이 같을 때, 중앙은행의 다음 조치 중 통화량을 줄이는 방향으로 작용하는 것은?","options":["공개시장에서 국채 매입","은행 지급준비금에 지급하는 이자율 인상","지급준비율 인하","중앙은행 대출금리 인하"],"explanation":"지급준비금 이자율이 높아지면 은행은 준비금을 더 보유할 유인이 커집니다. 대출과 예금 창출이 감소하는 방향으로 작용합니다.","statement":"다른 조건이 같을 때, 중앙은행의 다음 조치 중 통화량을 줄이는 방향으로 작용하는 것은?","images":[],"restored":true,"source":"수강생 후기 기반 복원 · 공식 원문 아님","explanationSource":"학습용 자체 작성 해설"},"30-07":{"id":"30-07","chapter":30,"kind":"quiz","answer":"d","prompt":"명목 GDP가 400, 실질 GDP가 200, 통화량이 100이다. 물가수준(P)을 비율로 표시할 때 P와 화폐유통속도(V)는 각각 얼마인가?","options":["P=0.5, V=2","P=2, V=2","P=4, V=2","P=2, V=4"],"explanation":"P = 명목 GDP ÷ 실질 GDP = 400 ÷ 200 = 2. MV = PY에서 V = 명목 GDP ÷ 통화량 = 400 ÷ 100 = 4입니다.","statement":"명목 GDP가 400, 실질 GDP가 200, 통화량이 100이다. 물가수준(P)을 비율로 표시할 때 P와 화폐유통속도(V)는 각각 얼마인가?","images":[],"restored":true,"source":"수강생 후기 기반 복원 · 공식 원문 아님","explanationSource":"학습용 자체 작성 해설"}};

const priorExamIds = new Set(["10-quiz-2","10-quiz-5","10-application-9","11-quiz-2","11-quiz-4","11-application-7","21-quiz-5","21-quiz-10","23-quiz-7","23-application-9","24-quiz-4","24-quiz-7","26-quiz-4","26-quiz-7","26-application-5","27-quiz-1","27-quiz-5","27-application-9"]);
const priorExamBadge = q => activeRange !== 'midterm' && q.restored
  ? ' <span class="topic-pill" title="수강생 후기 기반 복원 · 공식 원문 아님">기출·복원</span>'
  : activeRange !== 'midterm' && priorExamIds.has(q.id)
  ? ' <span class="topic-pill" title="수강생 시험 후기 기준" aria-label="기출 (수강생 시험 후기 기준)">기출</span>' : '';
let activeRange, rangeRequest = 0;
let fullRecords = {}, focusRecords = {};
const readRecords = name => { try { const x = JSON.parse(localStorage.getItem(name) || '{}'); return x && typeof x === 'object' && !Array.isArray(x) ? x : {}; } catch { return {}; } };
fullRecords = readRecords(key);
focusRecords = readRecords(focusKey);
for (const value of Object.values(focusRecords)) if (value && value.checked && value.done === undefined) value.done = true;
let data, chapter = 'all', kind = 'all', filter = 'all', selected = null, order = null, records = {}, reviewId = null;
records = fullRecords;
const safe = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const paragraphs = s => String(s || '').split('\n').map(p => `<p>${safe(p)}</p>`).join('');
const record = q => records[q.id] || {};
const sourceLinks = q => q.references?.map(({title, url}) => `<p><a href="${safe(url)}" target="_blank" rel="noopener noreferrer">${safe(title)}</a></p>`).join('') || '';
const autoGraded = q => q.kind === 'quiz' || q.kind === 'ox';
const choices = q => q.kind === 'ox' ? ['o', 'x'] : q.answerChoices || ['a', 'b', 'c', 'd'];
function save() {
  try { localStorage.setItem(activeRange === 'focus' ? focusKey : key, JSON.stringify(records)); }
  catch { toast('저장 공간이 부족합니다. 학습 기록을 내보내 주세요.'); }
}
function update(id, patch) {
  records[id] = {...records[id], ...patch};
  save(); stats();
}
let toastTimer;
function toast(message) {
  clearTimeout(toastTimer);
  $('#toast').textContent = message;
  $('#toast').style.display = 'block';
  toastTimer = setTimeout(() => { $('#toast').style.display = 'none'; }, 3000);
}
function questions() {
  let qs = data.questions.filter(q => (chapter === 'all' || q.chapter === chapter) && (kind === 'all' || q.kind === kind));
  qs = qs.filter(q => {
    const r = record(q);
    return q.id === reviewId || filter === 'all' || filter === 'new' && !r.done ||
      filter === 'wrong' && autoGraded(q) && r.checked && r.choice !== q.answer ||
      filter === 'bookmarked' && r.bookmark;
  });
  if (order) {
    const positions = new Map(order.map((id, i) => [id, i]));
    qs.sort((a, b) => positions.get(a.id) - positions.get(b.id));
  }
  return qs;
}
function stats() {
  const all = data.questions;
  const done = all.filter(q => record(q).done).length;
  const checked = all.filter(q => autoGraded(q) && record(q).checked);
  const correct = checked.filter(q => record(q).choice === q.answer).length;
  const p = all.length ? Math.round(done / all.length * 100) : 0;
  $('#done').textContent = done;
  $('#total').textContent = all.length;
  $('#percent').textContent = `${p}%`;
  $('#ring').style.background = `conic-gradient(var(--green) ${p}%,#d3dbc8 ${p}%)`;
  $('#score').textContent = checked.length ? `${activeRange === 'final' ? '퀴즈' : '퀴즈·OX'} ${checked.length}문제 채점 · ${correct}문제 정답` : '차근차근 시작해 보세요';
}
function navigation() {
  const counts = ch => data.questions.filter(q => ch === 'all' || q.chapter === ch).length;
  $('#chapters').innerHTML = [['all', '전체 범위'], ...Object.entries(data.chapters).map(([n, t]) => [+n, t])]
    .map(([n, t]) => `<button data-chapter="${n}" data-label="${n}장${n === 2 ? ' 일부' : ''}" class="${chapter === n ? 'active' : ''}" aria-pressed="${chapter === n}"><span>${n === 'all' ? 'ALL' : String(n).padStart(2, '0')}</span>${safe(t)} <span>${counts(n)}</span></button>`).join('');
  $$('#chapters button').forEach(b => { b.onclick = () => {
    chapter = b.dataset.chapter === 'all' ? 'all' : +b.dataset.chapter;
    selected = null; order = null; reviewId = null; render();
  }; });
}
function render() {
  navigation(); stats();
  const qs = questions();
  if (!qs.some(q => q.id === selected)) selected = qs[0]?.id;
  $('#section-title').textContent = chapter === 'all' ? '전체 문제' : `${chapter}장 · ${data.chapters[chapter]}`;
  $('#count').textContent = `${qs.length}문제`;
  const note = data.chapterNotes?.[chapter];
  $('#scope-note').hidden = !note;
  $('#scope-note').textContent = note || '';
  const concept = data.concepts?.[chapter];
  $('#concept').hidden = !concept;
  $('#concept').innerHTML = concept ? `<summary>범위 개념 정리 · ${safe(concept.title)}</summary><div><span class="note">${safe(concept.source)} · 학습용 보충 설명</span>${concept.paragraphs.map(p => `<p>${safe(p)}</p>`).join('')}</div>` : '';
  $('#question-list').innerHTML = qs.map(q => {
    const r = record(q);
    const icon = r.bookmark ? '★' : r.done ? autoGraded(q) && r.choice !== q.answer ? '↻' : '✓' : '○';
    return `<button data-id="${q.id}" class="${selected === q.id ? 'selected' : ''}" aria-pressed="${selected === q.id}"><span><small>${q.chapter}장 · ${labels[q.kind]}</small>문제 ${q.number}${priorExamBadge(q)}${q.topic ? `<small class="topic">${safe(q.topic)}</small>` : ''}</span><span class="status">${icon}</span></button>`;
  }).join('');
  $$('#question-list button').forEach(b => { b.onclick = () => { selected = b.dataset.id; reviewId = null; render(); }; });
  card(qs);
}
function explanation(q, checked) {
  if (!q.explanation || autoGraded(q) && !checked) return '';
  return `<details class="explanation" ${autoGraded(q) ? 'open' : ''}><summary>${q.kind === 'application' ? '해설 보기 · 풀이 과정과 판단 근거' : '해설 · 왜 이 답일까요?'}</summary><div class="explanation-body">${paragraphs(q.explanation)}${sourceLinks(q)}<span class="note">${safe(q.explanationSource)}</span></div></details>`;
}
function card(qs) {
  const q = qs.find(q => q.id === selected);
  if (!q) {
    $('#card').innerHTML = '<div class="empty">이 조건에 해당하는 문제가 없습니다.<br>다른 장이나 학습 상태를 선택해 보세요.</div>';
    return;
  }
  const r = record(q), index = qs.indexOf(q), graded = autoGraded(q);
  const meta = q.source || `${q.chapter}장 ${data.chapters[q.chapter]} · 교재 ${[...new Set(q.pages.map(p => p - 26))].join(', ')}쪽 (PDF ${[...new Set(q.pages)].join(', ')}쪽)`;
  const prompt = q.statement && q.kind !== 'ox'
    ? `<div class="ox-prompt">${paragraphs(q.statement)}${q.options ? `<ol type="A">${q.options.map(s => `<li>${safe(s)}</li>`).join('')}</ol>` : ''}</div>`
    : q.kind === 'ox'
    ? `<div class="ox-prompt">${q.topic ? `<span class="topic-pill">${safe(q.topic)}</span>` : ''}<p>${safe(q.statement)}</p><span class="note">문장이 옳으면 O, 틀리면 X를 선택하세요.</span></div>`
    : `<div class="source-images">${q.images.map((src, i) => `<img src="${safe(src)}" alt="${q.chapter}장 ${labels[q.kind]} ${q.number} 원문 ${i + 1}" loading="eager">`).join('')}</div>`;
  $('#card').innerHTML = `
    <div class="card-top"><span class="badge">CHAPTER ${String(q.chapter).padStart(2, '0')} · ${q.kind === 'ox' ? 'CONCEPT OX' : q.kind === 'quiz' ? 'QUICK QUIZ' : 'APPLICATION'}</span><button class="bookmark" id="bookmark" aria-label="북마크 ${r.bookmark ? '해제' : '추가'}" aria-pressed="${!!r.bookmark}">${r.bookmark ? '★' : '☆'}</button></div>
    <h2>${labels[q.kind]} ${q.number}${priorExamBadge(q)}</h2><div class="meta">${safe(meta)}</div>${prompt}
    ${graded ? `<div class="choices ${q.kind === 'ox' ? 'ox-choices' : ''}" role="group" aria-label="답 선택">${choices(q).map(c => `<button data-choice="${c}" aria-pressed="${r.choice === c}" class="${r.choice === c ? 'chosen' : ''} ${r.checked && c === q.answer ? 'correct' : ''} ${r.checked && c === r.choice && c !== q.answer ? 'incorrect' : ''}">${c.toUpperCase()}${q.kind === 'ox' ? `<small>${c === 'o' ? '옳다' : '틀리다'}</small>` : ''}</button>`).join('')}</div>
    <div class="actions"><button id="check" class="primary">${r.checked ? '다시 채점' : '정답·해설 확인'}</button><button id="retry">이 문제 다시 풀기</button></div>
    ${r.checked ? `<div class="result ${r.choice === q.answer ? '' : 'wrong'}"><b>${r.choice === q.answer ? '정답입니다.' : '오답입니다. 해설을 확인하세요.'}</b><br>${q.kind === 'quiz' ? '교재 정답' : '정답'}: ${q.answer.toUpperCase()} · 선택한 답: ${safe((r.choice || '').toUpperCase())}</div>${q.reviewNote ? `<div class="review-note">${safe(q.reviewNote)}</div>` : ''}` : ''}`
    : '<p class="note">먼저 직접 풀고 해설과 비교해 보세요. 응용 문제의 학습 완료는 직접 표시합니다.</p>'}
    ${explanation(q, r.checked)}
    ${q.id === reviewId && (filter === 'new' && r.done || filter === 'wrong' && r.checked && r.choice === q.answer) ? '<p class="note">해설을 확인할 수 있도록 현재 문항을 잠시 유지합니다. 다른 문항이나 필터로 이동하면 목록에 반영됩니다.</p>' : ''}
    <label class="notes-label" for="notes">나의 풀이 · 헷갈린 개념</label><textarea id="notes" placeholder="여기에 풀이를 작성하세요. 입력한 내용은 자동 저장됩니다.">${safe(r.notes || '')}</textarea><div class="note" id="saved">현재 브라우저에 자동 저장</div>
    ${!graded ? `<div class="actions"><button id="complete" class="primary">${r.done ? '✓ 학습 완료 · 다시 미완료로' : '풀이 완료로 표시'}</button></div>` : ''}
    <div class="pagination"><button id="prev" ${index === 0 ? 'disabled' : ''}>← 이전</button><span>${index + 1} / ${qs.length}</span><button id="next" ${index === qs.length - 1 ? 'disabled' : ''}>다음 →</button></div>`;
  $('#bookmark').onclick = () => { update(q.id, {bookmark: !record(q).bookmark}); render(); };
  $('#notes').oninput = e => { update(q.id, {notes: e.target.value}); $('#saved').textContent = '저장됨'; };
  function move(n) { selected = qs[index + n].id; reviewId = null; render(); $('#card').scrollIntoView({behavior: 'smooth', block: 'start'}); }
  $('#prev').onclick = () => move(-1);
  $('#next').onclick = () => move(1);
  if (graded) {
    $$('.choices button').forEach(b => { b.onclick = () => {
      update(q.id, {choice: b.dataset.choice, checked: false, done: false}); reviewId = q.id; render();
    }; });
    $('#check').onclick = () => {
      if (!choices(q).includes(record(q).choice)) { toast('답을 먼저 선택해 주세요.'); return; }
      update(q.id, {checked: true, done: true}); reviewId = q.id; render();
    };
    $('#retry').onclick = () => { update(q.id, {choice: null, checked: false, done: false}); reviewId = q.id; render(); };
  } else {
    $('#complete').onclick = () => { update(q.id, {done: !record(q).done}); reviewId = q.id; render(); };
  }
}
$('#types').onclick = e => {
  const button = e.target.closest('button[data-kind]');
  if (!button) return;
  kind = button.dataset.kind;
  $$('#types button').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
  selected = null; reviewId = null; render();
};
$('#filter').onchange = e => { filter = e.target.value; selected = null; reviewId = null; render(); };
$('#shuffle').onclick = () => {
  order = data.questions.map(q => q.id);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  selected = null; reviewId = null; render(); toast('현재 조건의 문제 순서를 섞었습니다.');
};
$('#export').onclick = () => {
  const u = URL.createObjectURL(new Blob([JSON.stringify({version: 1, records}, null, 2)], {type: 'application/json'}));
  const a = document.createElement('a'); a.href = u; a.download = 'mankiw-study-records.json'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000);
};
$('#import').onchange = async e => {
  if (!e.target.files[0]) return;
  try {
    const x = JSON.parse(await e.target.files[0].text());
    if (x.version !== 1 || !x.records || typeof x.records !== 'object' || Array.isArray(x.records)) throw Error();
    const valid = {};
    const current = data.questions;
    const activeIds = new Set(current.map(q => q.id));
    const other = Object.keys(x.records).some(id => !activeIds.has(id))
      ? await loadRange(activeRange === 'final' ? 'midterm' : 'final')
      : null;
    for (const q of [...current, ...(other?.questions || [])]) {
      const r = x.records[q.id];
      if (r && typeof r === 'object' && !Array.isArray(r)) {
        const choice = autoGraded(q) && choices(q).includes(r.choice) ? r.choice : null;
        const checked = autoGraded(q) && r.checked === true && choice !== null;
        valid[q.id] = {notes: typeof r.notes === 'string' ? r.notes : '', bookmark: r.bookmark === true,
          done: autoGraded(q) ? checked : r.done === true, checked, choice};
      }
    }
    records = {...records, ...valid}; if (activeRange === 'focus') focusRecords = records; else fullRecords = records; save(); render(); toast('학습 기록을 가져왔습니다.');
  } catch { toast('올바른 학습 기록 JSON 파일을 선택해 주세요.'); }
  e.target.value = '';
};

function loadRange(range) {
  if (range === 'focus') {
    return loadRange('final').then(base => {
      const byId = new Map(base.questions.map(q => [q.id,q]));
      const ids = [...focusIds, '29-16', '30-07'];
      if (ids.length !== 20 || ids.some(id => !byId.has(id))) throw Error('기출 문제 누락');
      const questions = ids.map(id => ({...byId.get(id), ...focusOverrides[id]}));
      return {...base, scope: '기말 기출·복원 20문항', questions};
    });
  }
  const file = range === 'final' ? 'final-data.json?v=20261201' : 'data.json?v=20261113';
  const read = path => fetch(path).then(response => {
    if (!response.ok) throw Error('문제 데이터를 불러오지 못했습니다.');
    return response.json();
  });
  const combine = (base, add) => ({...base, scope: base.scope + ' · 29·30장 포함', chapters: {...base.chapters, ...add.chapters}, questions: [...base.questions, ...add.questions]});
  ranges[range] ??= (range === 'final'
    ? Promise.all([read(file), read('final-supplement.json?v=20261218-2')]).then(([base, add]) => combine(base, add))
    : read(file)).catch(error => {
    delete ranges[range];
    throw error;
  });
  return ranges[range];
}

async function selectRange(range) {
  const request = ++rangeRequest;
  if (range === activeRange) return;
  try {
    const next = await loadRange(range);
    if (request !== rangeRequest) return;
    data = next;
    activeRange = range;
    const final = range !== 'midterm';
    const focus = range === 'focus';
    records = focus ? focusRecords : fullRecords;
    $('#focus-note').hidden = !focus;
    chapter = 'all'; kind = 'all'; filter = 'all';
    selected = null; order = null; reviewId = null;
    $('#filter').value = 'all';
    $('#filter option[value="wrong"]').textContent = '오답 (퀴즈·OX)';
    $$('#types button').forEach(button => {
      const all = button.dataset.kind === 'all';
      button.hidden = button.dataset.kind === 'ox' && !data.questions.some(q => q.kind === 'ox');
      button.classList.toggle('active', all);
      button.setAttribute('aria-pressed', String(all));
    });
    $$('[data-range]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.range === range)));
    $('#scope').textContent = data.scope;
    $('#final-notes').hidden = !final || focus;
    $('#final-sources').hidden = !final;
    $('#midterm-sources').hidden = final;
    const count = kind => data.questions.filter(q => q.kind === kind).length;
    $('#inventory').textContent = final
      ? (focus ? `기출·복원 20문항 · 객관식 15 · 응용 5` : `전체 ${data.questions.length}문항 · 퀴즈 ${count('quiz')} · OX ${count('ox')} · 응용 ${count('application')}`)
      : `교재 ${count('quiz') + count('application')}문항 해설 · 개념 OX ${count('ox')}문항`;
    render();
    window.Exam.setScope(data, range);
  } catch {
    if (request !== rangeRequest) return;
    if (data) toast('문제 데이터를 불러오지 못했습니다. 다시 시도해 주세요.');
    else $('#card').innerHTML = '<div class="empty">문제 데이터를 불러오지 못했습니다. 페이지를 새로고침해 주세요.</div>';
  }
}

const rangeFromUrl = () => location.hash === '#final-focus' ? 'focus' : location.hash === '#final' ? 'final' : 'midterm';
$$('[data-range]').forEach(button => {
  button.onclick = () => {
    const range = button.dataset.range;
    history.replaceState(null, '', range === 'focus' ? '#final-focus' : range === 'final' ? '#final' : location.pathname + location.search);
    selectRange(range);
  };
});
window.addEventListener('hashchange', () => selectRange(rangeFromUrl()));
window.Exam.init();
selectRange(rangeFromUrl());
