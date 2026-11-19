import { expect } from 'chai'
import isObject from '../src/isObject.js'

describe('isObjectTests', () => {
    describe('with valid objects', () => {
        it('should return true for plain objects', () => {
            expect(isObject({})).to.equal(true)
            expect(isObject([])).to.equal(true)
        })

        it('should return true for objects', () => {
            expect(isObject({ key: 'value' })).to.equal(true)
        })

        it('should return true for arrays', () => {
            expect(isObject([])).to.equal(true)
            expect(isObject([1, 2, 3])).to.equal(true)
        })

        it('should return true for functions', () => {
            expect(isObject(function() {})).to.equal(true)
            expect(isObject(() => {})).to.equal(true)
        })

        it('should return true for regex', () => {
            expect(isObject(/re.*gex/)).to.equal(true)
        })

        it('should return true for Number objects', () => {
            expect(isObject(new Number(42))).to.equal(true)
        })

        it('should return true for String objects', () => {
            expect(isObject(new String('Hello'))).to.equal(true)
        })

        it('should return true for Boolean objects', () => {
            expect(isObject(new Boolean(true))).to.equal(true)
            expect(isObject(new Boolean(false))).to.equal(true)
        })

        it('should return true for Buffer objects', () => {
            expect(isObject(Buffer.from('Hello'))).to.equal(true)
        })

        it('should return true for symbol constructors', () => {
            expect(isObject(Symbol)).to.equal(true)
        })
    })

    describe('with invalid objects', () => {
        it('should return false for null', () => {
            expect(isObject(null)).to.equal(false)
        })

        it('should return false for undefined', () => {
            expect(isObject(undefined)).to.equal(false)
        })

        it('should return false for numbers', () => {
            expect(isObject(42)).to.equal(false)
            expect(isObject(67.69)).to.equal(false)
            expect(isObject(NaN)).to.equal(false)
        })

        it('should return false for strings', () => {
            expect(isObject('This is a string')).to.equal(false)
        })

        it('should return false for booleans', () => {
            expect(isObject(true)).to.equal(false)
            expect(isObject(false)).to.equal(false)
        })

        it('should return false for symbols', () => {
            expect(isObject(Symbol('sym'))).to.equal(false)
        })
    })

})
