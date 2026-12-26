(function () {
  const bill = document.getElementById("bill");
  const tips = document.getElementById("tips");
  const custom = document.getElementById("custom-tip");
  const people = document.getElementById("people");
  const out = {
    tipTotal: document.getElementById("tip-total"),
    grandTotal: document.getElementById("grand-total"),
    tipEach: document.getElementById("tip-each"),
    totalEach: document.getElementById("total-each"),
  };

  const DEFAULT_TIP = 18;
  let tipPct = DEFAULT_TIP;
  const money = new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" });

  function num(input, fallback) {
    const v = parseFloat(input.value);
    return Number.isFinite(v) && v >= 0 ? v : fallback;
  }

  function setActive(btn) {
    tips.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
  }

  function update() {
    const amount = num(bill, 0);
    const n = Math.max(1, Math.floor(num(people, 1)));
    const tip = amount * (tipPct / 100);
    const total = amount + tip;
    out.tipTotal.textContent = money.format(tip);
    out.grandTotal.textContent = money.format(total);
    out.tipEach.textContent = money.format(tip / n);
    out.totalEach.textContent = money.format(total / n);
  }

  tips.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-tip]");
    if (!btn) return;
    tipPct = Number(btn.dataset.tip);
    custom.value = "";
    setActive(btn);
    update();
  });

  custom.addEventListener("input", () => {
    if (custom.value === "") {
      const btn = tips.querySelector(`button[data-tip="${DEFAULT_TIP}"]`);
      tipPct = DEFAULT_TIP;
      setActive(btn);
    } else {
      tipPct = num(custom, 0);
      setActive(null);
    }
    update();
  });

  function step(delta) {
    people.value = Math.max(1, Math.floor(num(people, 1)) + delta);
    update();
  }
  document.getElementById("minus").addEventListener("click", () => step(-1));
  document.getElementById("plus").addEventListener("click", () => step(1));
  people.addEventListener("blur", () => { people.value = Math.max(1, Math.floor(num(people, 1))); });

  bill.addEventListener("input", update);
  people.addEventListener("input", update);

  document.getElementById("reset").addEventListener("click", () => {
    bill.value = "";
    custom.value = "";
    people.value = 1;
    tipPct = DEFAULT_TIP;
    setActive(tips.querySelector(`button[data-tip="${DEFAULT_TIP}"]`));
    update();
    bill.focus();
  });

  update();
})();
