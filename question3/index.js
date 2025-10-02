var fs = require('fs');
var path = require('path');

function manageLogsDirectory() {
    var logsDir = 'Logs';
    
    console.log('Starting file operations...');
    
    if (fs.existsSync(logsDir)) {
        console.log('Deleting files...');
        
        var files = fs.readdirSync(logsDir);
        
        for (var i = 0; i < files.length; i++) {
            var filePath = path.join(logsDir, files[i]);
            fs.unlinkSync(filePath);
            console.log('Deleted: ' + files[i]);
        }
        
        fs.rmdirSync(logsDir);
        console.log('Logs directory removed.');
    } else {
        console.log('Logs directory does not exist, skipping deletion.');
    }
    
    if (!fs.existsSync(logsDir)) {
        fs.mkdirSync(logsDir);
        console.log('Created Logs directory.');
    }
    
    process.chdir(logsDir);
    console.log('Changed working directory to Logs.');
    
    console.log('Creating log files...');
    for (var i = 1; i <= 10; i++) {
        var fileName = 'log' + i + '.txt';
        var content = 'This is log file number ' + i + '.\nCreated at: ' + new Date().toISOString() + '\nSome sample content for testing purposes.';
        
        fs.writeFileSync(fileName, content);
        console.log('Created: ' + fileName);
    }
    
    console.log('All operations completed successfully!');
}

if (require.main === module) {
    manageLogsDirectory();
}

module.exports = { manageLogsDirectory };