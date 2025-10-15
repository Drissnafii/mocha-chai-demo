import { expect } from 'chai';
import { User } from '../src/user.js';

describe('Tests Unitaires - Classe User', () => {
  
  // beforeEach() : exécuté avant chaque test
  // On peut créer des données de test réutilisables
  let user;

  beforeEach(() => {
    // Cette fonction s'exécute avant chaque test
    user = new User('Alice', 25, 'alice@example.com');
  });

  describe('Création et propriétés', () => {
    it('devrait créer un utilisateur avec les bonnes propriétés', () => {
      expect(user).to.be.an('object');
      expect(user.name).to.equal('Alice');
      expect(user.age).to.equal(25);
      expect(user.email).to.equal('alice@example.com');
    });

    it('devrait avoir la propriété active à true par défaut', () => {
      expect(user.active).to.be.true;
    });

    it('devrait avoir toutes les propriétés requises', () => {
      expect(user).to.have.property('name');
      expect(user).to.have.property('age');
      expect(user).to.have.property('email');
      expect(user).to.have.property('active');
    });
  });

  describe('isAdult()', () => {
    it('devrait retourner true pour un utilisateur de 18 ans ou plus', () => {
      expect(user.isAdult()).to.be.true;
    });

    it('devrait retourner false pour un mineur', () => {
      const minor = new User('Bob', 16, 'bob@example.com');
      expect(minor.isAdult()).to.be.false;
    });

    it('devrait retourner true exactement à 18 ans', () => {
      const adult = new User('Charlie', 18, 'charlie@example.com');
      expect(adult.isAdult()).to.be.true;
    });
  });

  describe('deactivate()', () => {
    it('devrait désactiver l\'utilisateur', () => {
      user.deactivate();
      expect(user.active).to.be.false;
    });
  });

  describe('updateEmail()', () => {
    it('devrait mettre à jour l\'email valide', () => {
      user.updateEmail('newemail@example.com');
      expect(user.email).to.equal('newemail@example.com');
    });

    it('devrait lancer une erreur pour un email invalide', () => {
      expect(() => user.updateEmail('invalidemail')).to.throw('Email invalide');
    });

    it('ne devrait pas modifier l\'email en cas d\'erreur', () => {
      const originalEmail = user.email;
      try {
        user.updateEmail('invalidemail');
      } catch (e) {
        // L'erreur est attendue
      }
      expect(user.email).to.equal(originalEmail);
    });
  });

  describe('getInfo()', () => {
    it('devrait retourner un objet avec les informations de l\'utilisateur', () => {
      const info = user.getInfo();
      
      expect(info).to.be.an('object');
      expect(info).to.have.property('name', 'Alice');
      expect(info).to.have.property('age', 25);
      expect(info).to.have.property('email', 'alice@example.com');
      expect(info).to.have.property('status', 'actif');
    });

    it('devrait afficher le statut correct après désactivation', () => {
      user.deactivate();
      const info = user.getInfo();
      expect(info.status).to.equal('inactif');
    });

    it('devrait contenir toutes les clés nécessaires', () => {
      const info = user.getInfo();
      expect(info).to.have.all.keys('name', 'age', 'email', 'status');
    });
  });
});
