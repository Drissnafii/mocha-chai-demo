import { expect } from 'chai';
import { capitalize, reverse, isPalindrome, countWords } from '../src/string-utils.js';

describe('Tests Unitaires - Manipulation de Chaînes', () => {
  
  describe('capitalize()', () => {
    it('devrait mettre la première lettre en majuscule', () => {
      expect(capitalize('hello')).to.equal('Hello');
    });

    it('devrait convertir le reste en minuscules', () => {
      expect(capitalize('hELLO')).to.equal('Hello');
    });

    it('devrait retourner une chaîne vide pour une entrée vide', () => {
      expect(capitalize('')).to.equal('');
    });
  });

  describe('reverse()', () => {
    it('devrait inverser une chaîne', () => {
      expect(reverse('hello')).to.equal('olleh');
    });

    it('devrait gérer les chaînes palindromes', () => {
      expect(reverse('radar')).to.equal('radar');
    });

    it('devrait gérer les chaînes vides', () => {
      expect(reverse('')).to.equal('');
    });
  });

  describe('isPalindrome()', () => {
    it('devrait identifier les palindromes simples', () => {
      expect(isPalindrome('radar')).to.be.true;
      expect(isPalindrome('level')).to.be.true;
    });

    it('devrait ignorer la casse', () => {
      expect(isPalindrome('Radar')).to.be.true;
    });

    it('devrait ignorer les espaces et caractères spéciaux', () => {
      expect(isPalindrome('A man a plan a canal Panama')).to.be.true;
    });

    it('devrait retourner false pour les non-palindromes', () => {
      expect(isPalindrome('hello')).to.be.false;
    });
  });

  describe('countWords()', () => {
    it('devrait compter les mots dans une phrase', () => {
      expect(countWords('Hello world')).to.equal(2);
    });

    it('devrait gérer les espaces multiples', () => {
      expect(countWords('Hello    world   test')).to.equal(3);
    });

    it('devrait retourner 0 pour une chaîne vide', () => {
      expect(countWords('')).to.equal(0);
      expect(countWords('   ')).to.equal(0);
    });

    it('devrait compter un seul mot', () => {
      expect(countWords('Hello')).to.equal(1);
    });
  });
});
