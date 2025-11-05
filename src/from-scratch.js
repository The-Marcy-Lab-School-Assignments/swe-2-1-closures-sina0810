const makeIdFunc = () => {
let count = 0;

  return function countByOne() {
    count++
    return count
  }
};
const counter = makeIdFunc()

const makePasswordChecker = (correctPassword) => {
  let countAttempt = 0;

  return function(password) {
    if (countAttempt >= 3) {
      return "Account locked";
    }
    if (password === correctPassword) {
      return true;
    }
    countAttempt++;
    return false;
  };
};


const makeMultiplier = (multiplier) => {
  return function (numbers){
    return numbers.map((num) => num * multiplier)
  }
 };


const makeFilterByLength = (maxLength) => {
  return function (arrStr){
    return arrStr.filter((word) => word.length <= maxLength)
  }
};

const makeGradeTracker = () => {
  
};

const makeShoppingList = () => {

};

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
