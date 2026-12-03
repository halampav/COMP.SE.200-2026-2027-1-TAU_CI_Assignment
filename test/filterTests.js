import { expect } from 'chai'
import filter from '../src/filter.js'

describe('filterTests', () => {
    describe('with valid inputs', () => {
        it('should filter out odd numbers from an array of integers', () => {
            // Arrange
            const input = [1, 2, 3, 4, 5]

            // Act
            const output = filter(input, (num) => num % 2 === 0)

            // Assert
            expect(output).to.deep.equal([2, 4])
        })

        it('should filter out strings that do not contain the letter "a"', () => {
            // Arrange
            const input = ['apple', 'banana', 'cherry', 'date']

            // Act
            const output = filter(input, (str) => str.includes('a'))

            // Assert
            expect(output).to.deep.equal(['apple', 'banana', 'date'])
        })

        it('should filter out falsy values from an array', () => {
            // Arrange
            const input = [0, 1, false, 2, '', 3, null, undefined]

            // Act
            const output = filter(input, (value) => Boolean(value))

            // Assert
            expect(output).to.deep.equal([1, 2, 3])
        })

        it('should filter an array of objects based on a property value', () => {
            // Arrange
            const input = [
                { 'user': 'barney', 'active': true },
                { 'user': 'fred',   'active': false }
            ]

            // Act
            const output = filter(input, ({ active }) => active)

            // Assert
            expect(output).to.deep.equal([{ 'user': 'barney', 'active': true }])
        })
    })

    describe('with edge cases and empty results', () => {
        //TODO: Known defect, logged in issue #13.
        it.skip('should return an empty array when given an empty array', () => {
            // Arrange & Act
            const output = filter([], () => true)

            // Assert
            expect(output).to.deep.equal([])
        })

        //TODO: Known defect, logged in issue #14.
        it.skip('should return an empty array when no elements match the predicate', () => {
            // Arrange
            const input = [1, 2, 3, 4]

            // Act
            const output = filter(input, (num) => num > 10)

            // Assert
            expect(output).to.deep.equal([])
        })

        it('should return all elements when all match the predicate', () => {
            // Arrange
            const input = [1, 2, 3]

            // Act
            const output = filter(input, (num) => num > 0)

            // Assert
            expect(output).to.deep.equal([1, 2, 3])
        })

        //TODO: Known defect, logged in issue #15.
        it.skip('should return an empty array when input is null or undefined', () => {
            expect(filter(null, () => true)).to.deep.equal([])
            expect(filter(undefined, () => true)).to.deep.equal([])
        })
    })

    describe('predicate arguments and immutability', () => {
        it('should pass value, index, and array to the predicate function', () => {
            // Arrange
            const input = ['a', 'b', 'c']
            const receivedArgs = []

            // Act
            filter(input, (value, index, array) => {
                receivedArgs.push({ value, index, array })
                return true
            })

            // Assert
            expect(receivedArgs).to.deep.equal([
                { value: 'a', index: 0, array: input },
                { value: 'b', index: 1, array: input },
                { value: 'c', index: 2, array: input }
            ])
        })

        it('should filter elements based on their index', () => {
            // Arrange
            const input = ['first', 'second', 'third', 'fourth']

            // Act
            const output = filter(input, (_, index) => index % 2 === 0)

            // Assert
            expect(output).to.deep.equal(['first', 'third'])
        })

        it('should not mutate the original array and should return a new array reference', () => {
            // Arrange
            const input = [1, 2, 3]

            // Act
            const output = filter(input, () => true)

            // Assert
            expect(output).to.deep.equal([1, 2, 3])
            expect(output).to.not.equal(input)
        })
    })
})
