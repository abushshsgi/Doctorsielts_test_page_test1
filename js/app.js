/**
 * Doctors AI - Test Selection Page
 * Handles filters, search, card interactions, and navigation
 */

(function () {
  'use strict';

  const TEST_NAMES = {
    full: 'Full IELTS Test',
    quick: 'Quick 2-Click Test',
    truefalse: 'True / False',
    multiple: 'Multiple Choice',
    matching: 'Matching',
    fillblanks: 'Fill in the Blanks',
    listening: 'Listening Test',
    speaking: 'Speaking Test'
  };

  // DOM elements
  const nav = document.getElementById('nav');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const searchInput = document.querySelector('.search-input');
  const cardsGrid = document.getElementById('cardsGrid');
  const testCards = document.querySelectorAll('.test-card');

  // State
  let activeFilter = 'all';
  let searchQuery = '';

  // Nav scroll effect
  function initNavScroll() {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  // Ripple effect on card click
  function createRipple(e, card) {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.position = 'absolute';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    card.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }

  // Navigate to test interface
  function navigateToTest(testType) {
    const url = new URL('test-interface.html', window.location.href);
    url.searchParams.set('test', testType);
    window.location.href = url.toString();
  }

  // Card click handler
  function handleCardClick(e) {
    const card = e.currentTarget;
    if (!card.matches('.test-card')) return;

    createRipple(e, card);

    // Brief visual feedback
    card.classList.add('selected');
    card.style.transform = 'scale(0.98)';
    setTimeout(() => {
      card.style.transform = '';
    }, 150);

    const testType = card.dataset.test;
    if (testType) {
      setTimeout(() => navigateToTest(testType), 300);
    }
  }

  // Filter cards
  function filterCards() {
    testCards.forEach((card) => {
      const category = card.dataset.category;
      const title = card.querySelector('.test-card-title')?.textContent?.toLowerCase() || '';
      const desc = card.querySelector('.test-card-desc')?.textContent?.toLowerCase() || '';
      const text = `${title} ${desc}`;

      const matchesFilter = activeFilter === 'all' || category === activeFilter;
      const matchesSearch = !searchQuery || text.includes(searchQuery.toLowerCase());

      card.style.display = matchesFilter && matchesSearch ? '' : 'none';
    });
  }

  // Filter tab click
  function handleFilterClick(e) {
    const tab = e.currentTarget;
    filterTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    activeFilter = tab.dataset.filter;
    filterCards();
  }

  // Search input
  function handleSearchInput(e) {
    searchQuery = e.target.value.trim();
    filterCards();
  }

  // Keyboard navigation
  function handleCardKeydown(e, card) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.click();
    }
  }

  // Initialize
  function init() {
    initNavScroll();

    filterTabs.forEach((tab) => {
      tab.addEventListener('click', handleFilterClick);
    });

    searchInput?.addEventListener('input', handleSearchInput);

    testCards.forEach((card) => {
      card.addEventListener('click', handleCardClick);
      card.addEventListener('keydown', (e) => handleCardKeydown(e, card));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
