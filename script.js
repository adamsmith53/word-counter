const input = document.getElementById('text-input');
const status = document.getElementById('status');
const fields = {
  words: document.getElementById('word-count'),
  characters: document.getElementById('char-count'),
  withoutSpaces: document.getElementById('char-no-spaces'),
  sentences: document.getElementById('sentence-count'),
  paragraphs: document.getElementById('paragraph-count'),
  readingTime: document.getElementById('reading-time')
};

const WORDS_PER_MINUTE = 200;
const STORAGE_KEY = 'word-counter-draft';

function countMatches(text, pattern) {
  const matches = text.match(pattern);
  return matches ? matches.length : 0;
}

function formatReadingTime(words) {
  if (words === 0) return '0 sec';
  const seconds = Math.ceil((words / WORDS_PER_MINUTE) * 60);
  if (seconds < 60) return seconds + ' sec';
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return rest ? minutes + ' min ' + rest + ' sec' : minutes + ' min';
}

function analyzeText(text) {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  return {
    words,
    characters: text.length,
    withoutSpaces: text.replace(/\s/g, '').length,
    sentences: countMatches(trimmed, /[^.!?]+[.!?]+/g),
    paragraphs: trimmed ? trimmed.split(/\n\s*\n/).filter(Boolean).length : 0,
    readingTime: formatReadingTime(words)
  };
}

function updateCounts() {
  const stats = analyzeText(input.value);
  fields.words.textContent = stats.words.toLocaleString();
  fields.characters.textContent = stats.characters.toLocaleString();
  fields.withoutSpaces.textContent = stats.withoutSpaces.toLocaleString();
  fields.sentences.textContent = stats.sentences.toLocaleString();
  fields.paragraphs.textContent = stats.paragraphs.toLocaleString();
  fields.readingTime.textContent = stats.readingTime;
  try {
    localStorage.setItem(STORAGE_KEY, input.value);
  } catch (error) {
    // Draft saving is optional; counting still works without storage.
  }
}

input.addEventListener('input', () => {
  status.textContent = '';
  updateCounts();
});

document.getElementById('clear-button').addEventListener('click', () => {
  input.value = '';
  updateCounts();
  input.focus();
  status.textContent = 'Text cleared.';
});

document.getElementById('copy-button').addEventListener('click', async () => {
  if (!input.value) {
    status.textContent = 'There is no text to copy yet.';
    return;
  }
  try {
    await navigator.clipboard.writeText(input.value);
    status.textContent = 'Copied to clipboard.';
  } catch (error) {
    input.select();
    status.textContent = 'Text selected. Press Ctrl+C (or Cmd+C) to copy it.';
  }
});

try {
  input.value = localStorage.getItem(STORAGE_KEY) || '';
} catch (error) {
  input.value = '';
}
updateCounts();
