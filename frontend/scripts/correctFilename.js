function correctFilename(modName) {
    const modNameLength = 24;
    const normalizeName = modName.length > modNameLength ? modName.substring(0, modNameLength) : modName;
    return normalizeName;
}

export { correctFilename }