const STORAGE_KEY = 'editorContent';

const editor = document.getElementById('editor');
const clearButton = document.getElementById('clear');

const saved = localStorage.getItem(STORAGE_KEY);
if (saved !== null) {
  editor.value = saved;
}

editor.addEventListener('input', () => {
  localStorage.setItem(STORAGE_KEY, editor.value);
});

clearButton.addEventListener('click', () => {
  editor.value = '';
  localStorage.removeItem(STORAGE_KEY);
  editor.focus();
});
