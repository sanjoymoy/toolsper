(function () {
  var grossEl = document.getElementById("st-gross");
  var periodEl = document.getElementById("st-period");
  var taxEl = document.getElementById("st-tax");
  var dedEl = document.getElementById("st-ded");
  var stats = document.getElementById("st-stats");

  var vatAmtEl = document.getElementById("vt-amount");
  var vatRateEl = document.getElementById("vt-rate");
  var vatModeEl = document.getElementById("vt-mode");
  var vatStats = document.getElementById("vt-stats");

  function fmt(n) {
    return n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function calcSalary() {
    var val = parseFloat(grossEl.value) || 0;
    var p = periodEl.value;
    var annual = p === "annual" ? val : p === "monthly" ? val * 12 : val * 2080;
    var taxPct = Math.max(0, Math.min(90, parseFloat(taxEl.value) || 0));
    var otherDed = Math.max(0, parseFloat(dedEl.value) || 0) * 12;
    var taxAmt = annual * (taxPct / 100);
    var netAnnual = Math.max(0, annual - taxAmt - otherDed);

    stats.innerHTML =
      '<div class="stat-box"><span class="stat-val">' + fmt(netAnnual) + '</span><span class="stat-lbl">Net Annual</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + fmt(netAnnual / 12) + '</span><span class="stat-lbl">Net Monthly</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + fmt(netAnnual / 52) + '</span><span class="stat-lbl">Net Weekly</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + fmt(taxAmt + otherDed) + '</span><span class="stat-lbl">Annual Tax + Ded.</span></div>';
  }

  function calcVat() {
    var amt = parseFloat(vatAmtEl.value) || 0;
    var rate = parseFloat(vatRateEl.value) || 0;
    var net, vat, total;
    if (vatModeEl.value === "add") {
      net = amt;
      vat = amt * (rate / 100);
      total = net + vat;
    } else {
      total = amt;
      net = amt / (1 + rate / 100);
      vat = total - net;
    }
    vatStats.innerHTML =
      '<div class="stat-box"><span class="stat-val">' + fmt(net) + '</span><span class="stat-lbl">Net Price</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + fmt(vat) + '</span><span class="stat-lbl">VAT / GST (' + rate + '%)</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + fmt(total) + '</span><span class="stat-lbl">Gross Total</span></div>';
  }

  [grossEl, periodEl, taxEl, dedEl].forEach(function (el) {
    el.addEventListener("input", calcSalary); el.addEventListener("change", calcSalary);
  });
  [vatAmtEl, vatRateEl, vatModeEl].forEach(function (el) {
    el.addEventListener("input", calcVat); el.addEventListener("change", calcVat);
  });
  calcSalary();
  calcVat();
})();
