(function () {
  var dobEl = document.getElementById("ac-dob");
  var refEl = document.getElementById("ac-ref");
  var stats = document.getElementById("ac-stats");
  var summary = document.getElementById("ac-summary");

  var today = new Date();
  var iso = function (d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };
  refEl.value = iso(today);
  dobEl.value = "1998-05-15";

  function calc() {
    if (!dobEl.value || !refEl.value) return;
    var dob = new Date(dobEl.value + "T00:00:00");
    var ref = new Date(refEl.value + "T00:00:00");
    if (dob > ref) {
      summary.className = "status-msg show err";
      summary.textContent = "Date of birth cannot be after the reference date.";
      stats.innerHTML = "";
      return;
    }

    var years = ref.getFullYear() - dob.getFullYear();
    var months = ref.getMonth() - dob.getMonth();
    var days = ref.getDate() - dob.getDate();

    if (days < 0) {
      months--;
      var prevMonth = new Date(ref.getFullYear(), ref.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    var diffMs = ref - dob;
    var totalDays = Math.floor(diffMs / 86400000);
    var totalWeeks = Math.floor(totalDays / 7);
    var totalMonths = years * 12 + months;
    var totalHours = totalDays * 24;

    var nextBday = new Date(ref.getFullYear(), dob.getMonth(), dob.getDate());
    if (nextBday < ref) nextBday.setFullYear(ref.getFullYear() + 1);
    var bdayDays = Math.ceil((nextBday - ref) / 86400000);

    summary.className = "status-msg show ok";
    summary.textContent = "Exact Age: " + years + " years, " + months + " months, and " + days + " days" +
      (bdayDays === 0 ? " — Happy Birthday!" : " | Next birthday in " + bdayDays + " days.");

    stats.innerHTML =
      '<div class="stat-box"><span class="stat-val">' + years + '</span><span class="stat-lbl">Years</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + months + '</span><span class="stat-lbl">Months</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + days + '</span><span class="stat-lbl">Days</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + totalMonths.toLocaleString() + '</span><span class="stat-lbl">Total Months</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + totalWeeks.toLocaleString() + '</span><span class="stat-lbl">Total Weeks</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + totalDays.toLocaleString() + '</span><span class="stat-lbl">Total Days</span></div>';
  }

  document.getElementById("ac-calc").addEventListener("click", calc);
  dobEl.addEventListener("change", calc);
  refEl.addEventListener("change", calc);
  calc();
})();
