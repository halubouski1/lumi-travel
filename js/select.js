document.querySelectorAll('.custom-select').forEach((select) => {
  const trigger = select.querySelector('.custom-select__trigger');
  const dropdown = select.querySelector('.custom-select__dropdown');
  const label = trigger.querySelector('.custom-select__trigger-label');

  if (!trigger || !dropdown) return;

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = dropdown.classList.contains('is-open');

    // close all other open dropdowns
    document.querySelectorAll('.custom-select__dropdown.is-open').forEach((d) => {
      d.classList.remove('is-open');
      d.closest('.custom-select').querySelector('.custom-select__trigger').classList.remove('is-active');
    });

    if (!isOpen) {
      dropdown.classList.add('is-open');
      trigger.classList.add('is-active');
    }
  });

  dropdown.querySelectorAll('.custom-select__option').forEach((option) => {
    option.addEventListener('click', () => {
      dropdown.querySelectorAll('.custom-select__option').forEach((o) => o.classList.remove('is-selected'));
      option.classList.add('is-selected');

      if (label) label.textContent = option.dataset.value ?? option.textContent.trim();

      dropdown.classList.remove('is-open');
      trigger.classList.remove('is-active');

      select.dispatchEvent(new CustomEvent('custom-select:change', {
        bubbles: true,
        detail: { value: option.dataset.value ?? option.textContent.trim(), option },
      }));
    });
  });
});

document.addEventListener('click', () => {
  document.querySelectorAll('.custom-select__dropdown.is-open').forEach((d) => {
    d.classList.remove('is-open');
    d.closest('.custom-select').querySelector('.custom-select__trigger').classList.remove('is-active');
  });
});
