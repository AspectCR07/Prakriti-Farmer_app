'use strict';

(() => {
  const $ = (id) => document.getElementById(id);

  // Disease guide
  const cards = document.querySelectorAll('.image-card');
  cards.forEach((card) => {
    card.addEventListener('click', () => {
      cards.forEach((other) => other.setAttribute('aria-pressed', String(other === card)));
      $('diseaseName').textContent = card.dataset.name;
      $('diseaseText').textContent = card.dataset.description;
      $('diseaseAction').textContent = card.dataset.action;
      $('description').hidden = false;
      $('description').scrollIntoView({ block: 'nearest' });
    });
  });

  // Crop advice
  const form = $('cropForm');
  const state = $('state');
  const crop = $('crop');
  const issue = $('issue');
  const error = $('formError');
  const submit = form.querySelector('[type="submit"]');
  const modal = $('solutionModal');

  function updateCrops() {
    const selected = state.selectedOptions[0];
    const list = selected.dataset.crops ? selected.dataset.crops.split(',') : [];
    crop.replaceChildren(new Option('Select a crop', ''), ...list.map((name) => new Option(name, name)));
    crop.disabled = list.length === 0;
    issue.value = '';
    issue.disabled = true;
    error.textContent = '';
  }

  state.addEventListener('change', updateCrops);
  crop.addEventListener('change', () => {
    issue.disabled = !crop.value;
  });
  // The reset event fires before the fields are cleared.
  form.addEventListener('reset', () => setTimeout(updateCrops));
  // Browsers may restore an earlier state choice when the page reloads.
  updateCrops();

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    error.textContent = '';
    submit.disabled = true;
    try {
      const query = new URLSearchParams({ state: state.value, crop: crop.value, issue: issue.value });
      const response = await fetch(`/api/advice?${query}`);
      const advice = await response.json();
      if (!response.ok) {
        error.textContent = advice.error;
        return;
      }
      showAdvice(advice);
    } catch {
      error.textContent = 'Could not load advice. Check your connection and try again.';
    } finally {
      submit.disabled = false;
    }
  });

  function showAdvice(advice) {
    $('solutionTitle').textContent = `${advice.issue}: ${advice.crop} in ${advice.state}`;
    $('solutionSummary').textContent = advice.summary;
    $('solutionSteps').replaceChildren(...advice.steps.map((step) => {
      const item = document.createElement('li');
      item.textContent = step;
      return item;
    }));
    $('solutionNote').textContent = advice.cropNote ?? '';
    $('solutionNote').hidden = !advice.cropNote;
    modal.showModal();
  }

  $('closeModal').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (event) => {
    if (event.target !== modal) return;
    const box = modal.getBoundingClientRect();
    const inside = event.clientX >= box.left && event.clientX <= box.right
      && event.clientY >= box.top && event.clientY <= box.bottom;
    if (!inside) modal.close();
  });
})();
