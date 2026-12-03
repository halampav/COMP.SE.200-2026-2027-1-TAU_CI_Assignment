import { expect } from 'chai'
import ceil from '../src/ceil.js'

describe('ceilTests', () => {
    describe('with valid inputs without precision', () => {
        it('should return the equal value to an integer', () => {
            expect(ceil(5)).to.equal(5)
            expect(ceil(0)).to.equal(0)
            expect(ceil(-3)).to.equal(-3)
        })

        it('should return the next integer for a float', () => {
            expect(ceil(3.2)).to.equal(4)
            expect(ceil(-2.7)).to.equal(-2)
            expect(ceil(0.0)).to.equal(0)
        })
    })

    describe('with invalid or non-numeric inputs without precision', () => {
        it('should return NaN for non-numeric values', () => {
            expect(ceil('abc')).to.be.NaN
            expect(ceil(undefined)).to.be.NaN
            expect(ceil({})).to.be.NaN
            expect(ceil(NaN)).to.be.NaN
        })

        it('should coerce numeric strings, null, and booleans before rounding', () => {
            expect(ceil('4.006')).to.equal(5)
            expect(ceil(null)).to.equal(0)
            expect(ceil(true)).to.equal(1)
        })
    })

    describe('with valid inputs with precision', () => {
        it('should return the equal value to an integer when precision is 0', () => {
            expect(ceil(5, 0)).to.equal(5)
            expect(ceil(0, 0)).to.equal(0)
            expect(ceil(-3, 0)).to.equal(-3)
        })

        it('should return the next integer for a float when precision is 0', () => {
            expect(ceil(3.2, 0)).to.equal(4)
            expect(ceil(-2.7, 0)).to.equal(-2)
            expect(ceil(0.0, 0)).to.equal(0)
        })

        it('should round to the specified positive precision', () => {
            expect(ceil(3.0003, 3)).to.equal(3.001)
            expect(ceil(-2.1234, 2)).to.equal(-2.12)
            expect(ceil(0.0001, 4)).to.equal(0.0001)
        })

        it('should round to the specified negative precision', () => {
            expect(ceil(1234.5678, -2)).to.equal(1300)
            expect(ceil(-9876.5432, -3)).to.equal(-9000)
            expect(ceil(0.0001, -1)).to.equal(10)
        })
    })

    describe('with inputs with unusual precision', () => {
        it('should default precision to 0 when precision is null, undefined, or non-numeric', () => {
            expect(ceil(4.006, undefined)).to.equal(5)
            expect(ceil(42, null)).to.equal(42)
            expect(ceil(4.006, 'abc')).to.equal(5)
        })

        it('should handle special cases of numerical precision', () => {
            expect(ceil(3.14, NaN)).to.equal(4)
            expect(ceil(4e-293, 500)).to.equal(1e-292)
            expect(ceil(4e292, -Infinity)).to.equal(4e292)
        })

        it('should coerce true to 1 when used as precision', () => {
            expect(ceil(4.006, true)).to.equal(4.1)
        })

        it('should coerce false to 0 when used as precision', () => {
            expect(ceil(67.69, false)).to.equal(68)
        })
    })  
})
