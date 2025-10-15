/**
 * Classe User pour démontrer les tests sur les objets
 */

export class User {
  constructor(name, age, email) {
    this.name = name;
    this.age = age;
    this.email = email;
    this.active = true;
  }

  isAdult() {
    return this.age >= 18;
  }

  deactivate() {
    this.active = false;
  }

  updateEmail(newEmail) {
    if (!newEmail.includes('@')) {
      throw new Error('Email invalide');
    }
    this.email = newEmail;
  }

  getInfo() {
    return {
      name: this.name,
      age: this.age,
      email: this.email,
      status: this.active ? 'actif' : 'inactif'
    };
  }
}
