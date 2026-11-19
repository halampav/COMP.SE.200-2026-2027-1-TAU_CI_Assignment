import { expect } from 'chai'
import * as td from 'testdouble'
import map from '../src/map.js'

describe('mapTests', () => {
    afterEach(() => {
        td.reset()
    })

    describe('with manually written tests', () => {
        it('should return mapped array for a basic transformation', () => {
            // Arrange
            const input = [1, 2, 3]
            const expected = [2, 4, 6]
            const expectedCallCount = 3
            const mockIteratee = td.func()
            td.when(
                mockIteratee(td.matchers.isA(Number)),
                { ignoreExtraArgs: true }
            ).thenDo((n) => n * 2)

            // Act
            const result = map(input, mockIteratee)

            // Assert
            expect(result).to.deep.equal(expected)
            expect(td.explain(mockIteratee).callCount).to.equal(expectedCallCount)
        })

        it('should return an empty array for an empty input array', () => {
            // Arrange
            const input = []
            const expected = []
            const mockIteratee = td.func()

            // Act
            const result = map(input, mockIteratee)

            // Assert
            expect(result).to.deep.equal(expected)
            expect(td.explain(mockIteratee).callCount).to.equal(0)
        })

        it('should return an empty array for a null input', () => {
            // Arrange
            const input = null
            const expected = []
            const mockIteratee = td.func()

            // Act
            const result = map(input, mockIteratee)

            // Assert
            expect(result).to.deep.equal(expected)
            expect(td.explain(mockIteratee).callCount).to.equal(0)
        })

        it('should transform array of one element - 0', () => {
            // Arrange
            const input = [0]
            const expected = [1]
            const mockIteratee = td.func()
            td.when(
                mockIteratee(td.matchers.isA(Number)),
                { ignoreExtraArgs: true }
            ).thenDo((n) => n + 1)

            // Act
            const result = map(input, mockIteratee)

            // Assert
            expect(result).to.deep.equal(expected)
            expect(td.explain(mockIteratee).callCount).to.equal(1)
        })
    })

    describe('with AI generated tests', () => {
        describe('with valid arrays and iteratee functions', () => {
            it('should transform each number in an array', () => {
                // Arrange
                const square = (n) => n * n

                // Act & Assert
                expect(map([4, 8], square)).to.deep.equal([16, 64])
            })

            it('should transform strings in an array', () => {
                // Arrange
                const input = ['apple', 'banana', 'cherry']

                // Act
                const output = map(input, (str) => str.toUpperCase())

                // Assert
                expect(output).to.deep.equal(['APPLE', 'BANANA', 'CHERRY'])
            })

            it('should extract properties from an array of objects', () => {
                // Arrange
                const users = [
                    { user: 'barney', age: 36 },
                    { user: 'fred', age: 40 }
                ]

                // Act
                const output = map(users, (u) => u.user)

                // Assert
                expect(output).to.deep.equal(['barney', 'fred'])
            })

            it('should preserve array length even when iteratee returns undefined or null', () => {
                // Arrange
                const input = [1, 2, 3]

                // Act
                const output = map(input, () => undefined)

                // Assert
                expect(output).to.have.lengthOf(3)
                expect(output).to.deep.equal([undefined, undefined, undefined])
            })
        })

        describe('iteratee arguments and immutability', () => {
            it('should pass value, index, and array to the iteratee function', () => {
                // Arrange
                const input = ['a', 'b', 'c']
                const receivedArgs = []

                // Act
                map(input, (value, index, array) => {
                    receivedArgs.push({ value, index, array })
                    return value
                })

                // Assert
                expect(receivedArgs).to.deep.equal([
                    { value: 'a', index: 0, array: input },
                    { value: 'b', index: 1, array: input },
                    { value: 'c', index: 2, array: input }
                ])
            })

            it('should allow mapping based on element index', () => {
                // Arrange
                const input = ['x', 'y', 'z']

                // Act
                const output = map(input, (val, index) => `${index}:${val}`)

                // Assert
                expect(output).to.deep.equal(['0:x', '1:y', '2:z'])
            })

            it('should not mutate the original array and should return a new array reference', () => {
                // Arrange
                const input = [1, 2, 3]

                // Act
                const output = map(input, (n) => n + 1)

                // Assert
                expect(output).to.deep.equal([2, 3, 4])
                expect(output).to.not.equal(input)
                expect(input).to.deep.equal([1, 2, 3])
            })
        })

        describe('with edge cases and empty or nullish inputs', () => {
            it('should return an empty array when given an empty array', () => {
                // Arrange & Act
                const output = map([], (n) => n * 2)

                // Assert
                expect(output).to.deep.equal([])
            })

            it('should return an empty array when input is null or undefined', () => {
                expect(map(null, (n) => n)).to.deep.equal([])
                expect(map(undefined, (n) => n)).to.deep.equal([])
            })

            it('should handle sparse arrays (arrays with empty slots)', () => {
                // Arrange
                // eslint-disable-next-line no-sparse-arrays
                const sparse = [1, , 3]

                // Act
                const output = map(sparse, (val) => (val === undefined ? 'empty' : val * 2))

                // Assert
                expect(output).to.have.lengthOf(3)
                expect(output).to.deep.equal([2, 'empty', 6])
            })

            it('should handle single-element arrays', () => {
                expect(map([42], (n) => n - 2)).to.deep.equal([40])
            })

            it('should handle array-like objects (e.g., strings)', () => {
                // Arrange & Act
                const output = map('abc', (char) => char.toUpperCase())

                // Assert
                expect(output).to.deep.equal(['A', 'B', 'C'])
            })
        })
    })

})
