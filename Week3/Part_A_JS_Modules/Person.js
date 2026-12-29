// Local module with a class (Exercise 3).
// When a module exports just one thing, module.exports is more common.
class Person {
    constructor(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }

    getPersonInfo() {
        return {
            Name: this.name,
            Age: this.age,
            Email: this.email
        };
    }
}

module.exports = Person;
