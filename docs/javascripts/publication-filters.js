function applyPublicationFilters(filters) {
  const scope = filters.closest('article') || document;
  const tag = filters.dataset.selectedTag;
  const venue = filters.querySelector('.pub-venue-select').value;
  const entries = scope.querySelectorAll('[data-publication-entry="true"]');
  const years = new Set();
  let count = 0;

  entries.forEach(entry => {
    const matches = (!tag || entry.dataset.tags.split(' ').includes(tag)) &&
      (!venue || entry.dataset.venue === venue);
    entry.parentElement.hidden = !matches;
    if (matches) {
      years.add(entry.dataset.year);
      count++;
    }
  });
  scope.querySelectorAll('[data-publication-year]').forEach(header => {
    header.hidden = !years.has(header.dataset.publicationYear);
  });
  filters.querySelectorAll('.pub-filter-chip').forEach(chip => {
    const active = chip.dataset.value === tag;
    chip.classList.toggle('is-active', active);
    chip.setAttribute('aria-pressed', String(active));
  });
  filters.dataset.selectedVenue = venue;
  filters.querySelector('.pub-filter-clear').disabled = !tag && !venue;
  filters.querySelector('.pub-count').textContent = count === entries.length
    ? count + (count === 1 ? ' paper' : ' papers')
    : count + ' of ' + entries.length + ' papers';
}

function initializePublicationFilters(root) {
  const doc = root && root.querySelectorAll ? root : document;
  doc.querySelectorAll('.pub-filters').forEach(filters => {
    const venue = filters.querySelector('.pub-venue-select');
    const chips = [...filters.querySelectorAll('.pub-filter-chip')];
    const params = new URLSearchParams(location.search);
    filters.dataset.selectedTag = chips.find(chip => chip.dataset.value === params.get('tag'))?.dataset.value || '';
    venue.value = params.get('venue') || '';
    if (venue.selectedIndex < 0) venue.value = '';
    applyPublicationFilters(filters);

    if (filters.dataset.pubFiltersInitialized) return;
    filters.dataset.pubFiltersInitialized = 'true';

    // Keep the filtered view shareable without creating a history entry per click.
    function update() {
      applyPublicationFilters(filters);
      const url = new URL(location.href);
      for (const [key, value] of [['tag', filters.dataset.selectedTag], ['venue', venue.value]]) {
        if (value) url.searchParams.set(key, value);
        else url.searchParams.delete(key);
      }
      url.hash = '';
      history.replaceState(history.state, '', url);
    }
    chips.forEach(chip => chip.addEventListener('click', () => {
      filters.dataset.selectedTag = filters.dataset.selectedTag === chip.dataset.value ? '' : chip.dataset.value;
      update();
    }));
    venue.addEventListener('change', update);
    filters.querySelector('.pub-filter-clear').addEventListener('click', () => {
      filters.dataset.selectedTag = '';
      venue.value = '';
      update();
    });
  });
}

document.addEventListener('DOMContentLoaded', () => initializePublicationFilters(document));
if (typeof document$ !== 'undefined' && document$ && typeof document$.subscribe === 'function') {
  document$.subscribe(initializePublicationFilters);
}
