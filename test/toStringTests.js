import { expect } from "chai"
import * as td from "testdouble"
import toString from '../src/toString.js'

describe('toStringTests', () => {
    let isSymbolStub, SUT

    beforeEach(async function(){
        isSymbolStub = td.func()
        await td.replaceEsm('../src/isSymbol.js', null, isSymbolStub)
        SUT = await import('../src/toString.js')
    })

    afterEach(async function(){
        td.reset()
    })

    describe('with manually written tests', () => {
        describe('with strings', () => {
            it('should return the same string', () => {
                // Arrange
                const input = "Hello there!"

                // Act
                const result = SUT.default(input)

                // Assert
                expect(result).to.equal(input)
            })

            it('should return empty string when empty string', () => {
                // Arrange
                const input = ""

                // Act
                const result = SUT.default(input)

                // Assert
                expect(result).to.equal(input)
            })

            it('should keep the whitespaces in the strings', () => {
                // Arrange
                const input = "Hello\tthere\n!"

                // Act
                const result = SUT.default(input)

                // Assert
                expect(result).to.equal(input)
            })
        })

        describe('with arrays', () => {
            it('should return transformed string from the basic array', () => {
                // Arrange
                const input = [1, 2, 3]
                const expected = "1,2,3"

                // Act
                const result = SUT.default(input)

                // Assert
                expect(result).to.equal(expected)
            })

            it('should handle invalid elements in array', () => {
                // Arrange
                const input = [1, null, undefined, 69]
                const expected = "1,,,69"

                // Act
                const result = SUT.default(input)

                // Assert
                expect(result).to.equal(expected)
            })

            it('should handle strings in the array', () => {
                // Arrange
                const input = ["1", 2, "3", "null"]
                const expected = "1,2,3,null"

                // Act
                const result = SUT.default(input)

                // Assert
                expect(result).to.equal(expected)
            })
        })

        describe('with numbers', () => {
            it('should return number as a string', () => {
                // Arrange
                const input1 = 67.69
                const expected1 = '67.69'

                const input2 = -67.69
                const expected2 = '-67.69'

                // Act
                const result1 = SUT.default(input1)
                const result2 = SUT.default(input2)

                // Assert
                expect(result1).to.equal(expected1)
                expect(result2).to.equal(expected2)
            })

            it('should handle zeros as an input', () => {
                // Arrange
                const input1 = -0
                const expected1 = '-0'

                const input2 = 0
                const expected2 = '0'

                // Act
                const result1 = SUT.default(input1)
                const result2 = SUT.default(input2)

                // Assert
                expect(result1).to.equal(expected1)
                expect(result2).to.equal(expected2)
            })

            it('should handle NaN as in input', () => {
                // Arrange
                const input = NaN
                const expected = 'NaN'

                // Act
                const result = SUT.default(input)

                // Assert
                expect(result).to.equal(expected)
            })
        })

        describe('with undefined inputs', () => {
            //TODO: Known defect, logged in issue #18.
            it.skip('should return empty string when null', () => {
                // Arrange
                const input = null
                const expected = ""

                // Act
                const result = SUT.default(input)

                // Assert
                expect(result).to.equal(expected)
            })

            //TODO: Known defect, logged in issue #19.
            it.skip('should return empty string when undefined', () => {
                // Arrange
                const input = undefined
                const expected = ""

                // Act
                const result = SUT.default(input)

                // Assert
                expect(result).to.equal(expected)
            })
        })

        describe('with Symbol functions', () => {
            it('should handle basic Symbol as parameter', () => {
                // Arrange
                const input = Symbol('hello')
                const expected = 'Symbol(hello)'
                td.when(isSymbolStub(input)).thenReturn(true)

                // Act
                const result = SUT.default(input)

                // Assert
                expect(result).to.equal(expected)
            })

            it('should handle empty Symbol as parameter', () => {
                // Arrange
                const input = Symbol()
                const expected = 'Symbol()'
                td.when(isSymbolStub(input)).thenReturn(true)

                // Act
                const result = SUT.default(input)

                // Assert
                expect(result).to.equal(expected)
            })

            it('should handle Symbol with null as parameter', () => {
                // Arrange
                const input = Symbol(null)
                const expected = 'Symbol(null)'
                td.when(isSymbolStub(input)).thenReturn(true)

                // Act
                const result = SUT.default(input)

                // Assert
                expect(result).to.equal(expected)
            })
        })
    })

    describe('with AI generated tests', () => {
        describe('with null and undefined', () => {
            //TODO: Known defect, logged in issues #18 and #19.
            it.skip('should return an empty string for null and undefined', () => {
                expect(toString(null)).to.equal('')
                expect(toString(undefined)).to.equal('')
            })
        })

        describe('with strings', () => {
            it('should return the exact same string for valid strings', () => {
                expect(toString('Hello there!')).to.equal('Hello there!')
                expect(toString('')).to.equal('')
            })

            it('should preserve leading, trailing, and special whitespace characters', () => {
                expect(toString('  Hello\tthere!\n  ')).to.equal('  Hello\tthere!\n  ')
            })

            it('should convert String wrapper objects to primitive strings', () => {
                expect(toString(new String('wrapped'))).to.equal('wrapped')
            })
        })

        describe('with numbers and special numeric values', () => {
            it('should convert integers and floating-point numbers to strings', () => {
                expect(toString(0)).to.equal('0')
                expect(toString(42)).to.equal('42')
                expect(toString(-3.14)).to.equal('-3.14')
            })

            it('should preserve the sign of negative zero (-0)', () => {
                expect(toString(-0)).to.equal('-0')
            })

            it('should convert NaN, Infinity, and -Infinity to their string representations', () => {
                expect(toString(NaN)).to.equal('NaN')
                expect(toString(Infinity)).to.equal('Infinity')
                expect(toString(-Infinity)).to.equal('-Infinity')
            })

            it('should convert Number wrapper objects to strings', () => {
                expect(toString(new Number(123))).to.equal('123')
                expect(toString(new Number(-0))).to.equal('-0')
            })
        })

        describe('with booleans', () => {
            it('should convert boolean values to "true" and "false"', () => {
                expect(toString(true)).to.equal('true')
                expect(toString(false)).to.equal('false')
                expect(toString(new Boolean(true))).to.equal('true')
            })
        })

        describe('with arrays (including nested arrays and nullish elements)', () => {
            it('should convert an empty array to an empty string', () => {
                expect(toString([])).to.equal('')
            })

            it('should join array elements with commas', () => {
                expect(toString([1, 2, 3])).to.equal('1,2,3')
                expect(toString(['a', 'b', 'c'])).to.equal('a,b,c')
            })

            it('should convert null and undefined elements inside arrays to empty strings', () => {
                expect(toString([0, 1, null, 3])).to.equal('0,1,,3')
                expect(toString([1, undefined, 2])).to.equal('1,,2')
                expect(toString([null, undefined])).to.equal(',')
            })

            it('should recursively convert nested arrays and preserve -0 inside arrays', () => {
                expect(toString([1, [2, [3, null]]])).to.equal('1,2,3,')
                expect(toString([-0, [1, -0]])).to.equal('-0,1,-0')
            })
        })

        describe('with symbols', () => {
            it('should convert primitive and wrapped symbols without throwing a TypeError', () => {
                expect(toString(Symbol('abc'))).to.equal('Symbol(abc)')
                expect(toString(Symbol())).to.equal('Symbol()')
                expect(toString(Object(Symbol('wrapped')))).to.equal('Symbol(wrapped)')
            })
        })

        describe('with objects and functions', () => {
            it('should convert plain objects to "[object Object]"', () => {
                expect(toString({})).to.equal('[object Object]')
                expect(toString({ a: 1 })).to.equal('[object Object]')
            })

            it('should use custom toString method if defined on an object', () => {
                // Arrange & Act
                const customObj = {
                    toString() {
                        return 'custom representation'
                    }
                }

                // Assert
                expect(toString(customObj)).to.equal('custom representation')
            })

            it('should convert functions to their source string representation', () => {
                // Arrange
                const fn = function testFn() { return 1 }

                // Act & Assert
                expect(toString(fn)).to.equal(fn.toString())
            })
        })
    })
})
