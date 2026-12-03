import { expect } from 'chai'
import toNumber from '../src/toNumber.js'

describe('toNumberTests', () => {
    describe('with valid numbers', () => {
        it('should return the same number for valid numbers', () => {
            expect(toNumber(3.2)).to.equal(3.2)
            expect(toNumber(-3.2)).to.equal(-3.2)
        })

        it('should return the actual number for MIN and MAX constants', () => {
            expect(toNumber(Number.MIN_VALUE)).to.equal(5e-324)
            expect(toNumber(Number.MAX_VALUE)).to.equal(1.7976931348623157e308)
        })
    })

    describe('with convertible values', () => {
        it('should convert boolean values to numbers', () => {
            expect(toNumber(true)).to.equal(1)
            expect(toNumber(false)).to.equal(0)
        })

        it('should convert numeric strings to numbers', () => {
            expect(toNumber('3.2')).to.equal(3.2)
            expect(toNumber('-3.2')).to.equal(-3.2)
            expect(toNumber('0')).to.equal(0)
            expect(toNumber('-0')).to.equal(0)
        })

        it('should return infinity for strings representing infinity', () => {
            expect(toNumber(Infinity)).to.equal(Infinity)
            expect(toNumber('-Infinity')).to.equal(-Infinity)
        })
    })

    describe('with special string formats', () => {
        it('should trim leading and trailing whitespace', () => {
            expect(toNumber('   3.2   ')).to.equal(3.2)
            expect(toNumber('\n\t-3.2\t')).to.equal(-3.2)
        })

        it('should convert empty or whitespace-only strings to 0', () => {
            expect(toNumber('')).to.equal(0)
            expect(toNumber('   ')).to.equal(0)
        })

        it('should parse binary, octal, and hexadecimal strings', () => {
            expect(toNumber('0b101')).to.equal(5)
            expect(toNumber('0o10')).to.equal(8)
            expect(toNumber('0x1a')).to.equal(26)
        })

        it('should return NaN for invalid binary, octal, and hexadecimal strings', () => {
            expect(toNumber('-0b101')).to.be.NaN
            expect(toNumber('-0o107')).to.be.NaN
            expect(toNumber('+0x1a')).to.be.NaN
            expect(toNumber('0x1gh')).to.be.NaN
        })
    })

    describe('with objects and special primitives', () => {
        it('should handle zero and negative zero', () => {
            expect(toNumber(0)).to.equal(0)
            expect(Object.is(toNumber(-0), -0)).to.be.true
        })

        //TODO: Known defect, logged in issue #16.
        it.skip('should convert null and undefined values to NaN', () => {
            expect(toNumber(null)).to.be.NaN
            expect(toNumber(undefined)).to.be.NaN
        })

        it('should extract primitive values from objects via valueOf', () => {
            // Arrange
            const objWithValueOf = { valueOf: () => 69 }
            const objWithStringValueOf = { valueOf: () => '3.2' }

            // Act & Assert
            expect(toNumber(objWithValueOf)).to.equal(69)
            expect(toNumber(objWithStringValueOf)).to.equal(3.2)
        })

        it('should return 0 when object valueOf returns numeric zero', () => {
            // Arrange
            const objWithZeroValueOf = { valueOf: () => 0 }
            const objWithNegZeroValueOf = { valueOf: () => -0 }

            // Act & Assert
            expect(toNumber(objWithZeroValueOf)).to.equal(0)
            expect(Object.is(toNumber(objWithNegZeroValueOf), -0)).to.be.true
        })

        it('should handle objects where valueOf is not a function', () => {
            // Arrange
            const objWithNonFunctionValueOf = { valueOf: 42 }

            // Act & Assert
            expect(toNumber(objWithNonFunctionValueOf)).to.be.NaN
        })

        it('should convert single-element numeric arrays arrays', () => {
            expect(toNumber([3.2])).to.equal(3.2)
        })
    })

    describe('with unconvertible values (NaN cases)', () => {
        it('should return NaN for non-numeric strings', () => {
            expect(toNumber('abc')).to.be.NaN
            expect(toNumber('3.2abc')).to.be.NaN
        })

        it('should return NaN for Symbols', () => {
            expect(toNumber(Symbol('symbol'))).to.be.NaN
            expect(toNumber(Symbol)).to.be.NaN
            expect(toNumber(Object(Symbol('symbol')))).to.be.NaN
            expect(toNumber(Symbol(42))).to.be.NaN
        })

        it('should return NaN for plain objects', () => {
            expect(toNumber({})).to.be.NaN
        })

        it('should return NaN for plain functions', () => {
            expect(toNumber(() => 1)).to.be.NaN
        })

        //TODO: Known defect, logged in issue #17.
        it.skip('should return NaN for plain and multi-element arrays', () => {
            expect(toNumber([])).to.be.NaN
            expect(toNumber([1, 2])).to.be.NaN
        })

        it('should return NaN for NaN', () => {
            expect(toNumber(NaN)).to.be.NaN
        })
    })
})
