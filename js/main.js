document.addEventListener("DOMContentLoaded", function() {
  const ip = document.getElementById('ip');
  const isp = document.getElementById('isp');
  const city = document.getElementById('city');
  const region = document.getElementById('region');
  const country = document.getElementById('country');
  const mapBox = document.getElementById('map-box');
  const main = document.getElementById('main');
  const error = document.getElementById('error');

  // Fetch countries.json
  function fetchCountries(callback) {
    fetch('js/countries.json')
      .then(resp => resp.json())
      .then(data => callback(data))
      .catch(() => callback({}));
  }

  // Fetch IP info and show
  fetch('https://ipinfo.io/json')
    .then(resp => resp.json())
    .then(response => {
      ip.textContent = response.ip || '-';
      isp.textContent = response.org || '-';
      city.textContent = response.city || '-';
      region.textContent = response.region || '-';

      fetchCountries(function(countryNames) {
        let code = response.country;
        country.textContent = countryNames[code] || code || '-';
      });

      error.className = 'd-none';
      main.className = 'text-center';

      if (response.loc) {
        let coords = response.loc.split(',');
        let lat = coords[0].trim();
        let lng = coords[1].trim();
        let embedUrl = `https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d10000!2d${lng}!3d${lat}!3m2!1i1024!2i768!4f13.1!5e0!3m2!1saz!2saz!4v${Date.now()}!5m2!1saz!2saz`;
        mapBox.innerHTML = `<iframe src="${embedUrl}" width="600" height="450" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
      } else {
        mapBox.innerHTML = '<div class="alert alert-warning">Location məlumatı tapılmadı!</div>';
      }
    })
    .catch(() => {
      main.className = 'd-none';
      error.className = 'alert alert-danger mb-5';
      error.textContent = 'Something went wrong.';
    });
});