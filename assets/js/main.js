document.addEventListener("DOMContentLoaded", () => {
  initFaq();
  initCalculator();
});

function initFaq() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-q");
    if (!btn) return;

    btn.addEventListener("click", () => {
      item.classList.toggle("active");
    });
  });
}

function initCalculator() {
  const vehiclesEl = document.getElementById("vehicles");
  const fuelEl = document.getElementById("fuel");
  const lossEl = document.getElementById("loss");

  if (!vehiclesEl || !fuelEl || !lossEl) return;

  const updateCalc = () => {
    const vehicles = Number(vehiclesEl.value || 0);
    const fuel = Number(fuelEl.value || 0);
    const loss = Number(lossEl.value || 0);

    const saving = fuel * (loss / 100);
    const perVehicle = vehicles > 0 ? Math.round(saving / vehicles) : 0;

    const savingValue = document.getElementById("savingValue");
    const savingDetails = document.getElementById("savingDetails");
    const economyText = document.getElementById("economyText");

    if (savingValue) {
      savingValue.textContent = Math.round(saving).toLocaleString("uk-UA") + " грн";
    }

    if (savingDetails) {
      savingDetails.textContent =
        `При ${vehicles} од. транспорту і витратах ${fuel.toLocaleString("uk-UA")} грн на місяць.`;
    }

    if (economyText) {
      economyText.textContent =
        `Оцінка прихованих втрат — ${loss}%. Це приблизно ${Math.round(saving).toLocaleString("uk-UA")} грн на місяць або ~${perVehicle.toLocaleString("uk-UA")} грн на одну одиницю транспорту.`;
    }
  };

  vehiclesEl.addEventListener("input", updateCalc);
  fuelEl.addEventListener("input", updateCalc);
  lossEl.addEventListener("change", updateCalc);

  updateCalc();
}

function sendEstimate() {
  const vehicles = document.getElementById("vehicles")?.value || "";
  const fuel = document.getElementById("fuel")?.value || "";
  const loss = document.getElementById("loss")?.value || "";
  const leadName = document.getElementById("leadName")?.value || "";
  const leadPhone = document.getElementById("leadPhone")?.value || "";
  const calcSuccess = document.getElementById("calcSuccess");
  const savingText = document.getElementById("savingValue")?.textContent || "";

  if (calcSuccess) calcSuccess.style.display = "block";

  const body =
`Здравствуйте.
Хочу получить расчёт решения по GPS мониторингу и контролю топлива.

Имя: ${leadName}
Контакт: ${leadPhone}
Количество транспорта: ${vehicles}
Расход на топливо в месяц: ${fuel} грн
Оценка скрытых потерь: ${loss}%
Потенциальная экономия: ${savingText}

Прошу связаться со мной и предложить решение.`;

  const mailto = `mailto:kc@ktsm.com.ua?subject=${encodeURIComponent("Запрос расчёта решения")}&body=${encodeURIComponent(body)}`;
  setTimeout(() => {
    window.location.href = mailto;
  }, 300);
}

function sendLead() {
  const name = document.getElementById("name")?.value.trim() || "";
  const company = document.getElementById("company")?.value.trim() || "";
  const phone = document.getElementById("phone")?.value.trim() || "";
  const fleet = document.getElementById("fleet")?.value.trim() || "";
  const message = document.getElementById("message")?.value.trim() || "";

  const success = document.getElementById("successBox");
  const error = document.getElementById("errorBox");

  if (success) success.style.display = "none";
  if (error) error.style.display = "none";

  if (!name || !phone) {
    if (error) error.style.display = "block";
    return;
  }

  const body =
`Здравствуйте.
Хочу получить предложение по внедрению решения.

Имя: ${name}
Компания: ${company}
Контакт: ${phone}
Количество транспорта: ${fleet}
Задача: ${message}`;

  const mailto = `mailto:kc@ktsm.com.ua?subject=${encodeURIComponent("Новая заявка с сайта")}&body=${encodeURIComponent(body)}`;

  if (success) success.style.display = "block";
  window.location.href = mailto;
}