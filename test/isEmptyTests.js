import { expect } from 'chai'
import isEmpty from '../src/isEmpty.js'

describe('isEmptyTests', () => {
    describe('with valid inputs', () => {
        it('should return true for an empty array', () => {
            expect(isEmpty([])).to.be.true
        })

        it('should return true for an empty object', () => {
            expect(isEmpty({})).to.be.true
        })

        it('should return true for an empty string', () => {
            expect(isEmpty('')).to.be.true
        })

        it('should return true for null', () => {
            expect(isEmpty(null)).to.be.true
        })
        
        it('should return true for undefined', () => {
            expect(isEmpty(undefined)).to.be.true
        })
    })

    describe('with single language types', () => {
        it('should return true for boolean values', () => {
            expect(isEmpty(true)).to.be.true
            expect(isEmpty(false)).to.be.true
        })

        it('should return true for numbers', () => {
            expect(isEmpty(0)).to.be.true
            expect(isEmpty(69)).to.be.true
        })

        it('should return true for symbols', () => {
            expect(isEmpty(Symbol('test'))).to.be.true
        })

        it('should return true for functions', () => {
            expect(isEmpty(function() {})).to.be.true
            expect(isEmpty(() => {})).to.be.true
        })

        it('should return true for objects with no own enumerable string key properties', () => {
            // Arrange
            const obj = Object.create({ a: 1 })

            // Act & Assert
            expect(isEmpty(obj)).to.be.true
        })
    })

    describe('with non-empty inputs', () => {
        it('should return false for a non-empty array', () => {
            expect(isEmpty([1, 2, 3])).to.be.false
        })

        it('should return false for a non-empty object', () => {
            expect(isEmpty({ a: 1 })).to.be.false
        })

        it('should return false for a non-empty string', () => {
            expect(isEmpty('abc')).to.be.false
        })
    })

    describe('with Maps and Sets', () => {
        it('should return true for an empty Map and Set', () => {
            expect(isEmpty(new Map())).to.be.true
            expect(isEmpty(new Set())).to.be.true
        })

        it('should return false for a non-empty Map and Set', () => {
            // Arrange
            const map = new Map([['key', 'value']])
            const set = new Set([1, 2])

            // Act & Assert
            expect(isEmpty(map)).to.be.false
            expect(isEmpty(set)).to.be.false
        })
    })

    describe('with array-like objects, Buffers, and TypedArrays', () => {
        it('should handle empty and non-empty Buffers', () => {
            expect(isEmpty(Buffer.alloc(0))).to.be.true
            expect(isEmpty(Buffer.from('abc'))).to.be.false
        })

        it('should handle empty and non-empty TypedArrays', () => {
            expect(isEmpty(new Uint8Array(0))).to.be.true
            expect(isEmpty(new Uint8Array([1, 2]))).to.be.false
        })

        it('should handle the arguments object', () => {
            // Arrange
            function checkArgs() {
                return isEmpty(arguments)
            }

            // Act & Assert
            expect(checkArgs()).to.be.true
            expect(checkArgs(1, 2)).to.be.false
        })

        it('should treat custom objects with a length property as non-empty', () => {
            expect(isEmpty({ length: 0 })).to.be.false
            expect(isEmpty({ length: 1 })).to.be.false
        })
    })

    describe('with prototypes and non-enumerable or Symbol keys', () => {
        it('should return true for an empty function prototype object', () => {
            // Arrange
            function myConstructor() {}
            
            // Act & Assert
            expect(isEmpty(myConstructor.prototype)).to.be.true
        })

        it('should return false when a function prototype has own properties', () => {
            // Arrange
            function myConstructor() {}
            myConstructor.prototype.method = function() {}

            // Act & Assert
            expect(isEmpty(myConstructor.prototype)).to.be.false
        })

        it('should return true for objects with only non-enumerable or Symbol properties', () => {
            // Arrange
            const objWithNonEnum = {}
            Object.defineProperty(objWithNonEnum, 'hidden', {
                value: 123,
                enumerable: false
            })
            const objWithSymbol = { [Symbol('id')]: 123 }

            // Act & Assert
            expect(isEmpty(objWithNonEnum)).to.be.true
            expect(isEmpty(objWithSymbol)).to.be.true
        })

        it('should return false for strings containing only whitespace', () => {
            expect(isEmpty(' ')).to.be.false
            expect(isEmpty('\n')).to.be.false
        })
    })

})
