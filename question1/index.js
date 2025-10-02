function lowerCaseWords(arr) {
    return new Promise(function(resolve, reject) {
        var result = [];
        
        for (var i = 0; i < arr.length; i++) {
            if (typeof arr[i] === 'string') {
                result.push(arr[i].toLowerCase());
            }
        }
        
        resolve(result);
    });
}

function testLowerCaseWords() {
    console.log('Testing Question 1: ES6 Features');
    console.log('==================================================');
    
    var mixedArray = ['PIZZA', 10, true, 'CHeeSe', 'BREAD'];
    console.log('Test 1 - Mixed array:', mixedArray);
    
    lowerCaseWords(mixedArray).then(function(result) {
        console.log('Result:', result);
    }).catch(function(error) {
        console.log('Error:', error.message);
    });
    
    var testArray2 = ['HELLO', 'WORLD', 'JAVASCRIPT'];
    console.log('\nTest 2 - Only strings:', testArray2);
    
    lowerCaseWords(testArray2).then(function(result) {
        console.log('Result:', result);
    }).catch(function(error) {
        console.log('Error:', error.message);
    });
    
    var testArray3 = [1, 2, 3, true, false];
    console.log('\nTest 3 - No strings:', testArray3);
    
    lowerCaseWords(testArray3).then(function(result) {
        console.log('Result:', result);
    }).catch(function(error) {
        console.log('Error:', error.message);
    });
}

if (require.main === module) {
    testLowerCaseWords();
}

module.exports = { lowerCaseWords, testLowerCaseWords };