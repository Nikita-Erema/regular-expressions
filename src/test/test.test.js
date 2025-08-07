import { Validator } from "../mainCode/script";
test('test validator', () => {
    const name = new Validator
    expect(name.validateUsername('random12_nam-e')).toBe(true)
})