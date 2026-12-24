(function () {
  var form = document.getElementById('converter-form');
  var input = document.getElementById('temperature');
  var unit = document.getElementById('unit');
  var errorBox = document.getElementById('error-message');
  var scene = document.getElementById('temperature-scene');
  var sceneIcon = document.getElementById('scene-icon');
  var sceneLabel = document.getElementById('scene-label');
  var sceneDetail = document.getElementById('scene-detail');
  var thermoFill = document.getElementById('thermo-fill');
  var spectrumMarker = document.getElementById('spectrum-marker');
  var spectrumLabel = document.getElementById('spectrum-label');
  var outputs = { C: document.getElementById('out-c'), F: document.getElementById('out-f'), K: document.getElementById('out-k') };
  var rows = { C: document.getElementById('row-c'), F: document.getElementById('row-f'), K: document.getElementById('row-k') };
  var ABSOLUTE_ZERO = { C: -273.15, F: -459.67, K: 0 };
  var NUMBER_PATTERN = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;
  var latestCelsius = null;

  function showError(text) { errorBox.textContent = text; errorBox.classList.add('show'); input.classList.add('invalid'); input.setAttribute('aria-invalid', 'true'); }
  function clearError() { errorBox.textContent = ''; errorBox.classList.remove('show'); input.classList.remove('invalid'); input.removeAttribute('aria-invalid'); }
  function round(value) { var rounded = Math.round(value * 100) / 100; return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/0+$/, '').replace(/\.$/, ''); }
  function resetOutputs() {
    Object.keys(outputs).forEach(function (key) { outputs[key].textContent = '—'; outputs[key].classList.add('placeholder'); rows[key].classList.remove('source', 'reveal'); });
    latestCelsius = null; scene.dataset.state = 'idle'; sceneLabel.textContent = 'Waiting for a little input'; sceneDetail.textContent = 'Pick an example or enter a value'; sceneIcon.textContent = '✳'; thermoFill.style.height = '8%'; spectrumMarker.style.left = '0%'; spectrumLabel.textContent = '—';
  }
  function convert(value, from) {
    var celsius = from === 'C' ? value : from === 'F' ? (value - 32) * 5 / 9 : value - 273.15;
    return { C: celsius, F: celsius * 9 / 5 + 32, K: celsius + 273.15 };
  }
  function updateScene(celsius) {
    var state, icon, title, detail;
    if (celsius < 0) { state = 'cold'; icon = '❄'; title = 'Frosty little world'; detail = 'Below freezing · wrap up warm'; }
    else if (celsius < 16) { state = 'cool'; icon = '☁'; title = 'Crisp and cool'; detail = 'Fresh air kind of temperature'; }
    else if (celsius <= 28) { state = 'mild'; icon = '✳'; title = 'Comfort zone'; detail = 'Just right for taking it easy'; }
    else { state = 'hot'; icon = '☀'; title = 'Bringing the heat'; detail = 'Warm day energy · find some shade'; }
    scene.dataset.state = state; sceneIcon.textContent = icon; sceneLabel.textContent = title; sceneDetail.textContent = detail;
    thermoFill.style.height = Math.max(8, Math.min(100, ((celsius + 40) / 140) * 100)) + '%';
    var position = Math.max(0, Math.min(100, ((celsius + 20) / 70) * 100)); spectrumMarker.style.left = position + '%';
    spectrumLabel.textContent = round(celsius) + '°C';
    scene.classList.remove('spark'); void scene.offsetWidth; scene.classList.add('spark');
  }
  function updatePreview() {
    var raw = input.value.trim();
    if (!raw || !NUMBER_PATTERN.test(raw)) { resetOutputs(); return; }
    var value = Number(raw); if (!Number.isFinite(value) || value < ABSOLUTE_ZERO[unit.value]) { resetOutputs(); return; }
    var converted = convert(value, unit.value); latestCelsius = converted.C;
    Object.keys(outputs).forEach(function (key) {
      outputs[key].textContent = key === 'K' ? round(converted[key]) + ' K' : round(converted[key]) + ' °' + key;
      outputs[key].classList.remove('placeholder'); rows[key].classList.toggle('source', key === unit.value);
      rows[key].classList.remove('reveal'); void rows[key].offsetWidth; rows[key].classList.add('reveal');
    });
    updateScene(converted.C);
  }
  form.addEventListener('submit', function (event) {
    event.preventDefault(); clearError(); var raw = input.value.trim(); var from = unit.value;
    if (!raw) { resetOutputs(); showError('Add a temperature first and I’ll take it from there.'); input.focus(); return; }
    if (!NUMBER_PATTERN.test(raw)) { resetOutputs(); showError('That value needs to be a number, like 18 or −4.5.'); input.focus(); return; }
    var value = Number(raw);
    if (!Number.isFinite(value)) { resetOutputs(); showError('That number is too large to convert. Try a smaller value.'); input.focus(); return; }
    if (value < ABSOLUTE_ZERO[from]) { resetOutputs(); var shown = from === 'K' ? '0 K' : ABSOLUTE_ZERO[from] + ' °' + from; showError('That is below absolute zero. The lowest valid reading is ' + shown + '.'); input.focus(); return; }
    updatePreview();
  });
  document.querySelectorAll('.quick-picks button').forEach(function (button) {
    button.addEventListener('click', function () { input.value = button.dataset.value; unit.value = button.dataset.unit; clearError(); updatePreview(); });
  });
  input.addEventListener('input', function () { if (errorBox.classList.contains('show')) clearError(); updatePreview(); });
  unit.addEventListener('change', function () { clearError(); updatePreview(); });
  input.addEventListener('keydown', function (event) { if (event.key === 'Enter') { event.preventDefault(); form.requestSubmit(); } });
})();
