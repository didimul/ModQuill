const { Service } = require('./service');
const service = new Service();

const { startSaveLangConfig } = require('./saveLang');
startSaveLangConfig();

async function startService(dirPath) {
    await service.readModsDir(dirPath);
}

module.exports = startService;