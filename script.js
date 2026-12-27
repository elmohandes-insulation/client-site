document.addEventListener('DOMContentLoaded', function () {
  var year = new Date().getFullYear();
  var foot = document.createElement('footer');
  foot.textContent = '\u00a9 ' + year + ' \u062c\u0645\u064a\u0639 \u0627\u0644\u062d\u0642\u0648\u0642 \u0645\u062d\u0641\u0648\u0638\u0629';
  foot.style.textAlign = 'center';
  foot.style.padding = '24px';
  foot.style.color = '#5b7080';
  document.body.appendChild(foot);
});
