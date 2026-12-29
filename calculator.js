/* Escale AI — calculateurs d'économies (agences & annonceurs)
   Fonctions pures exposées pour les tests, rendu DOM local au navigateur. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.EscaleCalc = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  const MANAGED_FROM = 500;
  const HOURS_PER_FTE_MONTH = (35 * 52) / 12;

  const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);
  const clamp = (v, min, max) => Math.min(max, Math.max(min, num(v)));

  function agencySavings(inputs) {
    const accounts = clamp(inputs.accounts, 0, 1000);
    const hoursPerAccount = clamp(inputs.hoursPerAccount, 0, 200);
    const hourlyCost = clamp(inputs.hourlyCost, 0, 1000);
    const automationRate = clamp(inputs.automationRate, 0, 100) / 100;
    const hoursSaved = accounts * hoursPerAccount * automationRate;
    const monthly = hoursSaved * hourlyCost;
    const annual = monthly * 12;
    const fte = hoursSaved / HOURS_PER_FTE_MONTH;
    const netMonthly = monthly - MANAGED_FROM;
    return {
      accounts, hoursPerAccount, hourlyCost, automationRate: automationRate * 100,
      hoursSaved, monthly, annual, fte,
      netMonthly, netAnnual: netMonthly * 12,
      roi: MANAGED_FROM ? monthly / MANAGED_FROM : 0,
      managedFrom: MANAGED_FROM,
    };
  }

  function advertiserSavings(inputs) {
    const spend = clamp(inputs.spend, 0, 10000000);
    const feeRate = clamp(inputs.feeRate, 0, 100) / 100;
    const feeShare = clamp(inputs.feeShare, 0, 100) / 100;
    const internalHours = clamp(inputs.internalHours, 0, 1000);
    const hourlyCost = clamp(inputs.hourlyCost, 0, 1000);
    const internalAutomation = clamp(inputs.internalAutomation, 0, 100) / 100;
    const feesMonthly = spend * feeRate;
    const feesSaved = feesMonthly * feeShare;
    const hoursSaved = internalHours * internalAutomation;
    const timeSaved = hoursSaved * hourlyCost;
    const routineCost = feesSaved + internalHours * hourlyCost;
    const monthly = feesSaved + timeSaved;
    const annual = monthly * 12;
    const netMonthly = monthly - MANAGED_FROM;
    return {
      spend, feeRate: feeRate * 100, feeShare: feeShare * 100,
      internalHours, hourlyCost, internalAutomation: internalAutomation * 100,
      feesMonthly, feesSaved, hoursSaved, timeSaved, routineCost,
      monthly, annual, netMonthly, netAnnual: netMonthly * 12,
      roi: MANAGED_FROM ? monthly / MANAGED_FROM : 0,
      managedFrom: MANAGED_FROM,
    };
  }

  const EUR = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const DEC1 = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });
  const DEC2 = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 });
  const fmtEuro = (v) => EUR.format(Math.round(v));
  const fmtHours = (v) => DEC1.format(v) + ' h';
  const fmtPct = (v) => DEC1.format(v) + ' %';
  const fmtFte = (v) => DEC2.format(v) + ' ETP';
  const fmtMult = (v) => DEC1.format(v) + '×';

  function formatField(input) {
    const v = Number(input.value);
    switch (input.dataset.format) {
      case 'euro': return fmtEuro(v);
      case 'hours': return fmtHours(v);
      case 'pct': return fmtPct(v);
      default: return DEC1.format(v);
    }
  }

  function initCalculator(shell) {
    const type = shell.dataset.calc;
    const typeCalc = type === 'advertiser' ? advertiserSavings : agencySavings;
    const inputs = [...shell.querySelectorAll('[data-calc-input]')];
    const outs = {};
    shell.querySelectorAll('[data-calc-out]').forEach((el) => { outs[el.dataset.calcOut] = el; });

    const setOut = (key, text) => { if (outs[key]) outs[key].textContent = text; };

    const render = () => {
      const values = {};
      inputs.forEach((input) => {
        values[input.dataset.calcInput] = Number(input.value);
        const badge = shell.querySelector('[data-value-for="' + input.id + '"]');
        if (badge) badge.textContent = formatField(input);
      });
      const r = typeCalc(values);
      setOut('annual', fmtEuro(r.annual));
      setOut('hours', fmtHours(r.hoursSaved));
      setOut('monthly', fmtEuro(r.monthly));
      setOut('net', (r.netMonthly >= 0 ? '+' : '') + fmtEuro(r.netMonthly) + ' /mois');
      if (type === 'advertiser') {
        setOut('fees', fmtEuro(r.feesSaved));
        setOut('time', fmtEuro(r.timeSaved));
        setOut('routine', fmtEuro(r.routineCost));
        setOut('basis', fmtEuro(r.feesMonthly) + ' d’honoraires mensuels dont ' + fmtPct(r.feeShare) +
          ' repris, et ' + fmtHours(r.internalHours) + ' internes dont ' + fmtPct(r.internalAutomation) + ' automatisables.');
      } else {
        setOut('fte', fmtFte(r.fte));
        setOut('basis', r.accounts + ' comptes × ' + DEC1.format(r.hoursPerAccount) + ' h × ' +
          fmtPct(r.automationRate) + ' automatisables.');
      }
    };

    inputs.forEach((input) => input.addEventListener('input', render));
    render();
  }

  if (typeof document !== 'undefined') {
    const boot = () => document.querySelectorAll('[data-calc]').forEach(initCalculator);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
  }

  return { agencySavings, advertiserSavings, initCalculator, MANAGED_FROM };
});
