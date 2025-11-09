// script.js

const editor = document.getElementById('editor');
const btnBold = document.getElementById('btn-bold');
const btnItalic = document.getElementById('btn-italic');
const btnUnderline = document.getElementById('btn-underline');
const btnLeft = document.getElementById('btn-left');
const btnCenter = document.getElementById('btn-center');
const btnRight = document.getElementById('btn-right');
const fontFamily = document.getElementById('fontFamily');
const fontSize = document.getElementById('fontSize');
const color = document.getElementById('color');
const bgColor = document.getElementById('bgColor');
const contentWidth = document.getElementById('contentWidth');
const lineHeight = document.getElementById('lineHeight');
const btnDownload = document.getElementById('btn-download');
const copyBtn = document.getElementById('copyBtn');
const clearBtn = document.getElementById('clearBtn');
const btnClear = document.getElementById('btn-clear');
const togglePlaceholder = document.getElementById('togglePlaceholder');
const wordCount = document.getElementById('wordCount');

// executa comandos de formatação (bold, italic, etc.)
function exec(cmd, val = null) {
  document.execCommand(cmd, false, val);
  editor.focus();
}

// eventos dos botões
btnBold.addEventListener('click', () => exec('bold'));
btnItalic.addEventListener('click', () => exec('italic'));
btnUnderline.addEventListener('click', () => exec('underline'));

btnLeft.addEventListener('click', () => exec('justifyLeft'));
btnCenter.addEventListener('click', () => exec('justifyCenter'));
btnRight.addEventListener('click', () => exec('justifyRight'));

fontFamily.addEventListener('change', () => exec('fontName', fontFamily.value));

// tamanho da fonte
fontSize.addEventListener('input', () => exec('fontSize', 7));
fontSize.addEventListener('change', () => {
  const size = fontSize.value + 'px';
  try {
    const el = document.getSelection().getRangeAt(0).commonAncestorContainer.parentElement;
    el.style.fontSize = size;
  } catch (e) {
    console.warn('Selecione um texto antes de alterar o tamanho.');
  }
});

// cor do texto e fundo
color.addEventListener('input', () => exec('foreColor', color.value));
bgColor.addEventListener('input', () => (editor.style.background = bgColor.value));
contentWidth.addEventListener('input', () => (editor.style.maxWidth = contentWidth.value + 'px'));
lineHeight.addEventListener('change', () => (editor.style.lineHeight = lineHeight.value));

// baixar texto como .txt
btnDownload.addEventListener('click', () => {
  const text = editor.innerText;
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'texto.txt';
  a.click();
  URL.revokeObjectURL(a.href);
});

// copiar texto
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(editor.innerText);
    alert('Copiado para a área de transferência!');
  } catch (e) {
    alert('Não foi possível copiar.');
  }
});

// limpar texto
clearBtn.addEventListener('click', () => {
  if (confirm('Limpar todo o conteúdo?')) editor.innerHTML = '';
  updateCount();
});
btnClear.addEventListener('click', () => exec('removeFormat'));

// contador de palavras
function updateCount() {
  const text = editor.innerText.trim();
  const words = text.length ? text.split(/\\s+/).length : 0;
  wordCount.textContent = words;
}

editor.addEventListener('input', updateCount);

// inicialização
window.addEventListener('load', () => {
  editor.style.maxWidth = contentWidth.value + 'px';
  editor.style.lineHeight = lineHeight.value;
  updateCount();
});

// placeholder
togglePlaceholder.addEventListener('change', () => {
  if (!togglePlaceholder.checked) {
    if (editor.innerText.trim() === '') editor.innerHTML = '';
  } else {
    if (editor.innerText.trim() === '')
      editor.innerHTML =
        '<h2>Seu título aqui</h2><p>Comece a escrever ou cole um texto aqui.</p>';
  }
});
