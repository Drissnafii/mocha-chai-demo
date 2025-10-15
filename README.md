# 🧪 Veille : Tests Unitaires avec Mocha et Chai

## 📋 Table des matières
- [Introduction](#introduction)
- [Tests Unitaires vs Tests d'Intégration](#tests-unitaires-vs-tests-dintégration)
- [Installation et Configuration](#installation-et-configuration)
- [Structure du Projet](#structure-du-projet)
- [Mocha : Le Framework de Test](#mocha--le-framework-de-test)
- [Chai : La Bibliothèque d'Assertions](#chai--la-bibliothèque-dassertions)
- [Exemples Pratiques](#exemples-pratiques)
- [Exécution des Tests](#exécution-des-tests)
- [Bonnes Pratiques](#bonnes-pratiques)

---

## 📖 Introduction

Les tests unitaires sont une pratique essentielle du développement logiciel moderne. Ils permettent de :
- ✅ Vérifier que chaque unité de code fonctionne correctement
- 🐛 Détecter les bugs tôt dans le cycle de développement
- 🔄 Faciliter le refactoring en toute confiance
- 📝 Documenter le comportement attendu du code

---

## 🔍 Tests Unitaires vs Tests d'Intégration

### Tests Unitaires 🧩
- **Cible** : Une seule fonction, méthode ou classe isolée
- **Objectif** : Vérifier qu'une unité de code fonctionne correctement
- **Rapidité** : Très rapides (millisecondes)
- **Dépendances** : Aucune (ou mockées)
- **Exemple** : Tester une fonction `add(a, b)` qui retourne la somme

### Tests d'Intégration 🔗
- **Cible** : Interaction entre plusieurs composants
- **Objectif** : Vérifier que les composants fonctionnent ensemble
- **Rapidité** : Plus lents (secondes)
- **Dépendances** : Base de données, API, services externes
- **Exemple** : Tester un endpoint `/api/users` qui interroge la base de données

### Comparaison Visuelle

```
┌─────────────────────────────────────────────────┐
│            Pyramide des Tests                   │
├─────────────────────────────────────────────────┤
│                    ／＼                         │
│                   ／  ＼      Tests E2E         │
│                  ／────＼     (peu, lents)      │
│                 ／      ＼                       │
│                ／────────＼   Tests Intégration │
│               ／          ＼  (moyens)          │
│              ／────────────＼                    │
│             ／              ＼ Tests Unitaires  │
│            ／────────────────＼ (nombreux,      │
│           ／                  ＼ rapides)       │
└───────────────────────────────────────────────────┘
```

---

## 🚀 Installation et Configuration

### Prérequis
- Node.js (v16+)
- pnpm installé globalement : `npm install -g pnpm`

### Étape 1 : Initialiser le projet (si nouveau)
```bash
# Créer un dossier pour le projet
mkdir mocha-chai-demo
cd mocha-chai-demo

# Initialiser le projet
pnpm init
```

### Étape 2 : Installer Mocha et Chai
```bash
pnpm add -D mocha chai
```

**Explication des packages :**
- `mocha` : Framework de test qui organise et exécute les tests
- `chai` : Bibliothèque d'assertions pour écrire des tests lisibles
- `-D` : Dépendance de développement (dev dependency)

### Étape 3 : Configurer package.json

Ajoutez dans `package.json` :
```json
{
  "type": "module",
  "scripts": {
    "test": "mocha",
    "test:watch": "mocha --watch",
    "test:verbose": "mocha --reporter spec"
  }
}
```

**Explication :**
- `"type": "module"` : Active ES Modules (import/export)
- `test` : Lance tous les tests
- `test:watch` : Relance les tests automatiquement à chaque modification
- `test:verbose` : Affiche les résultats détaillés

### Étape 4 : Créer le fichier de configuration Mocha

Créez `.mocharc.json` :
```json
{
  "spec": "test/**/*.test.js",
  "require": [],
  "timeout": 5000,
  "color": true,
  "reporter": "spec"
}
```

**Explication :**
- `spec` : Où trouver les fichiers de test
- `timeout` : Temps max par test (5 secondes)
- `color` : Coloration syntaxique
- `reporter` : Format d'affichage des résultats

---

## 📁 Structure du Projet

```
mocha-chai-demo/
├── src/                    # Code source à tester
│   ├── math.js            # Fonctions mathématiques
│   ├── string-utils.js    # Utilitaires pour les chaînes
│   └── user.js            # Classe User
├── test/                   # Tests unitaires
│   ├── math.test.js       # Tests des fonctions math
│   ├── string-utils.test.js
│   └── user.test.js
├── package.json
├── .mocharc.json          # Configuration Mocha
└── README.md
```

**Convention de nommage :**
- Fichiers de test : `*.test.js` ou `*.spec.js`
- Un fichier de test par fichier source

---

## 🎯 Mocha : Le Framework de Test

### Concepts Clés

#### 1. `describe()` - Grouper les tests
```javascript
describe('Nom du groupe de tests', () => {
  // Tests ici
});
```
- Organise les tests en suites logiques
- Peut être imbriqué pour une meilleure organisation

#### 2. `it()` - Définir un test
```javascript
it('devrait faire quelque chose', () => {
  // Code du test
});
```
- Décrit un comportement attendu
- Commence souvent par "devrait..." ou "should..."

#### 3. Hooks - Préparer et nettoyer
```javascript
describe('Tests', () => {
  before(() => {
    // Exécuté UNE FOIS avant tous les tests
  });

  beforeEach(() => {
    // Exécuté AVANT CHAQUE test
  });

  afterEach(() => {
    // Exécuté APRÈS CHAQUE test
  });

  after(() => {
    // Exécuté UNE FOIS après tous les tests
  });
});
```

### Exemple Simple
```javascript
import { expect } from 'chai';

describe('Calculatrice', () => {
  describe('Addition', () => {
    it('devrait additionner 2 + 3 = 5', () => {
      const result = 2 + 3;
      expect(result).to.equal(5);
    });
  });
});
```

---

## ✅ Chai : La Bibliothèque d'Assertions

Chai offre plusieurs styles d'assertions. Nous utilisons le style **expect** (BDD).

### Assertions Courantes

#### 1. Égalité
```javascript
expect(5).to.equal(5);              // Égalité stricte (===)
expect({ a: 1 }).to.deep.equal({ a: 1 }); // Égalité profonde d'objets
expect(5).to.not.equal(3);          // Négation
```

#### 2. Types
```javascript
expect('hello').to.be.a('string');
expect([1, 2, 3]).to.be.an('array');
expect({ name: 'Alice' }).to.be.an('object');
expect(null).to.be.null;
expect(undefined).to.be.undefined;
```

#### 3. Booléens
```javascript
expect(true).to.be.true;
expect(false).to.be.false;
expect(1 > 0).to.be.true;
```

#### 4. Nombres
```javascript
expect(5).to.be.above(3);           // >
expect(5).to.be.below(10);          // <
expect(5).to.be.at.least(5);        // >=
expect(5).to.be.at.most(5);         // <=
expect(3.14).to.be.closeTo(3.1, 0.1); // Nombres décimaux
```

#### 5. Chaînes de caractères
```javascript
expect('hello world').to.include('world');
expect('hello').to.have.lengthOf(5);
expect('hello').to.match(/^h/);     // Regex
```

#### 6. Tableaux
```javascript
expect([1, 2, 3]).to.include(2);
expect([1, 2, 3]).to.have.lengthOf(3);
expect([1, 2, 3]).to.have.members([1, 2, 3]);
```

#### 7. Objets
```javascript
expect({ name: 'Alice', age: 25 }).to.have.property('name');
expect({ name: 'Alice' }).to.have.property('name', 'Alice');
expect({ a: 1, b: 2 }).to.have.all.keys('a', 'b');
```

#### 8. Exceptions (Erreurs)
```javascript
expect(() => throw new Error('Oups')).to.throw();
expect(() => throw new Error('Oups')).to.throw('Oups');
expect(() => throw new Error('Oups')).to.throw(Error);
```

---

## 💡 Exemples Pratiques

### Exemple 1 : Tester des Fonctions Simples

**Code source** (`src/math.js`) :
```javascript
export function add(a, b) {
  return a + b;
}

export function divide(a, b) {
  if (b === 0) {
    throw new Error('Division par zéro impossible');
  }
  return a / b;
}
```

**Tests** (`test/math.test.js`) :
```javascript
import { expect } from 'chai';
import { add, divide } from '../src/math.js';

describe('Fonctions Mathématiques', () => {
  describe('add()', () => {
    it('devrait additionner deux nombres positifs', () => {
      expect(add(2, 3)).to.equal(5);
    });

    it('devrait gérer les nombres négatifs', () => {
      expect(add(-5, -3)).to.equal(-8);
    });
  });

  describe('divide()', () => {
    it('devrait diviser deux nombres', () => {
      expect(divide(10, 2)).to.equal(5);
    });

    it('devrait lancer une erreur pour division par zéro', () => {
      expect(() => divide(10, 0)).to.throw('Division par zéro impossible');
    });
  });
});
```

### Exemple 2 : Tester une Classe

**Code source** (`src/user.js`) :
```javascript
export class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
    this.active = true;
  }

  isAdult() {
    return this.age >= 18;
  }

  deactivate() {
    this.active = false;
  }
}
```

**Tests** (`test/user.test.js`) :
```javascript
import { expect } from 'chai';
import { User } from '../src/user.js';

describe('Classe User', () => {
  let user;

  beforeEach(() => {
    // Créer un nouvel utilisateur avant chaque test
    user = new User('Alice', 25);
  });

  it('devrait créer un utilisateur avec les bonnes propriétés', () => {
    expect(user.name).to.equal('Alice');
    expect(user.age).to.equal(25);
    expect(user.active).to.be.true;
  });

  it('devrait identifier un adulte', () => {
    expect(user.isAdult()).to.be.true;
  });

  it('devrait désactiver un utilisateur', () => {
    user.deactivate();
    expect(user.active).to.be.false;
  });
});
```

---

## ▶️ Exécution des Tests

### Commande de base
```bash
pnpm test
```

### Mode watch (développement)
```bash
pnpm run test:watch
```
Les tests se relancent automatiquement quand vous modifiez un fichier.

### Exécuter un fichier spécifique
```bash
pnpm exec mocha test/math.test.js
```

### Résultat attendu
```
  Tests Unitaires - Fonctions Mathématiques
    add()
      ✓ devrait additionner deux nombres positifs
      ✓ devrait additionner des nombres négatifs
      ✓ devrait additionner un nombre positif et un négatif
      ✓ devrait retourner le même nombre si on ajoute 0
    subtract()
      ✓ devrait soustraire deux nombres
      ✓ devrait gérer les résultats négatifs
    
  6 passing (12ms)
```

---

## ✨ Bonnes Pratiques

### 1. **Un test = Une assertion** (idéalement)
❌ Mauvais :
```javascript
it('devrait gérer les utilisateurs', () => {
  expect(user.name).to.equal('Alice');
  expect(user.isAdult()).to.be.true;
  expect(user.email).to.include('@');
});
```

✅ Bon :
```javascript
it('devrait avoir le bon nom', () => {
  expect(user.name).to.equal('Alice');
});

it('devrait être adulte', () => {
  expect(user.isAdult()).to.be.true;
});
```

### 2. **Nommage descriptif**
```javascript
// ✅ Bon
it('devrait retourner une erreur pour un email invalide', () => {});

// ❌ Mauvais
it('test email', () => {});
```

### 3. **Arrange, Act, Assert (AAA)**
```javascript
it('devrait calculer la somme correctement', () => {
  // Arrange : Préparer les données
  const a = 5;
  const b = 3;
  
  // Act : Exécuter l'action
  const result = add(a, b);
  
  // Assert : Vérifier le résultat
  expect(result).to.equal(8);
});
```

### 4. **Utiliser beforeEach pour éviter la duplication**
```javascript
describe('User', () => {
  let user;

  beforeEach(() => {
    user = new User('Alice', 25);
  });

  // Tous les tests utilisent le même user fraîchement créé
});
```

### 5. **Tester les cas limites**
```javascript
describe('divide()', () => {
  it('devrait diviser normalement', () => {
    expect(divide(10, 2)).to.equal(5);
  });

  it('devrait gérer division par zéro', () => {
    expect(() => divide(10, 0)).to.throw();
  });

  it('devrait gérer les décimales', () => {
    expect(divide(10, 3)).to.be.closeTo(3.33, 0.01);
  });
});
```

### 6. **Organisation des tests**
```
test/
├── unit/              # Tests unitaires
│   ├── math.test.js
│   └── user.test.js
└── integration/       # Tests d'intégration (pour plus tard)
    └── api.test.js
```

---

## 🎯 Guide de Présentation (10 minutes)

### 1. Introduction (2 min)
- Définir les tests unitaires
- Pourquoi c'est important
- Tests unitaires vs intégration

### 2. Configuration (2 min)
- Montrer l'installation : `pnpm add -D mocha chai`
- Expliquer la structure du projet
- Montrer `.mocharc.json` et `package.json`

### 3. Démonstration Live (4 min)
- Ouvrir `src/math.js` et `test/math.test.js`
- Expliquer `describe()` et `it()`
- Montrer les assertions Chai courantes
- Exécuter : `pnpm test`
- Montrer un test qui échoue puis le corriger

### 4. Bonnes Pratiques (2 min)
- Un test = une assertion
- Nommage descriptif
- Pattern AAA (Arrange, Act, Assert)
- Utilisation de `beforeEach()`

---

## 📚 Ressources Supplémentaires

- [Documentation Mocha](https://mochajs.org/)
- [Documentation Chai](https://www.chaijs.com/)
- [Guide des bonnes pratiques](https://github.com/goldbergyoni/javascript-testing-best-practices)

---

## 🚀 Pour Aller Plus Loin

### Prochaines Étapes (après la veille)
1. **Coverage** : Mesurer la couverture de code avec `c8` ou `nyc`
2. **Tests d'Intégration** : Tester les API avec Supertest
3. **Mocking** : Simuler des dépendances avec Sinon.js
4. **CI/CD** : Intégrer les tests dans GitHub Actions

---

## ❓ Questions Fréquentes

**Q : Quelle est la différence entre `equal` et `deep.equal` ?**
```javascript
expect({ a: 1 }).to.equal({ a: 1 });      // ❌ Échoue (références différentes)
expect({ a: 1 }).to.deep.equal({ a: 1 }); // ✅ Réussit (comparaison profonde)
```

**Q : Comment tester du code asynchrone ?**
```javascript
it('devrait résoudre une promesse', async () => {
  const result = await fetchData();
  expect(result).to.equal('data');
});
```

**Q : pnpm vs npm ?**
- `pnpm` est plus rapide et économise de l'espace disque
- Utilise des liens symboliques au lieu de dupliquer les packages
- Commandes identiques : `pnpm add` = `npm install`

---

## 🎉 C'est Prêt !

Vous avez maintenant :
- ✅ Une structure de projet organisée
- ✅ Des exemples de tests clairs et commentés
- ✅ Un guide complet pour la présentation
- ✅ Des bonnes pratiques à partager

**Lancez les tests pour vérifier :**
```bash
pnpm install
pnpm test
```

Bonne veille ! 🚀
