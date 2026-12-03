import { expect } from 'chai'
import add from '../src/add.js'

describe('addTests', () => {
  describe('with 2 valid numbers', () => {
    it('should add two positive numbers', () => {
      expect(add(6, 4)).to.equal(10)
      expect(add(13, 21)).to.equal(34)
    })

    it('should add negative numbers', () => {
      expect(add(-6, -4)).to.equal(-10)
      expect(add(-6, 4)).to.equal(-2)
    })

    it('should handle zero correctly', () => {
      expect(add(0, 0)).to.equal(0)
      expect(add(5, 0)).to.equal(5)
      expect(add(0, 5)).to.equal(5)
    })

    it('should add floating-point numbers accurately', () => {
      expect(add(0.1, 0.2)).to.be.closeTo(0.3, 1e-10)
      expect(add(-0.65, 0.65)).to.equal(0)
      expect(add(17.87234, 0.00001)).to.be.closeTo(17.87235, 1e-10)
    })
  })

  describe('with 2 invalid parameters', () => {
    // TODO: Known defect, logged in issue #2.
    it.skip('should return NaN when both parameters are strings', () => {
      expect(add("hello", "world")).to.be.NaN
      expect(add("6", "7")).to.be.NaN
    })

    // TODO: Known defect, logged in issue #3.
    it.skip('should return NaN when both parameters are undefined or null', () => {
      expect(add(undefined, undefined)).to.be.NaN
      expect(add(null, null)).to.be.NaN
      expect(add(null, undefined)).to.be.NaN
    })

    it('should return NaN when both parameters are NaN', () => {
      expect(add(NaN, NaN)).to.be.NaN
    })

    // TODO: Known defect, logged in issue #4.
    it.skip('should return NaN when one parameter is a string and the other is NaN', () => {
      expect(add('6', NaN)).to.be.NaN
    })

    it('should return NaN when one parameter is a Symbol and the other a NaN', () => {
      expect(add(Symbol(6), NaN)).to.be.NaN
    })
  })

  describe('with 1 invalid parameter', () => {
    // TODO: Known defect, logged in issue #5.
    it.skip('should return NaN when one parameter is a string', () => {
      expect(add(6, "7")).to.be.NaN
      expect(add("7", 6)).to.be.NaN
    })

    // TODO: Known defect, logged in issue #6.
    it.skip('should return NaN when one input is null', () => {
      expect(add(6, null)).to.be.NaN
    })

    // TODO: Known defect, logged in issue #6.
    it.skip('should return NaN when one input is undefined', () => {
      expect(add(6, undefined)).to.be.NaN
    })

    it('should return NaN when one parameter is a plain object', () => {
      expect(add(6, {a: {b: 3}})).to.be.NaN
    })

    it('should return NaN when one parameter is a Symbol', () => {
        expect(add(6, Symbol(7))).to.be.NaN
    })

    // TODO: Known defect, logged in issue #6.
    it.skip('should return NaN when one parameter is an array', () => {
      expect(add([10], 6)).to.be.NaN
    })

    it('should return NaN when one parameter is NaN', () => {
      expect(add(NaN, 6)).to.be.NaN
    })
  })
})
