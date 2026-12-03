import { expect } from 'chai'
import eq from '../src/eq.js'

describe('eqTests', () => {
    describe('with same types', () => {
        it('should return true for equal basic values', () => {
            expect(eq(5, 5)).to.be.true
            expect(eq('hello', 'hello')).to.be.true
            expect(eq(true, true)).to.be.true
        })

        it('should return true for the one object', () => {
            // Arrange
            const obj1 = { a: 1, b: 2 }

            // Act & Assert
            expect(eq(obj1, obj1)).to.be.true
        })

        it('should return false for different objects with same properties', () => {
            // Arrange
            const obj1 = { a: 1, b: 2 }
            const obj2 = { a: 1, b: 2 }
            
            // Act & Assert
            expect(eq(obj1, obj2)).to.be.false
        })

        it('should return false for unequal values', () => {
            expect(eq(5, 10)).to.be.false
            expect(eq('hello', 'world')).to.be.false
            expect(eq(true, false)).to.be.false
            expect(eq('string', 'gnirts')).to.be.false
        })
    })

    describe('with different types', () => {
        //TODO: Known defect, logged in issue #9.
        it.skip('should return false for different types', () => {
            expect(eq(5, '5')).to.be.false
            expect(eq(true, 1)).to.be.false
            expect(eq('true', true)).to.be.false
            expect(eq(Symbol(67), 67)).to.be.false
            expect(eq(undefined, 67)).to.be.false
            expect(eq(69, null)).to.be.false
        })
    })

    describe('with null and undefined', () => {
        it('should return true for both null', () => {
            expect(eq(null, null)).to.be.true
        })

        it('should return true for both undefined', () => {
            expect(eq(undefined, undefined)).to.be.true
        })

        //TODO: Known defect, logged in issue #10.
        it.skip('should return false for null and undefined', () => {
            expect(eq(null, undefined)).to.be.false
            expect(eq(undefined, null)).to.be.false
        })
    })

    describe('with numbers', () => {
        it('should return true for equal numbers', () => {
            expect(eq(42, 42)).to.be.true
        })

        it('should return false for unequal numbers', () => {
            expect(eq(42, 43)).to.be.false
        })

        it('should handle integers and floats', () => {
            expect(eq(42, 42.0)).to.be.true
            expect(eq(42, 42.1)).to.be.false
        })

        it('should handle zeros', () => {
            expect(eq(0, 0)).to.be.true
            expect(eq(-0, 0)).to.be.true
            expect(eq(+0, -0)).to.be.true
            expect(eq(-0, -0)).to.be.true
        })

        it('should handle NaN', () => {
            expect(eq(NaN, NaN)).to.be.true
            expect(eq(NaN, 5)).to.be.false
            expect(eq(NaN, 'NaN')).to.be.false
        })
    })

    describe('with Symbol values', () => {
        it('should return true when both arguments reference the exact same Symbol value', () => {
            // Arrange
            const sym = Symbol("unique")

            // Act & Assert
            expect(eq(sym, sym)).to.be.true
            expect(eq(Symbol.for("shared"), Symbol.for("shared"))).to.be.true
        })

        it('should return false for two distinct Symbol instances even with the same description', () => {
            expect(eq(Symbol("unique"), Symbol("unique"))).to.be.false
            expect(eq(Symbol(), Symbol())).to.be.false
        })

        //TODO: Known defect, logged in issue #11.
        it.skip('should return false when comparing a Symbol with a wrapped Symbol object or other types', () => {
            // Arrange
            const sym = Symbol("unique")

            // Act & Assert
            expect(eq(sym, Object(sym))).to.be.false
            expect(eq(sym, "Symbol(unique)")).to.be.false
            expect(eq(sym, null)).to.be.false
            expect(eq(sym, undefined)).to.be.false
        })
    })
})
