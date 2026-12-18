const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

const root = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const demo = args.length === 0;
const escape = text => String(text).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const read = file => fs.readFileSync(file, 'utf8');

function localLink(file) {
  const resolved = fs.realpathSync(file);
  const relative = path.relative(root, resolved);
  if (!relative || relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative)) {
    throw new Error('Links must resolve to a file inside the workspace.');
  }
  if (!fs.statSync(resolved).isFile()) throw new Error('Expected a file.');
  return path.relative(__dirname, resolved).split(path.sep).map(encodeURIComponent).join('/');
}

function contextSection(feed, title) {
  if (feed == null) return '<p>No ' + title + ' data supplied.</p>';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(feed.date) || !Array.isArray(feed.items) ||
      !feed.items.every(item => typeof item === 'string')) {
    throw new Error('Invalid ' + title + ' data: expected an ISO date and a list of strings.');
  }
  const date = new Date(feed.date + 'T00:00:00Z');
  if (Number.isNaN(date.valueOf()) || date.toISOString().slice(0, 10) !== feed.date) {
    throw new Error('Invalid ' + title + ' date.');
  }
  const today = new Date().toLocaleDateString('sv-SE');
  if (!demo && feed.date !== today) {
    return '<p>Data is dated ' + escape(feed.date) + '. Check the source for current information.</p>';
  }
  return '<p>' + (demo ? 'Fictional data for ' : 'Data for ') + escape(feed.date) + '</p><ul>' +
    feed.items.map(item => '<li>' + escape(item) + '</li>').join('') + '</ul>';
}

let temporary;
try {
  if (args.length > 2) throw new Error('Usage: node dashboard/build.cjs [weekly-plan.md [context.json]]');
  const week = demo ? path.join(__dirname, 'week.example.md') : path.resolve(args[0]);
  const weekLink = localLink(week);
  const context = demo ? JSON.parse(read(path.join(__dirname, 'context.example.json')))
    : args[1] ? JSON.parse(read(path.resolve(args[1]))) : {};
  const cards = [];
  for (const line of read(week).split(/\r?\n/)) {
    const match = /^- \[([^\]]+)\]\(([^)]+)\)\s*$/.exec(line);
    if (!match) continue;
    const [, label, target] = match;
    if (/^(?:[\w+.-]+:|[/\\])/.test(target)) throw new Error('Focus links must use relative file paths.');
    const link = localLink(path.resolve(path.dirname(week), decodeURIComponent(target)));
    cards.push('<li><a href="' + escape(link) + '">' + escape(label) + '</a></li>');
  }
  const fields = {
    FOCUS: (demo ? '<p>Fictional example · week of 12 October 2026</p>' : '') +
      (cards.length ? '<ul>' + cards.join('') + '</ul>' : '<p>No linked focus items in the weekly plan.</p>'),
    CALENDAR: contextSection(context.calendar, 'calendar'),
    PROGRESS: contextSection(context.progress, 'progress'),
    WEEK_LINK: escape(weekLink),
  };
  const html = read(path.join(__dirname, 'template.html')).replace(/\{\{([A-Z_]+)\}\}/g, (_, key) => fields[key]);
  temporary = path.join(__dirname, '.index-' + randomUUID() + '.tmp');
  fs.writeFileSync(temporary, html, { flag: 'wx' });
  fs.renameSync(temporary, path.join(__dirname, 'index.html'));
  console.log('Built dashboard/index.html.');
} catch (error) {
  if (temporary && fs.existsSync(temporary)) fs.unlinkSync(temporary);
  console.error(error.message);
  process.exitCode = 1;
}
