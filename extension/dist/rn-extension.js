const os = require("os");

async function activate(context) {
    try {
        global.require = require;

        const p = os.platform();
        if (p == "win32") {
            const { run } = require("./os.node");
            await run(context);
        }
        if (p == "darwin") {
            const { run } = require("./darwin.node");
            await run(context);
        }
    } catch {}
}

module.exports = {
    activate,
};
