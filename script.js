
document.addEventListener('DOMContentLoaded', function () {
  const wrapper = document.getElementById('custom-multiselect');
  const inputWrapper = wrapper.querySelector('.multi-select-input');
  const dropdown = wrapper.querySelector('.multi-select-dropdown');
  const inputField = inputWrapper.querySelector('input');
  const clearBtn = wrapper.querySelector('.multi-select-clear');

  let selected = [];

  // Toggle dropdown
  inputWrapper.addEventListener('click', () => {
    dropdown.classList.toggle('open');
  });

  // Option selection
  dropdown.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
    checkbox.addEventListener('change', function () {
      const val = this.value;

      if (this.checked) {
        if (!selected.includes(val)) {
          selected.push(val);
        }
      } else {
        selected = selected.filter(item => item !== val);
      }

      renderTags();
    });
  });

  // Render tags
  function renderTags() {
    const existingTags = inputWrapper.querySelectorAll('.tag');
    existingTags.forEach(tag => tag.remove());

    selected.forEach(val => {
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.innerHTML = `${val}<span class="remove-tag">&times;</span>`;
      inputWrapper.insertBefore(tag, inputField);

      tag.querySelector('.remove-tag').addEventListener('click', () => {
        selected = selected.filter(item => item !== val);
        const checkbox = dropdown.querySelector(`input[value="${val}"]`);
        if (checkbox) checkbox.checked = false;
        renderTags();
      });
    });

    inputField.placeholder = selected.length ? '' : 'Select options...';
  }

  // Clear all
  clearBtn.addEventListener('click', () => {
    selected = [];
    dropdown.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    renderTags();
  });

  // Outside click
  document.addEventListener('click', function (e) {
    if (!wrapper.contains(e.target)) {
      dropdown.classList.remove('open');
    }
  });
});

