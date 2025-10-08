const fs = require('fs');

const logStream = fs.createWriteStream('app.log', { flags: 'a' });

const logger = {
  info: (message) => {
    const logMessage = `[INFO] ${new Date().toISOString()}: ${message}`;
    console.log(logMessage);
    logStream.write(logMessage + '\n');
  },
  warn: (message) => {
    const logMessage = `[WARN] ${new Date().toISOString()}: ${message}`;
    console.warn(logMessage);
    logStream.write(logMessage + '\n');
  },
  error: (message) => {
    const logMessage = `[ERROR] ${new Date().toISOString()}: ${message}`;
    console.error(logMessage);
    logStream.write(logMessage + '\n');
  },
};

module.exports = logger;