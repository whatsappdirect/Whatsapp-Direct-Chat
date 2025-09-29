// popup.js
const numberInput = document.getElementById('number');
const openWebBtn = document.getElementById('openWeb');
const openAppBtn = document.getElementById('openApp');
const msg = document.getElementById('msg');

function sanitizeNumber(raw) {
  if (!raw) return '';
  let digits = raw.replace(/[^\d]/g, '');
  if (digits.startsWith('00')) digits = digits.replace(/^0+/, '');
  if (digits.length > 8 && digits.startsWith('0')) digits = digits.substring(1);
  return digits;
}

function openUrl(url) {
  try {
    if (typeof chrome !== 'undefined' && chrome.tabs) {
      chrome.tabs.create({ url });
    } else if (typeof browser !== 'undefined' && browser.tabs) {
      browser.tabs.create({ url });
    } else {
      window.open(url, '_blank');
    }
  } catch (e) {
    console.error('Open tab failed', e);
    msg.textContent = 'Could not open tab: ' + e.message;
  }
}

function showError(text) {
  msg.textContent = text;
  msg.style.color = '#d00';
}

function showInfo(text) {
  msg.textContent = text;
  msg.style.color = '#060';
}

openWebBtn.addEventListener('click', () => {
  msg.textContent = '';
  const sanitized = sanitizeNumber(numberInput.value.trim());
  if (!sanitized) { showError('Number enter karein.'); return; }
  const url = `https://web.whatsapp.com/send?phone=${sanitized}`;
  openUrl(url);
  showInfo('Opening WhatsApp Web...');
});

openAppBtn.addEventListener('click', () => {
  msg.textContent = '';
  const sanitized = sanitizeNumber(numberInput.value.trim());
  if (!sanitized) { showError('Number enter karein.'); return; }
  const url = `https://wa.me/${sanitized}`;
  openUrl(url);
  showInfo('Trying to open WhatsApp app or mobile link...');
});

numberInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') openWebBtn.click();
});