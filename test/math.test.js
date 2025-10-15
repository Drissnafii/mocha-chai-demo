import { expect } from 'chai';
import { add, subtract, multiply, divide, isEven, isPrime } from '../src/math.js';

describe('Tests Unitaires - Fonctions Mathématiques', () => {
  
  // describe() : groupe de tests pour une fonctionnalité
  // it() : un test individuel
  
  describe('add()', () => {
    it('devrait additionner deux nombres positifs', () => {
      const result = add(2, 3);
      expect(result).to.equal(5);
    });

    it('devrait additionner des nombres négatifs', () => {
      expect(add(-5, -3)).to.equal(-8);
    });

    it('devrait additionner un nombre positif et un négatif', () => {
      expect(add(10, -4)).to.equal(6);
    });

    it('devrait retourner le même nombre si on ajoute 0', () => {
      expect(add(42, 0)).to.equal(42);
    });
  });

  describe('subtract()', () => {
    it('devrait soustraire deux nombres', () => {
      expect(subtract(10, 3)).to.equal(7);
    });

    it('devrait gérer les résultats négatifs', () => {
      expect(subtract(3, 10)).to.equal(-7);
    });
  });

  describe('multiply()', () => {
    it('devrait multiplier deux nombres positifs', () => {
      expect(multiply(4, 5)).to.equal(20);
    });

    it('devrait retourner 0 si un des nombres est 0', () => {
      expect(multiply(5, 0)).to.equal(0);
    });

    it('devrait gérer les nombres négatifs', () => {
      expect(multiply(-3, 4)).to.equal(-12);
    });
  });

  describe('divide()', () => {
    it('devrait diviser deux nombres', () => {
      expect(divide(10, 2)).to.equal(5);
    });

    it('devrait gérer les décimales', () => {
      expect(divide(10, 3)).to.be.closeTo(3.33, 0.01);
    });

    it('devrait lancer une erreur en cas de division par zéro', () => {
      // Pour tester les erreurs, on utilise expect(() => ...).to.throw()
      expect(() => divide(10, 0)).to.throw('Division par zéro impossible');
    });
  });

  describe('isEven()', () => {
    it('devrait retourner true pour les nombres pairs', () => {
      expect(isEven(4)).to.be.true;
      expect(isEven(0)).to.be.true;
      expect(isEven(-2)).to.be.true;
    });

    it('devrait retourner false pour les nombres impairs', () => {
      expect(isEven(3)).to.be.false;
      expect(isEven(-5)).to.be.false;
    });
  });

  describe('isPrime()', () => {
    it('devrait identifier les nombres premiers', () => {
      expect(isPrime(2)).to.be.true;
      expect(isPrime(3)).to.be.true;
      expect(isPrime(17)).to.be.true;
    });

    it('devrait retourner false pour les non-premiers', () => {
      expect(isPrime(1)).to.be.false;
      expect(isPrime(4)).to.be.false;
      expect(isPrime(15)).to.be.false;
    });
  });
});
