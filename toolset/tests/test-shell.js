const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const { win32 } = require('node:path');

function resolveTestShell({
    platform = process.platform,
    env = process.env,
    gitExecPath = () => execFileSync('git', ['--exec-path'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }),
    isFile = (file) => fs.statSync(file, { throwIfNoEntry: false })?.isFile() === true,
} = {}) {
    if (platform !== 'win32') return 'sh';

    const roots = [];
    try {
        const execPath = gitExecPath().trim();
        if (win32.isAbsolute(execPath) && win32.basename(execPath) === 'git-core') {
            roots.push(win32.resolve(execPath, '..', '..', '..'));
        }
    } catch {
        // Git Bash may be installed even if git.exe is not in this process's PATH.
    }
    for (const dir of [env.ProgramW6432, env.ProgramFiles, env['ProgramFiles(x86)']]) {
        if (dir && win32.isAbsolute(dir)) roots.push(win32.join(dir, 'Git'));
    }
    if (env.LOCALAPPDATA && win32.isAbsolute(env.LOCALAPPDATA)) roots.push(win32.join(env.LOCALAPPDATA, 'Programs', 'Git'));

    for (const root of new Set(roots)) {
        const bash = win32.join(root, 'bin', 'bash.exe');
        if (isFile(bash)) return bash;
    }
    throw new Error('Git Bash is required to run the Windows workflow tests. Install Git for Windows; the WSL bash shim is not used.');
}

module.exports = { resolveTestShell };
