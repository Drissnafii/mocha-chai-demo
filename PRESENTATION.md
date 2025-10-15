# 🎤 Guide de Présentation - Veille Tests Unitaires (10 minutes)

## ⏱️ Plan de Présentation

### 1️⃣ Introduction (2 minutes)

**Dire :**
> "Aujourd'hui, on va parler des tests unitaires avec Mocha et Chai. Je vais vous montrer comment mettre en place des tests simples et efficaces."

**Points clés :**
- ✅ Qu'est-ce qu'un test unitaire ? → Tester UNE fonction/méthode isolée
- 🚀 Pourquoi c'est important ? → Détecter les bugs tôt, faciliter le refactoring
- 🔍 Différence avec tests d'intégration

**Montrer le schéma pyramide des tests** (dans le README)

---

### 2️⃣ Différence Unit vs Intégration (1 minute)

**Tableau à dessiner ou montrer :**

| Aspect | Test Unitaire | Test Intégration |
|--------|--------------|------------------|
| Cible | 1 fonction | Plusieurs composants |
| Rapidité | Millisecondes | Secondes |
| Dépendances | Aucune | DB, API, etc. |
| Exemple | `add(2, 3) = 5` | `POST /api/users` |

**Dire :**
> "Aujourd'hui on se concentre sur les tests unitaires - les plus simples et les plus rapides."

---

### 3️⃣ Configuration (2 minutes)

**Étapes à montrer en live :**

```bash
# 1. Installation (montrer package.json)
pnpm add -D mocha chai

# 2. Configuration package.json
"type": "module"
"scripts": { "test": "mocha 'test/**/*.test.js'" }

# 3. Structure du projet
src/       ← Code à tester
test/      ← Fichiers de tests
```

**Dire :**
> "On utilise pnpm au lieu de npm - c'est plus rapide et économise de l'espace. Les commandes sont identiques."

**Montrer fichiers :**
- `src/math.js` - le code à tester
- `test/math.test.js` - les tests

---

### 4️⃣ Démonstration Live (4 minutes)

#### A. Structure de base (1 min)

**Ouvrir `test/math.test.js` et expliquer :**

```javascript
import { expect } from 'chai';
import { add } from '../src/math.js';

describe('Nom du groupe', () => {
  it('devrait faire quelque chose', () => {
    // Test ici
  });
});
```

**Dire :**
- `describe()` = groupe de tests (comme un dossier)
- `it()` = un test individuel
- `expect()` = vérifier un résultat

#### B. Premier test simple (1 min)

**Montrer et expliquer :**

```javascript
it('devrait additionner deux nombres', () => {
  const result = add(2, 3);
  expect(result).to.equal(5);
});
```

**Exécuter :**
```bash
pnpm test
```

**Montrer le résultat vert ✔**

#### C. Assertions Chai (1 min)

**Montrer les assertions les plus courantes :**

```javascript
// Égalité
expect(5).to.equal(5);

// Booléens
expect(true).to.be.true;
expect(false).to.be.false;

// Types
expect('hello').to.be.a('string');
expect([1, 2]).to.be.an('array');

// Erreurs
expect(() => divide(10, 0)).to.throw('Division par zéro');
```

**Dire :**
> "Chai rend les tests très lisibles, presque comme de l'anglais."

#### D. Test qui échoue (1 min)

**Modifier un test pour le faire échouer :**

```javascript
it('devrait additionner deux nombres', () => {
  expect(add(2, 3)).to.equal(6); // ❌ Erreur volontaire
});
```

**Exécuter `pnpm test` et montrer l'erreur rouge ✖**

**Dire :**
> "Quand un test échoue, Mocha nous montre exactement quel test et pourquoi."

**Corriger le test et relancer → vert ✔**

---

### 5️⃣ Bonnes Pratiques (1 minute)

**Points à mentionner :**

✅ **Un test = une assertion**
```javascript
// ✅ Bon
it('devrait retourner 5', () => {
  expect(add(2, 3)).to.equal(5);
});

// ❌ Éviter
it('devrait tout tester', () => {
  expect(add(2, 3)).to.equal(5);
  expect(subtract(5, 2)).to.equal(3);
  expect(multiply(2, 3)).to.equal(6);
});
```

✅ **Nommage descriptif**
```javascript
it('devrait lancer une erreur pour division par zéro', () => {});
```

✅ **Pattern AAA : Arrange, Act, Assert**
```javascript
it('test', () => {
  // Arrange : préparer
  const a = 5;
  
  // Act : agir
  const result = add(a, 3);
  
  // Assert : vérifier
  expect(result).to.equal(8);
});
```

✅ **beforeEach pour éviter duplication**
```javascript
let user;
beforeEach(() => {
  user = new User('Alice', 25);
});
```

---

### 6️⃣ Conclusion et Questions (30 secondes)

**Dire :**
> "Voilà pour les tests unitaires avec Mocha et Chai ! C'est simple à mettre en place et ça apporte beaucoup de valeur. Le projet complet est disponible avec tous les exemples et un README détaillé."

**Récapitulatif :**
- ✅ Tests unitaires = rapides et isolés
- 🔧 Mocha = framework de test
- ✅ Chai = assertions lisibles
- 📝 Un test = une assertion
- 🎯 Pattern AAA

**Questions ?**

---

## 📋 Checklist Avant Présentation

- [ ] Terminal ouvert dans `/home/dendo/dev/mocha-test`
- [ ] Dépendances installées (`pnpm install`)
- [ ] VS Code ouvert avec les fichiers :
  - [ ] `test/math.test.js`
  - [ ] `src/math.js`
  - [ ] `README.md` (pour référence)
- [ ] Tests qui passent (`pnpm test`) → vérifier avant
- [ ] Browser avec documentation Chai ouverte (au cas où)

---

## 💡 Astuces Présentation

### Si on vous demande...

**"Pourquoi pas Jest ?"**
> Jest est excellent mais plus lourd. Mocha + Chai est modulaire et flexible. Pour les tests d'API avec Supertest, Mocha est plus adapté.

**"Comment tester du code asynchrone ?"**
```javascript
it('devrait résoudre une promesse', async () => {
  const result = await fetchData();
  expect(result).to.equal('data');
});
```

**"Et la couverture de code ?"**
> On peut ajouter c8 ou nyc pour mesurer la couverture. C'est une prochaine étape !

**"Différence entre .equal et .deep.equal ?"**
```javascript
expect({ a: 1 }).to.equal({ a: 1 });      // ❌ Références
expect({ a: 1 }).to.deep.equal({ a: 1 }); // ✅ Contenu
```

---

## 🎬 Script de Démonstration Live

### Étape par étape

1. **Montrer le terminal :**
   ```bash
   pnpm test
   ```
   → Tous les tests passent ✔

2. **Ouvrir `test/math.test.js` :**
   - Expliquer `describe()` et `it()`
   - Montrer un test simple

3. **Casser un test :**
   - Changer `to.equal(5)` en `to.equal(6)`
   - Sauvegarder
   - Relancer `pnpm test`
   - Montrer l'erreur ✖

4. **Corriger le test :**
   - Remettre `to.equal(5)`
   - Sauvegarder
   - Relancer → vert ✔

5. **Montrer d'autres exemples :**
   - Test avec `beforeEach` dans `test/user.test.js`
   - Test d'erreur avec `throw`
   - Assertions sur objets

---

## ⚡ Timing Précis

| Section | Durée | Contenu |
|---------|-------|---------|
| Intro | 0:00 - 2:00 | Définition, importance, pyramide |
| Unit vs Intégration | 2:00 - 3:00 | Tableau comparatif |
| Configuration | 3:00 - 5:00 | Installation, structure |
| Démo Live | 5:00 - 9:00 | Code, tests, erreurs |
| Bonnes pratiques | 9:00 - 9:30 | AAA, nommage |
| Conclusion | 9:30 - 10:00 | Récap, questions |

---

## 🎯 Points à Absolument Mentionner

1. ✅ Un test unitaire teste UNE fonction isolée
2. 🚀 Tests rapides (millisecondes)
3. 📝 Mocha structure, Chai vérifie
4. ✅ `expect().to.equal()` est très lisible
5. 🎯 Pattern AAA (Arrange, Act, Assert)
6. 🔄 `beforeEach()` pour éviter duplication
7. ❌ Tester les cas d'erreur avec `.throw()`

---

## 📦 Fichiers à Partager Après

- Tout le projet : `/home/dendo/dev/mocha-test`
- README.md (guide complet)
- CHEATSHEET.md (antisèche)
- Exemples de code commentés

**Commande pour partager :**
```bash
zip -r mocha-chai-demo.zip mocha-test/
```

---

Bonne chance pour votre veille ! 🚀
