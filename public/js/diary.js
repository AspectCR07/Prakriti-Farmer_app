'use strict';

(() => {
  const STORAGE_KEY = 'prakriti-diary';
  const $ = (id) => document.getElementById(id);
  const form = $('diaryForm');
  const error = $('diaryError');

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved)
        ? saved.filter((e) => e && [e.id, e.date, e.activity, e.note].every((v) => typeof v === 'string'))
        : [];
    } catch {
      return [];
    }
  }

  let entries = load();

  function save(next) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      error.textContent = 'Could not save. Your browser storage is full or turned off.';
      return false;
    }
    error.textContent = '';
    entries = next;
    render();
    return true;
  }

  function today() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  }

  const formatDate = (date) => new Date(`${date}T00:00`).toLocaleDateString('en-IN', { dateStyle: 'medium' });

  function report() {
    const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));
    const counts = new Map();
    sorted.forEach(({ activity }) => counts.set(activity, (counts.get(activity) ?? 0) + 1));
    const days = new Set(sorted.map(({ date }) => date)).size;
    const summary = sorted.length === 0
      ? 'No entries yet. Add your first activity to start your report.'
      : `${sorted.length} ${sorted.length === 1 ? 'activity' : 'activities'} over ${days} ${days === 1 ? 'day' : 'days'}, `
        + `from ${formatDate(sorted.at(-1).date)} to ${formatDate(sorted[0].date)}.`;
    return { sorted, summary, counts: [...counts].sort((a, b) => b[1] - a[1]) };
  }

  function element(tag, text, className = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    node.className = className;
    return node;
  }

  function render() {
    const { sorted, summary, counts } = report();
    $('reportSummary').textContent = summary;
    $('reportCounts').replaceChildren(...counts.map(([name, count]) => element('li', `${name}: ${count}`)));
    $('entryList').replaceChildren(...sorted.map((entry) => {
      const item = document.createElement('li');
      const remove = element('button', 'Delete', 'link-btn');
      remove.type = 'button';
      remove.setAttribute('aria-label', `Delete ${entry.activity} entry from ${formatDate(entry.date)}`);
      remove.addEventListener('click', () => {
        if (confirm('Delete this diary entry?')) save(load().filter(({ id }) => id !== entry.id));
      });
      item.append(
        element('strong', `${formatDate(entry.date)}: ${entry.activity}`),
        element('p', entry.note),
        remove,
      );
      return item;
    }));
    $('downloadReport').hidden = sorted.length === 0;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const note = data.get('note').trim();
    if (!note) {
      error.textContent = 'Write a short note about what you did.';
      return;
    }
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      date: data.get('date'),
      activity: data.get('activity'),
      note,
    };
    // Reload first so that entries added in another tab are kept.
    if (save([...load(), entry])) $('entryNote').value = '';
  });

  $('downloadReport').addEventListener('click', () => {
    const { sorted, summary, counts } = report();
    const text = [
      'Prakriti farm report',
      summary,
      '',
      ...counts.map(([name, count]) => `${name}: ${count}`),
      '',
      ...sorted.map(({ date, activity, note }) => `${date} | ${activity} | ${note}`),
      '',
    ].join('\n');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    link.download = `prakriti-report-${today()}.txt`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });

  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      entries = load();
      render();
    }
  });

  $('entryDate').value = today();
  $('entryDate').max = today();
  render();
})();
