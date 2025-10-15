# 📝 Antisèche Mocha/Chai - Référence Rapide

## 🎯 Structure de Base

```javascript
import { expect } from 'chai';

describe('Nom du groupe', () => {
  it('devrait faire quelque chose', () => {
    // Votre test ici
  });
});
```

---

## 🔧 Hooks Mocha

```javascript
describe('Tests', () => {
  before(() => {
    // Exécuté UNE FOIS avant TOUS les tests
  });

  beforeEach(() => {
    // Exécuté avant CHAQUE test
  });

  afterEach(() => {
    // Exécuté après CHAQUE test
  });

  after(() => {
    // Exécuté UNE FOIS après TOUS les tests
  });
});
```

---

## ✅ Assertions Chai les Plus Utilisées

### Égalité
```javascript
expect(5).to.equal(5);                          // ===
expect({ a: 1 }).to.deep.equal({ a: 1 });      // Comparaison profonde
expect(x).to.not.equal(y);                      // Négation
```

### Types
```javascript
expect('hello').to.be.a('string');
expect([1, 2]).to.be.an('array');
expect({ a: 1 }).to.be.an('object');
expect(null).to.be.null;
expect(undefined).to.be.undefined;
```

### Booléens
```javascript
expect(true).to.be.true;
expect(false).to.be.false;
expect(condition).to.be.true;
```

### Nombres
```javascript
expect(5).to.be.above(3);                // >
expect(5).to.be.below(10);               // <
expect(5).to.be.at.least(5);             // >=
expect(5).to.be.at.most(5);              // <=
expect(3.14).to.be.closeTo(3.1, 0.1);    // ± delta
```

### Chaînes
```javascript
expect('hello world').to.include('world');
expect('hello').to.have.lengthOf(5);
expect('hello').to.match(/^h/);           // Regex
```

### Tableaux
```javascript
expect([1, 2, 3]).to.include(2);
expect([1, 2, 3]).to.have.lengthOf(3);
expect([1, 2]).to.have.members([1, 2]);
expect([1, 2, 3]).to.be.an('array').that.is.not.empty;
```

### Objets
```javascript
expect({ name: 'Alice' }).to.have.property('name');
expect({ name: 'Alice' }).to.have.property('name', 'Alice');
expect({ a: 1, b: 2 }).to.have.all.keys('a', 'b');
expect(obj).to.be.an('object').that.is.not.empty;
```

### Exceptions
```javascript
expect(() => maFonction()).to.throw();
expect(() => maFonction()).to.throw('Message erreur');
expect(() => maFonction()).to.throw(Error);
```

---

## 🚀 Commandes pnpm

```bash
pnpm install                    # Installer les dépendances
pnpm test                       # Lancer tous les tests
pnpm run test:watch            # Mode watch (auto-refresh)
pnpm exec mocha test/file.test.js  # Tester un fichier spécifique
```

---

## 📐 Pattern AAA (Arrange, Act, Assert)

```javascript
it('devrait calculer correctement', () => {
  // Arrange : Préparer
  const a = 5;
  const b = 3;
  
  // Act : Agir
  const result = add(a, b);
  
  // Assert : Vérifier
  expect(result).to.equal(8);
});
```

---

## 🎨 Exemples Complets

### Test de Fonction Simple
```javascript
describe('add()', () => {
  it('devrait additionner deux nombres', () => {
    expect(add(2, 3)).to.equal(5);
  });
  
  it('devrait gérer les négatifs', () => {
    expect(add(-2, -3)).to.equal(-5);
  });
});
```

### Test avec beforeEach
```javascript
describe('User', () => {
  let user;
  
  beforeEach(() => {
    user = new User('Alice', 25);
  });
  
  it('devrait créer un utilisateur', () => {
    expect(user.name).to.equal('Alice');
  });
  
  it('devrait être adulte', () => {
    expect(user.isAdult()).to.be.true;
  });
});
```

### Test d'Erreur
```javascript
describe('divide()', () => {
  it('devrait lancer une erreur si division par zéro', () => {
    expect(() => divide(10, 0)).to.throw('Division par zéro impossible');
  });
});
```

---

## 💡 Conseils Rapides

✅ **Faire**
- Un test = une assertion (idéalement)
- Noms de tests descriptifs
- Utiliser beforeEach pour éviter la duplication
- Tester les cas limites (0, null, undefined, négatifs)

❌ **Éviter**
- Tests interdépendants
- Noms de tests vagues ("test1", "test2")
- Tests trop longs
- Oublier les cas d'erreur

---

## 📊 Interprétation des Résultats

```
✔ Test réussi (vert)
✖ Test échoué (rouge)
- Test ignoré (jaune)

43 passing (15ms)  ← Tous les tests passent en 15ms
```

---

## 🔗 Liens Utiles

- **Mocha** : https://mochajs.org/
- **Chai** : https://www.chaijs.com/
- **Chai Assertions** : https://www.chaijs.com/api/bdd/
