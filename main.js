

//====================== Who is going to pay for the wall? =======================

// Don Drumphet lives in a nice neighborhood, but one of his neighbors has started to let his house go. Don Drumphet wants to build a wall between his house and his neighbor’s, and is trying to get the neighborhood association to pay for it. He begins to solicit his neighbors to petition to get the association to build the wall. Unfortunately for Don Drumphet, he cannot read very well, has a very limited attention span, and can only remember two letters from each of his neighbors’ names. As he collects signatures, he insists that his neighbors keep truncating their names until two letters remain, and he can finally read them.
// Your code will show Full name of the neighbor and the truncated version of the name as an array. If the number of the characters in name is less than or equal to two, it will return an array containing only the name as is.

const whoIsPaying = (name) => {
    if (name.length <= 2) {
        return [name]
    } else {
        const newName = name.slice(0,2)
        return [name, newName]
    }
};

//Test:
const { assert } = require('chai');

describe("Example tests", () => {
  it("Basic tests", () => {
    assert.deepEqual(whoIsPaying("Mexico"), ["Mexico", "Me"]);
    assert.deepEqual(whoIsPaying("Melania"), ["Melania", "Me"]);
    assert.deepEqual(whoIsPaying("Melissa"), ["Melissa", "Me"]);
    assert.deepEqual(whoIsPaying("Me"), ["Me"]);
    assert.deepEqual(whoIsPaying(""), [""]);
    assert.deepEqual(whoIsPaying("I"), ["I"]);
  });
});



//====================== Create Phone Number =====================
// Write a function that accepts an array of 10 integers (between 0 and 9), that returns a string of those numbers in the form of a phone number.
// The returned format must be correct in order to complete this challenge.
// Don't forget the space after the closing parentheses!


function createPhoneNumber(numbers){
  if (numbers.length == 10) {
    numbers = numbers.join('')
    return (`(${numbers.slice(0,3)}) ${numbers.slice(3,6)}-${numbers.slice(6,10)}`)
  } else {
    return
  }
}

//Test:
const chai = require("chai");
const assert = chai.assert;
chai.config.truncateThreshold=0;

describe("Create Phone Number", () => {
  it("Fixed tests", () => {
    assert.strictEqual(createPhoneNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]), "(123) 456-7890");
    assert.strictEqual(createPhoneNumber([1, 1, 1, 1, 1, 1, 1, 1, 1, 1]), "(111) 111-1111");
    assert.strictEqual(createPhoneNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]), "(123) 456-7890");
  });
});




//======================= Detect Pangram =========================
// A pangram is a sentence that contains every single letter of the alphabet at least once. For example, the sentence "The quick brown fox jumps over the lazy dog" is a pangram, because it uses the letters A-Z at least once (case is irrelevant).
// Given a string, detect whether or not it is a pangram. Return True if it is, False if not. Ignore numbers and punctuation.


function isPangram(string){

  const seen = new Set()
  for (let char of string.toLowerCase()){
    if (char >= 'a' && char <= 'z'){
      seen.add(char)
      if (seen.size === 26) {
        return true
      }
    }
  } 
  return seen.size === 26
}

//Test:
const { assert, config } = require("chai");
config.truncateThreshold = 0;


describe("isPangram", function() {
    it("Sample Tests", function() {
        tester("The quick brown fox jumps over the lazy dog.", true);
        tester("This is not a pangram.", false);
        tester("abcdefghijklmnopqrstuvwxy .", false);
    });

    function tester(string, expected) {
        assert.strictEqual(isPangram(string), expected, `Failed for input: ${JSON.stringify(string)}\n\n`);
    }
});






