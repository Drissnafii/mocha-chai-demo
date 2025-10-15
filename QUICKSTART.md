# 🚀 Quick Start - Préparation Veille

## ⚡ 5 Minutes Avant la Présentation

### 1. Vérifier que tout fonctionne
```bash
cd /home/dendo/dev/mocha-test
pnpm test
```
**Résultat attendu :** `43 passing (15ms)` ✅

---

### 2. Ouvrir dans VS Code
```bash
code /home/dendo/dev/mocha-test
```

---

### 3. Ouvrir ces fichiers dans VS Code
- ✅ `PRESENTATION.md` (votre guide)
- ✅ `test/math.test.js` (pour la démo)
- ✅ `src/math.js` (pour montrer le code source)
- ✅ `CHEATSHEET.md` (référence rapide)

---

### 4. Préparer le terminal
- Terminal ouvert dans `/home/dendo/dev/mocha-test`
- Commande prête : `pnpm test`

---

## 🎯 Plan des 10 Minutes

| Temps | Quoi faire | Fichier |
|-------|-----------|---------|
| 0-2 min | Intro, définitions, pyramide | README.md (pyramide) |
| 2-3 min | Unit vs Intégration | README.md (tableau) |
| 3-5 min | Config : montrer package.json, .mocharc.json | package.json |
| 5-9 min | **DÉMO LIVE** : ouvrir test/math.test.js, expliquer, lancer tests, casser un test, corriger | test/math.test.js |
| 9-10 min | Bonnes pratiques, conclusion | CHEATSHEET.md |

---

## 💻 Démo Live (La Partie Importante !)

### Étape 1 : Montrer un test qui passe
```bash
pnpm test
```
→ Tout est vert ✅

### Étape 2 : Expliquer le code
Ouvrir `test/math.test.js` :
```javascript
describe('add()', () => {
  it('devrait additionner deux nombres positifs', () => {
    expect(add(2, 3)).to.equal(5);  ← Expliquer cette ligne
  });
});
```

### Étape 3 : Casser le test
Changer `to.equal(5)` en `to.equal(6)`

```bash
pnpm test
```
→ Montrer l'erreur rouge ✖

### Étape 4 : Corriger
Remettre `to.equal(5)`

```bash
pnpm test
```
→ C'est vert ✅

---

## 📝 Phrases Clés à Dire

1. **"Un test unitaire teste UNE fonction isolée"**
2. **"Mocha organise, Chai vérifie"**
3. **"expect().to.equal() est très lisible, presque comme de l'anglais"**
4. **"Les tests sont rapides : 43 tests en 15 millisecondes"**
5. **"beforeEach() évite la duplication de code"**

---

## ✅ Checklist Finale

Avant de commencer :
- [ ] Tests passent : `pnpm test` → 43 passing ✅
- [ ] VS Code ouvert avec les bons fichiers
- [ ] Terminal prêt dans le bon dossier
- [ ] PRESENTATION.md ouvert comme guide
- [ ] Vous avez lu PRESENTATION.md au moins une fois

---

## 🆘 En Cas de Problème

**Tests ne passent pas ?**
```bash
pnpm install
pnpm test
```

**Erreur "module not found" ?**
→ Vérifier que `"type": "module"` est dans package.json

**VS Code ne trouve pas les fichiers ?**
```bash
cd /home/dendo/dev/mocha-test
code .
```

---

## 🎓 Après la Présentation

Partagez avec vos collègues :
- Le dossier complet `/home/dendo/dev/mocha-test`
- Ils peuvent suivre le **README.md** pour tout comprendre
- Le **CHEATSHEET.md** comme antisèche

---

## 🎯 L'Essentiel à Retenir

### Pour Vous
1. Suivre PRESENTATION.md minute par minute
2. Faire la démo live (casser/corriger un test)
3. Rester sur les exemples simples (math.test.js)

### Pour Vos Collègues
1. Test unitaire = une fonction isolée
2. Mocha structure, Chai vérifie
3. `describe()` groupe, `it()` teste, `expect()` vérifie
4. C'est rapide, lisible, et ça évite les bugs

---

## 🚀 C'est Parti !

Vous êtes prêt ! Tout est configuré, testé, et documenté.

**Commande finale pour vérifier :**
```bash
cd /home/dendo/dev/mocha-test && pnpm test
```

**Résultat attendu :**
```
43 passing (15ms) ✅
```

**Bonne veille ! 🎉**
