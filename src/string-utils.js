/**
 * Fonctions de manipulation de chaînes pour la démonstration
 */

export function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export function reverse(str) {
  return str.split('').reverse().join('');
}

export function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}

export function countWords(str) {
  if (!str || str.trim() === '') return 0;
  return str.trim().split(/\s+/).length;
}
