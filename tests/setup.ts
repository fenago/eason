import '@testing-library/jest-dom/vitest';

// jsdom has no scrolling; Layout calls window.scrollTo on navigation.
window.scrollTo = () => {};
