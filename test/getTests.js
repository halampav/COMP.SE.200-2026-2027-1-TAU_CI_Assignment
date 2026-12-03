import { expect } from 'chai'
import get from '../src/get.js'

describe('getTests', () => {
    describe('with standard string and array paths', () => {
        it('should get a top-level property using string and array paths', () => {
            // Arrange
            const object = { a: 1, b: 2 }

            // Act & Assert
            expect(get(object, 'a')).to.equal(1)
            expect(get(object, ['b'])).to.equal(2)
        })

        it('should get deeply nested properties using dot notation', () => {
            // Arrange
            const object = { a: { b: { c: 3 } } }

            // Act & Assert
            expect(get(object, 'a.b.c')).to.equal(3)
            expect(get(object, 'a.b')).to.deep.equal({ c: 3 })
        })

        it('should get values from nested arrays using bracket and array paths', () => {
            // Arrange
            const object = { a: [{ b: { c: 3 } }] }

            // Act & Assert
            expect(get(object, 'a[0].b.c')).to.equal(3)
            expect(get(object, ['a', '0', 'b', 'c'])).to.equal(3)
            expect(get(object, ['a', 0, 'b', 'c'])).to.equal(3)
        })

        it('should handle multi-dimensional arrays', () => {
            // Arrange
            const object = { matrix: [[10, 20], [30, 40]] }

            // Act & Assert
            expect(get(object, 'matrix[1][0]')).to.equal(30)
            expect(get(object, ['matrix', 1, 1])).to.equal(40)
        })

        it('should work when the root input itself is an array', () => {
            // Arrange
            const array = [{ name: 'Alice' }, { name: 'Bob' }]

            // Act & Assert
            expect(get(array, '[1].name')).to.equal('Bob')
            expect(get(array, [0, 'name'])).to.equal('Alice')
        })
    })

    describe('with defaultValue and undefined results', () => {
        it('should return undefined when path is invalid and no defaultValue is provided', () => {
            // Arrange
            const object = { a: { b: 2 } }

            // Act & Assert
            expect(get(object, 'a.c')).to.be.undefined
            expect(get(object, 'x.y.z')).to.be.undefined
            expect(get(object, 'a[5]')).to.be.undefined
        })

        it('should return undefined when path does not exist and no defaultValue is provided', () => {
            // Arrange
            const object = { a: { b: 2 } }

            // Act & Assert
            expect(get(object, '')).to.be.undefined
            expect(get(object, [])).to.be.undefined
            expect(get(object, null)).to.be.undefined
            expect(get(object, undefined)).to.be.undefined
        })

        it('should return defaultValue when path does not exist', () => {
            // Arrange
            const object = { a: { b: 2 } }

            // Act & Assert
            expect(get(object, 'a.c', 'default')).to.equal('default')
            expect(get(object, '', 'default')).to.equal('default')
            expect(get(object, null, 'default')).to.equal('default')
            expect(get(object, undefined, 'default')).to.equal('default')
        })

        it('should return defaultValue when resolved value is undefined', () => {
            // Arrange
            const object = { a: { b: undefined } }

            // Act & Assert
            expect(get(object, 'a.b', 'default')).to.equal('default')
            expect(get(object, 'a.c', 'default')).to.equal('default')
            expect(get(object, ['a', 'c'], 67)).to.equal(67)
        })
    })

    describe('with null, undefined, and primitive targets or intermediates', () => {
        it('should return undefined (or defaultValue) when object is null or undefined', () => {
            expect(get(null, 'a.b')).to.be.undefined
            expect(get(undefined, 'a.b')).to.be.undefined
            expect(get(null, 'a.b', 'default')).to.equal('default')
            expect(get(undefined, ['a', 'b'], 'default')).to.equal('default')
        })

        it('should safely handle null or undefined encountered mid-path', () => {
            // Arrange
            const object = { a: null, b: undefined }

            // Act & Assert
            expect(get(object, 'a.b.c')).to.be.undefined
            expect(get(object, 'b.c.d', 'safe')).to.equal('safe')
        })
    })

    describe('with special property names, quotes, and escaping', () => {
        it('should prioritize direct key match if key contains dots', () => {
            // Arrange
            const object = { 'a.b': 1, a: { b: 2 } }

            // Act & Assert
            expect(get(object, 'a.b')).to.equal(1)
            expect(get(object, ['a.b'])).to.equal(1)
        })

        it('should handle bracket notation with single and double quotes', () => {
            // Arrange
            const object = { 'a.b': { 'c.d': 5 }, 'key with spaces': 'ok' }

            // Act & Assert
            expect(get(object, "['a.b']['c.d']")).to.equal(5)
            expect(get(object, '["a.b"]["c.d"]')).to.equal(5)
            expect(get(object, "['key with spaces']")).to.equal('ok')
        })

        it('should handle escaped characters inside bracket notation', () => {
            // Arrange
            const object = { 'a"b': { "c'd": 10 } }

            // Act & Assert
            expect(get(object, '["a\\"b"][\'c\\\'d\']')).to.equal(10)
        })

        //TODO: Known defect, logged in issue #12.
        it.skip('should handle empty string keys and empty paths', () => {
            // Arrange
            const object = { '' : { '': 'emptyKeyVal' }, a: 1 }

            // Act & Assert
            expect(get(object, '')).to.be.undefined
            expect(get(object, '', 'default')).to.equal('default')
            expect(get(object, [''])).to.deep.equal({ '': 'emptyKeyVal' })
            expect(get(object, ['', ''])).to.equal('emptyKeyVal')
        })

        it('should handle negative array indices as object keys', () => {
            // Arrange
            const object = { a: { '-1': 'neg' } }

            // Act & Assert
            expect(get(object, 'a[-1]')).to.equal('neg')
            expect(get(object, ['a', -1])).to.equal('neg')
        })

        it('should handle Symbol keys when passed in an array path', () => {
            // Arrange
            const sym = Symbol('secret')
            const object = { [sym]: 'hiddenValue' }

            // Act & Assert
            expect(get(object, [sym])).to.equal('hiddenValue')
        })
    })
})
