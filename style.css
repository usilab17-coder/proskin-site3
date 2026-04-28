const form = document.getElementById('proskinForm');
const success = document.getElementById('successMessage');

const GOOGLE_SHEETS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbxa3BYXZPT2Cux7TiNXLjQ67fhvDA5uaSEPZOLfkOHt81Vb417TaGpj1k_jGDxafP9jVg/exec';

function selectedRadio(name){
  const item = document.querySelector(`input[name="${name}"]:checked`);
  return item ? item.value : '';
}

function selectedChecks(name){
  return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map(i => i.value).join(', ');
}

function encode(data) {
  return new URLSearchParams(data).toString();
}

form.addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('atmosphereField').value = selectedRadio('atmosphere');
  document.getElementById('drinkField').value = selectedRadio('drink');
  document.getElementById('enhanceField').value = selectedChecks('enhance');
  const formData = new FormData(form);

  const netlifyRequest = fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: encode(formData)
  });

  const sheetsRequest = fetch(GOOGLE_SHEETS_WEB_APP_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: encode(formData)
  });

  Promise.allSettled([netlifyRequest, sheetsRequest]).finally(() => {
    form.style.display = 'none';
    success.style.display = 'block';
    success.scrollIntoView({behavior:'smooth', block:'center'});
  });
});
