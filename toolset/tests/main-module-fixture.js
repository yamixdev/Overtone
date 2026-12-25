const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '../..');

function loadMainModule(relativePath, dependencies) {
    const filename = path.join(root, relativePath);
    const module = { exports: {} };
    const source = fs.readFileSync(filename, 'utf8');
    const load = vm.runInThisContext('(function(require, module, exports, __dirname, __filename) {\n' + source + '\n})', { filename });
    load(
        (name) => {
            if (Object.hasOwn(dependencies, name)) return dependencies[name];
            if (name.startsWith('node:')) return require(name);
            throw new Error('Unmocked dependency: ' + name);
        },
        module,
        module.exports,
        path.dirname(filename),
        filename,
    );
    return module.exports;
}

class Logger {
    debug() {}
    info() {}
    warn() {}
    error() {}
}

module.exports = { loadMainModule, Logger };
