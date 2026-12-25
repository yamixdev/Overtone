const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const yaml = require('js-yaml');

const root = path.resolve(__dirname, '../..');

test('the default Yarn test command runs all regression files', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
    assert.equal(pkg.scripts.test, 'node --test toolset/tests/*.test.js');
});

test('PR CI runs tests on Windows without publication permissions or secret inputs', () => {
    const workflow = yaml.load(fs.readFileSync(path.join(root, '.github/workflows/pr-tests.yml'), 'utf8'));
    assert(Object.hasOwn(workflow.on, 'pull_request'));
    assert(!Object.hasOwn(workflow.on, 'pull_request_target'));
    assert.deepEqual(workflow.permissions, { contents: 'read' });
    const job = workflow.jobs.tests;
    assert.equal(job['runs-on'], 'windows-2025');
    const checkout = job.steps.find((step) => step.uses?.startsWith('actions/checkout@'));
    assert.equal(checkout.with['persist-credentials'], false);
    const commands = job.steps.flatMap((step) => (step.run ? [step.run] : []));
    assert(commands.some((run) => run.includes('yarn install --immutable')));
    assert(commands.some((run) => run === 'yarn test'));
    assert(!JSON.stringify(workflow).includes('secrets.'));
    assert(!commands.some((run) => /buildMod|yarn release|gh release/.test(run)));
});

test('release and draft workflows run the complete test suite before packaging', () => {
    for (const [file, jobId, buildStep] of [
        ['release.yml', 'release', 'Build release artifacts'],
        ['build-mod-draft.yml', 'build', 'Build Windows release files'],
    ]) {
        const workflow = yaml.load(fs.readFileSync(path.join(root, '.github/workflows', file), 'utf8'));
        const steps = workflow.jobs[jobId].steps;
        const testIndex = steps.findIndex((step) => step.run?.split(/\r?\n/).some((line) => line.trim() === 'yarn test'));
        assert(testIndex >= 0 && testIndex < steps.findIndex((step) => step.name === buildStep), file);
    }
});

test('Windows shell resolver selects the Git installation, not WSL bash on PATH', () => {
    const { resolveTestShell } = require('./test-shell.js');
    const gitRoot = 'D:\\Apps\\Git';
    const chosen = resolveTestShell({
        platform: 'win32',
        gitExecPath: () => gitRoot + '/mingw64/libexec/git-core',
        env: { ProgramFiles: 'C:\\Program Files', PATH: 'C:\\Windows\\System32' },
        isFile: (candidate) => candidate === gitRoot + '\\bin\\bash.exe',
    });
    assert.equal(chosen, gitRoot + '\\bin\\bash.exe');
});

test('shell resolver falls back to Git for Windows in Program Files and rejects missing Git Bash', () => {
    const { resolveTestShell } = require('./test-shell.js');
    const options = {
        platform: 'win32',
        gitExecPath: () => {
            throw new Error('Git not on PATH');
        },
        env: { ProgramFiles: 'C:\\Program Files', PATH: 'C:\\Windows\\System32' },
    };
    assert.equal(resolveTestShell({ ...options, isFile: (candidate) => candidate.endsWith('Git\\bin\\bash.exe') }), 'C:\\Program Files\\Git\\bin\\bash.exe');
    assert.throws(() => resolveTestShell({ ...options, isFile: () => false }), /Git Bash/);
    assert.equal(resolveTestShell({ platform: 'linux' }), 'sh');
});
