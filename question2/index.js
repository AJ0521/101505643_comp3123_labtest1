function resolvedPromise() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Promise resolved successfully!");
        }, 500);
    });
}

function rejectedPromise() {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            reject(new Error("Promise rejected with an error!"));
        }, 500);
    });
}

function testPromises() {
    console.log('Testing Question 2: Promises');
    console.log('==================================================');
    
    console.log('Testing resolved promise:');
    resolvedPromise().then(function(result) {
        console.log('Completed:', result);
    }).catch(function(error) {
        console.log('Error:', error.message);
    });
    
    console.log('\nTesting rejected promise:');
    rejectedPromise().then(function(result) {
        console.log('Completed:', result);
    }).catch(function(error) {
        console.log('Error:', error.message);
    });
}

if (require.main === module) {
    testPromises();
}

module.exports = { resolvedPromise, rejectedPromise, testPromises };