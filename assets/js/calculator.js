/* ---------- Reference PCB price calculator ---------- */
(() => {
  'use strict';

  const form = document.getElementById('price-form');
  if (!form) return;

  const layerFactor = { 2: 1, 4: 1.85, 6: 2.75, 8: 4, 10: 5.4, 12: 7.1, 16: 10.5, 20: 14.8, 24: 20.5, 32: 32 };
  const thicknessFactor = { '0.6': 1.07, '0.8': 1.03, '1.0': 1, '1.2': 1.02, '1.6': 1, '2.0': 1.08 };
  const finishes = {
    hasl: { factor: 1, label: 'Lead-free HASL', quoteValue: 'Lead-free HASL', extraDays: 0 },
    osp: { factor: 1.05, label: 'OSP', quoteValue: 'OSP', extraDays: 0 },
    enig: { factor: 1.18, label: 'ENIG (immersion gold)', quoteValue: 'ENIG (immersion gold)', extraDays: 1 },
    silver: { factor: 1.28, label: 'Immersion silver', quoteValue: 'Immersion silver', extraDays: 1 },
    tin: { factor: 1.15, label: 'Immersion tin', quoteValue: 'Immersion tin', extraDays: 1 },
  };
  const baseLeadDays = { 2: 3, 4: 4, 6: 5, 8: 6, 10: 7, 12: 8, 16: 9, 20: 10, 24: 11, 32: 13 };
  const money = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
  const $ = (name) => form.querySelector(`[name="${name}"]`);
  const layersInputs = [...form.querySelectorAll('input[name="layers"]')];
  const thicknessInputs = [...form.querySelectorAll('input[name="thickness"]')];
  const widthInput = $('width');
  const heightInput = $('height');
  const quantityInput = $('quantity');
  const finishInput = $('finish');
  const priceOut = document.getElementById('calc-price');
  const rangeOut = document.getElementById('calc-range');
  const daysOut = document.getElementById('calc-days');
  const layersOut = document.getElementById('calc-layers');
  const thicknessOut = document.getElementById('calc-thickness');
  const sizeOut = document.getElementById('calc-size');
  const quantityOut = document.getElementById('calc-quantity-out');
  const finishOut = document.getElementById('calc-finish-out');
  const areaOut = document.getElementById('calc-area');
  const sendLink = document.getElementById('calc-send');
  const resetButton = document.getElementById('calc-reset');
  const qtyButtons = [...form.querySelectorAll('[data-quantity]')];

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const checked = (inputs) => inputs.find((input) => input.checked);
  const numberOr = (input, fallback) => {
    const value = Number.parseFloat(input.value);
    return Number.isFinite(value) ? value : fallback;
  };

  const readState = () => {
    const layers = Number(checked(layersInputs)?.value || 4);
    const thickness = checked(thicknessInputs)?.value || '1.6';
    const finishKey = finishInput && finishes[finishInput.value] ? finishInput.value : 'enig';
    const width = clamp(numberOr(widthInput, 100), 10, 500);
    const height = clamp(numberOr(heightInput, 100), 10, 500);
    const quantity = clamp(Math.round(numberOr(quantityInput, 10)), 5, 10000);
    return { layers, thickness, finishKey, width, height, quantity };
  };

  const calculate = (state) => {
    const areaCm2 = (state.width * state.height) / 100;
    const billableArea = Math.max(25, areaCm2);
    const layerCost = layerFactor[state.layers] || 1;
    const thicknessCost = thicknessFactor[state.thickness] || 1;
    const finish = finishes[state.finishKey];
    const unit = 0.032 * billableArea * layerCost * thicknessCost * finish.factor;
    const volumeFactor = Math.max(0.38, Math.pow(state.quantity / 5, -0.21));
    const setup = 14 + (layerCost - 1) * 8.5;
    const total = Math.max(18, unit * state.quantity * volumeFactor + setup);
    const price = Math.round(total);
    const low = Math.round(total * 0.9);
    const high = Math.round(total * 1.1);
    let days = baseLeadDays[state.layers] || 7;
    if (state.quantity > 100) days += 1;
    if (state.quantity > 500) days += 1;
    if (state.quantity > 2500) days += 1;
    days += finish.extraDays;
    if (state.thickness === '0.6' || state.thickness === '2.0') days += 1;
    return { price, low, high, days, daysHigh: days + 3, areaCm2, finish };
  };

  const paint = () => {
    const state = readState();
    const result = calculate(state);
    priceOut.textContent = money.format(result.price);
    rangeOut.textContent = `$${money.format(result.low)}–${money.format(result.high)} USD`;
    daysOut.textContent = `${result.days}–${result.daysHigh}`;
    layersOut.textContent = `${state.layers} layers`;
    thicknessOut.textContent = `${state.thickness} mm`;
    sizeOut.textContent = `${state.width} × ${state.height} mm`;
    quantityOut.textContent = `${money.format(state.quantity)} pcs`;
    finishOut.textContent = result.finish.label;
    areaOut.textContent = `${result.areaCm2.toFixed(result.areaCm2 >= 100 ? 0 : 1)} cm²`;

    qtyButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.quantity) === state.quantity));
    });

    const query = new URLSearchParams({
      from: 'calculator',
      layers: String(state.layers),
      thickness: `${state.thickness} mm`,
      width: String(state.width),
      height: String(state.height),
      quantity: String(state.quantity),
      finish: result.finish.quoteValue,
      price: String(result.price),
      range: `${result.low}-${result.high}`,
      days: `${result.days}-${result.daysHigh}`,
    });
    sendLink.href = `quote.html?${query.toString()}#quote-request`;
  };

  form.addEventListener('input', paint);
  form.addEventListener('change', paint);
  form.addEventListener('submit', (event) => event.preventDefault());

  qtyButtons.forEach((button) => {
    button.addEventListener('click', () => {
      quantityInput.value = button.dataset.quantity;
      paint();
    });
  });

  [widthInput, heightInput, quantityInput].forEach((input) => {
    input.addEventListener('blur', () => {
      const state = readState();
      if (input === widthInput) input.value = state.width;
      if (input === heightInput) input.value = state.height;
      if (input === quantityInput) input.value = state.quantity;
      paint();
    });
  });

  if (resetButton) {
    resetButton.addEventListener('click', () => {
      form.reset();
      window.setTimeout(paint, 0);
    });
  }

  paint();
})();
