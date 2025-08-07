export class Validator {
    validateUsername(name) {
        return /^[^0-9_-](?=.*[\w-])(?!.*\d{3}).*[^0-9_-]$/.test(name)
    }
}
const name = new Validator
console.log(name.validateUsername('random12_nam-e'))
