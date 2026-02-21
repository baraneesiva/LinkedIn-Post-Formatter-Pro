/**
 * PROJECT: LinkedIn Content Formatter V2.0
 * FILE: sidepanel.js
 * STATUS: Optimized V2.0 Stable Engine (Bold, Italics, Bold+Italics)
 */

const clearBtn = document.getElementById('clearBtn');
const postInput = document.getElementById('postInput');
const copyBtn = document.getElementById('copyBtn');
const statusLabel = document.getElementById('statusLabel');
const emojiPicker = document.getElementById('emojiPicker');
const previewText = document.getElementById('previewText');
const charCountDisplay = document.getElementById('charCount');
const toggleBtn = document.getElementById('togglePreview');
const previewContent = document.getElementById('previewContent');

const toolbarIcons = ["⇥","✅", "➔", "•", "🚀", "📈", "🔥", "🤝", "🎯", "👇", "✨","🏆","🧠","💼","🏢","📊","💡","📌","👏","👍","👉","➡️","❓","🔎","💰"];

// 1. SITE-LOCKING
async function checkTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab?.url?.includes("linkedin.com")) {
    document.body.classList.remove('locked');
  } else {
    document.body.classList.add('locked');
  }
}
chrome.tabs.onActivated.addListener(checkTab);
chrome.tabs.onUpdated.addListener(checkTab);

// 2. MODULAR TRANSFORM CONTAINER (V2.0 STABLE MAPPING)
function transformText(variant) {
  const start = postInput.selectionStart;
  const end = postInput.selectionEnd;
  const selectedText = postInput.value.substring(start, end);
  
  if (!selectedText) return;

  let transformed = "";

  // DICTIONARY: Standard Sans-Serif Mathematical Mappings
const maps = {
    'b': { // BOLD
      'a':'𝗮','b':'𝗯','c':'𝗰','d':'𝗱','e':'𝗲','f':'𝗳','g':'𝗴','h':'𝗵','i':'𝗶','j':'𝗷','k':'𝗸','l':'𝗹','m':'𝗺','n':'𝗻','o':'𝗼','p':'𝗽','q':'𝗊','r':'𝗿','s':'𝘀','t':'𝘁','u':'𝘂','v':'𝘃','w':'𝘄','x':'𝗑','y':'𝘆','z':'𝘇',
      'A':'𝗔','B':'𝗕','C':'𝗖','D':'𝗗','E':'𝗘','F':'𝗙','G':'𝗚','H':'𝗛','I':'𝗜','J':'𝗝','K':'𝗞','L':'𝗟','M':'𝗠','N':'𝗡','O':'𝗢','P':'𝗣','Q':'𝗤','R':'𝗥','S':'𝗦','T':'𝗧','U':'𝗨','V':'𝗩','W':'𝗪','X':'𝗫','Y':'𝗬','Z':'𝗭',
      '0':'𝟬','1':'𝟭','2':'𝟮','3':'𝟯','4':'𝟰','5':'𝟱','6':'𝟲','7':'𝟳','8':'𝟴','9':'𝟵'
    },
    'i': { // ITALICS
      'a':'𝘢','b':'𝘣','c':'𝘤','d':'𝘥','e':'𝘦','f':'𝘧','g':'𝘨','h':'𝘩','i':'𝘪','j':'𝘫','k':'𝘬','l':'𝘭','m':'𝘮','n':'𝘯','o':'𝘰','p':'𝘱','q':'𝘲','r':'𝘳','s':'𝘴','t':'𝘵','u':'𝘶','v':'𝘷','w':'𝘸','x':'𝘹','y':'𝘺','z':'𝘻',
      'A':'𝘈','B':'𝘉','C':'𝘊','D':'𝘋','E':'𝘌','F':'𝘍','G':'𝘎','H':'𝘏','I':'𝘐','J':'𝘑','K':'𝘒','L':'𝘓','M':'𝘔','N':'𝘕','O':'𝘖','P':'𝘗','Q':'𝘘','R':'𝘙','S':'𝘚','T':'𝘛','U':'𝘜','V':'𝘝','W':'𝘞','X':'𝘟','Y':'𝘠','Z':'𝘡'
    },
    'bi': { // BOLD + ITALICS
      'a':'𝙖','b':'𝙗','c':'𝙘','d':'𝙙','e':'𝙚','f':'𝙛','g':'𝙜','h':'𝙝','i':'𝙞','j':'𝙟','k':'𝙠','l':'𝙡','m':'𝙢','n':'𝙣','o':'𝙤','p':'𝙥','q':'𝙦','r':'𝙧','s':'𝙨','t':'𝙩','u':'𝙪','v':'𝙫','w':'𝙬','x':'𝙭','y':'𝙮','z':'𝙯',
      'A':'𝘼','B':'𝘽','C':'𝘾','D':'𝘿','E':'𝙀','F':'𝙁','G':'𝙂','H':'𝙃','I':'𝙄','J':'𝙅','K':'𝙆','L':'𝙇','M':'𝙈','N':'𝙉','O':'𝙊','P':'𝙋','Q':'𝙌','R':'𝙍','S':'𝙎','T':'𝙏','U':'𝙐','V':'𝙑','W':'𝙒','X':'𝙓','Y':'𝙔','Z':'𝙕'
    }
  };

  const activeMap = maps[variant];
  if (activeMap) {
    transformed = selectedText.split('').map(char => activeMap[char] || char).join('');
  }

  // --- FINAL EXECUTION (The Guard) ---
  const finalValue = transformed || selectedText; 
  postInput.setRangeText(finalValue, start, end, 'select');
  updateUI();
}

// 3. UI UPDATES & STORAGE
function updateUI() {
  const text = postInput.value;
  charCountDisplay.innerText = `${text.length} / 3000`;
  if (previewText) previewText.innerText = text;
  chrome.storage.local.set({ savedPost: text });
  statusLabel.innerText = ""; 
}

// 4. FORMATTING LISTENERS
document.getElementById('boldBtn').onclick = () => transformText('b');
document.getElementById('italicBtn').onclick = () => transformText('i');
document.getElementById('boldItalicBtn').onclick = () => transformText('bi');
postInput.addEventListener('input', updateUI);

// 5. TOOLBAR
function initToolbar() {
  emojiPicker.innerHTML = ''; 
  toolbarIcons.forEach(icon => {
    const btn = document.createElement('button');
    btn.innerText = icon;
    btn.className = "emoji-btn";
    btn.type = "button";
    btn.onclick = () => {
      const start = postInput.selectionStart;
      const end = postInput.selectionEnd;
      let textToInsert = (icon === "⇥") ? "\u00A0\u00A0\u00A0\u00A0\u00A0" : (icon + " ");
      postInput.setRangeText(textToInsert, start, end, 'end');
      postInput.focus();
      updateUI();
    };
    emojiPicker.appendChild(btn);
  });
}

// 6. COPY ACTION (V2.0 Instruction Applied)
copyBtn.onclick = async () => {
  const text = postInput.value;
  if (!text) return;
  
  await navigator.clipboard.writeText(text);
  
  // Status label changes as per V2.0 requirements
  statusLabel.innerText = "✓ Copied to Clipboard";
  statusLabel.style.color = "#057642";
  
  const originalText = copyBtn.innerText;
  copyBtn.innerText = "Ready to Paste!";
  
  setTimeout(() => {
    copyBtn.innerText = originalText;
    statusLabel.innerText = "";
  }, 3000);
};

// 7. PREVIEW & CLEAR
toggleBtn.addEventListener('click', () => {
  const isHidden = previewContent.classList.contains('content-collapsed');
  previewContent.classList.toggle('content-collapsed', !isHidden);
  previewContent.classList.toggle('content-show', isHidden);
  toggleBtn.innerText = isHidden ? "Hide Preview ▲" : "Show Preview ▼";
});

clearBtn.onclick = () => {
  if (confirm("Are you sure you want to clear your draft?")) {
    postInput.value = "";
    chrome.storage.local.set({ savedPost: "" });
    updateUI();
  }
};

// 8. TAB KEY
postInput.addEventListener('keydown', function(e) {
  if (e.key === 'Tab' && !e.shiftKey) {
    e.preventDefault();
    const hardSpaces = "\u00A0\u00A0\u00A0\u00A0\u00A0";
    postInput.setRangeText(hardSpaces, postInput.selectionStart, postInput.selectionEnd, 'end');
    updateUI();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  initToolbar();
  checkTab();
  chrome.storage.local.get(['savedPost'], (res) => {
    if (res.savedPost) { postInput.value = res.savedPost; updateUI(); }
  });
});