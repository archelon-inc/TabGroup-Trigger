/** 外部の自動操作が表示先の窓を識別できるよう、結果を URL と画面の両方へ出す。 */
const result = new URLSearchParams(location.hash.slice(1));
const output = document.getElementById('result');
if (result.has('error')) output.textContent = result.get('error');
else if (result.has('missing')) output.textContent = 'No open group';
else output.textContent = `Opened in window ${result.get('window')}`;
