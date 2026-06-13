const { lang } = require('./saveLang');
const { Service } = require('./service');
const service = new Service();

lang();
async function startService(dirPath) {
    await service.readModsDir(dirPath);
}

module.exports = startService;