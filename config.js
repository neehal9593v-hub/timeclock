// Time clock settings. The API is the Google Apps Script web app that reads and writes the Time Clock sheet.
window.TIMECLOCK = {
  api: 'https://script.google.com/macros/s/AKfycbzFrSqC2YzG7-tpC9GJejzRah3lUOC_5Crd_eE3SRgr7PVhOWzvNYQSv_w9zaZtisEP/exec',
  sheet: 'https://docs.google.com/spreadsheets/d/1EkCYr7v90eEBiQBwqxZdXBTjTbl40jRneM8sQEyC_W4/edit',
  store: '1305 E Chicago Ave, East Chicago'
};

// Shared helper: POST a request to the Apps Script API and return its data, or throw its error.
window.tcCall = function (body) {
  return fetch(window.TIMECLOCK.api, { method: 'POST', body: JSON.stringify(body), redirect: 'follow' })
    .then(function (r) { if (!r.ok) throw new Error('The time clock server did not answer. Check the internet.'); return r.json(); })
    .then(function (j) { if (!j.ok) throw new Error(j.error || 'Something went wrong.'); return j.data; });
};
