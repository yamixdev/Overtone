const fs = require('node:fs/promises');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const asar = require('@electron/asar');
const semver = require('semver');
const { createToolsetCore } = require('../core.js');
const { hashFile } = require('../../src/main/lib/overtoneAsarUpdate.js');

const installerName = /^Overtone-Setup-(\d+\.\d+\.\d+)-win-x64\.exe$/;
const portableName = /^Yandex-Music-(\d+\.\d+\.\d+)-Overtone-(\d+\.\d+\.\d+)-win-x64-\d+-\d+\.zip$/;
const manifestPath = /^app\/_next\/static\/([A-Za-z0-9_-]+)\/_buildManifest\.js$/;

function stableVersion(value) {
    return typeof value === 'string' && semver.valid(value) === value && !semver.prerelease(value) && /^\d+\.\d+\.\d+$/.test(value);
}

function git(...args) {
    return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

function readPublishedRelease(release) {
    if (release.draft || release.prerelease) return null;
    const assets = Array.isArray(release.assets) ? release.assets.filter((asset) => asset.state === 'uploaded') : [];
    const installers = assets.map(({ name }) => installerName.exec(name)?.[1]).filter(stableVersion);
    const portable = assets.map(({ name }) => portableName.exec(name)).filter((match) => stableVersion(match?.[1]) && match[2] === installers[0]);
    if (installers.length !== 1 || portable.length !== 1) return null;
    return { tag: release.tag_name, version: installers[0], yandexVersion: portable[0][1] };
}

async function github(resource, options = {}) {
    const { GITHUB_API_URL, GITHUB_REPOSITORY, GITHUB_TOKEN } = process.env;
    const response = await fetch(`${GITHUB_API_URL}/repos/${GITHUB_REPOSITORY}/${resource}`, {
        ...options,
        headers: {
            Accept: 'application/vnd.github+json',
            Authorization: `Bearer ${GITHUB_TOKEN}`,
            'Content-Type': 'application/json',
            'X-GitHub-Api-Version': '2026-03-10',
        },
        signal: AbortSignal.timeout(30_000),
    });
    if (!response.ok) throw new Error(`GitHub API ${resource}: HTTP ${response.status}`);
    return response.json();
}

async function* githubReleases() {
    for (let page = 1; ; page++) {
        const releases = await github(`releases?per_page=100&page=${page}`);
        if (!Array.isArray(releases)) throw new Error('GitHub API did not return a list of releases.');
        yield* releases;
        if (releases.length < 100) return;
    }
}

async function findPublishedRelease() {
    let latest;
    for await (const release of githubReleases()) {
        const candidate = readPublishedRelease(release);
        if (candidate && (!latest || semver.gt(candidate.version, latest.version))) latest = candidate;
    }
    return latest;
}

async function findDraftRelease(tag) {
    for await (const release of githubReleases()) {
        if (release.tag_name === tag && release.draft === true) return release;
    }
    throw new Error(`The draft ${tag} was not returned by GitHub.`);
}

function sourceBuildId(commit) {
    const files = git('ls-tree', '-r', '--name-only', commit, '--', 'src/app/_next/static').split('\n');
    return rendererBuildId(files.map((file) => file.replace(/^src\//, '')));
}

function rendererBuildId(files) {
    const builds = files.map((file) => manifestPath.exec(file.replaceAll('\\', '/').replace(/^\//, ''))?.[1]).filter(Boolean);
    if (builds.length !== 1) throw new Error(`Expected one Next.js build manifest, found ${builds.length}.`);
    return builds[0];
}

function sameReleaseLine(left, right) {
    return semver.major(left) === semver.major(right) && semver.minor(left) === semver.minor(right);
}

async function planPatch() {
    const { extractUtils } = await createToolsetCore();
    const download = extractUtils.resolveYmDownloadInfo(await extractUtils.fetchLatestYmYaml(), null);
    if (!stableVersion(download?.version) || !/^[A-Za-z0-9+/]{86}==$/.test(download.sha512 ?? '')) {
        throw new Error('The official stable channel did not provide a version with SHA-512.');
    }
    const { version: manualVersion } = JSON.parse(await fs.readFile('package.json', 'utf8'));
    const source = JSON.parse(await fs.readFile('src/package.json', 'utf8'));
    const installedBase = source.modification?.realYMVersion;
    if (!stableVersion(manualVersion) || !stableVersion(installedBase) || source.version !== installedBase || source.buildInfo?.VERSION !== installedBase) {
        throw new Error('The source versions of Overtone and Yandex Music must be consistent stable versions.');
    }

    const published = await findPublishedRelease();
    if (!published || semver.lt(published.version, manualVersion) || !sameReleaseLine(published.version, manualVersion)) {
        return { status: `Ожидается публикация основной версии Overtone ${manualVersion}.` };
    }
    if (semver.lte(download.version, published.yandexVersion)) {
        return { status: `Яндекс Музыка ${download.version} уже покрыта Overtone ${published.version}.` };
    }

    const version = semver.inc(published.version, 'patch');
    if (installedBase !== download.version) {
        return { status: `Доступна Яндекс Музыка ${download.version}. Для Overtone ${version} сначала перенесите её исходники в основную ветку.` };
    }
    if (!/^[A-Za-z0-9][A-Za-z0-9._/-]{0,127}$/.test(published.tag)) throw new Error('Invalid tag of the published stable release.');
    const previousCommit = git('rev-parse', '--verify', `refs/tags/${published.tag}^{commit}`);
    const previousSource = JSON.parse(git('show', `${previousCommit}:src/package.json`));
    if (previousSource.modification?.realYMVersion !== published.yandexVersion || previousSource.version !== published.yandexVersion) {
        throw new Error('The published release tag does not match its Yandex Music base.');
    }
    git('merge-base', '--is-ancestor', previousCommit, 'HEAD');
    const buildId = sourceBuildId('HEAD');
    if (sourceBuildId(previousCommit) === buildId) {
        return { status: `Для Яндекс Музыки ${download.version} всё ещё используется предыдущая сборка интерфейса. Автоматический релиз пропущен.` };
    }
    return { status: `Готово к сборке Overtone ${version} на базе Яндекс Музыки ${download.version}.`, version, yandexVersion: download.version, baseTag: published.tag };
}

async function detect() {
    const plan = await planPatch();
    console.log(plan.status);
    await fs.appendFile(process.env.GITHUB_STEP_SUMMARY, `${plan.status}\n`);
    if (!plan.version) return;
    await fs.appendFile(process.env.GITHUB_OUTPUT, `version=${plan.version}\nyandex_version=${plan.yandexVersion}\nbase_tag=${plan.baseTag}\n`);
}

function verify() {
    const { PATCH_ZIP, PATCH_YANDEX_VERSION, PATCH_VERSION } = process.env;
    if (!PATCH_ZIP?.endsWith('.zip') || !stableVersion(PATCH_YANDEX_VERSION) || !stableVersion(PATCH_VERSION)) {
        throw new Error('Invalid automatic stable build metadata.');
    }
    const buildId = sourceBuildId('HEAD');
    const officialArchive = path.join(path.dirname(PATCH_ZIP), 'upstream', 'resources', 'app.asar');
    const packagedArchive = path.join(PATCH_ZIP.slice(0, -'.zip'.length), 'resources', 'app.asar');
    const [officialBootstrap, packagedBootstrap] = [officialArchive, packagedArchive].map((archive) => {
        const index = asar.extractFile(archive, path.join('app', 'index.html')).toString('utf8');
        const manifest = JSON.parse(asar.extractFile(archive, 'package.json').toString('utf8'));
        if (manifest.version !== PATCH_YANDEX_VERSION || rendererBuildId(asar.listPackage(archive)) !== buildId) {
            throw new Error('The packaged renderer does not match the latest official Next.js build.');
        }
        if (archive === packagedArchive && (manifest.modification?.version !== PATCH_VERSION || manifest.modification?.realYMVersion !== PATCH_YANDEX_VERSION)) {
            throw new Error('The packaged Overtone version does not match the planned patch.');
        }
        return ['webpack', 'main-app'].map((entry) => {
            const bootstrap = index.match(new RegExp(`_next/static/chunks/${entry}-[a-f0-9]+\\.js`))?.[0];
            if (!bootstrap || !asar.statFile(archive, path.join('app', bootstrap)).size) throw new Error(`The ${entry} bootstrap chunk is missing.`);
            return bootstrap;
        });
    });
    if (officialBootstrap.some((bootstrap, index) => bootstrap !== packagedBootstrap[index])) {
        throw new Error('The renderer bootstrap does not match the latest official Yandex Music installer.');
    }
    console.log(`Verified packaged Next.js build ${buildId} for Yandex Music ${PATCH_YANDEX_VERSION}.`);
}

async function publish() {
    const { PATCH_BASE_TAG, PATCH_YANDEX_VERSION, PATCH_VERSION, PATCH_ZIP, PATCH_INSTALLER, PATCH_DRAFT_TAG, GITHUB_REF, GITHUB_RUN_ID, GITHUB_RUN_ATTEMPT } = process.env;
    const commit = git('rev-parse', 'HEAD');
    const tag = `draft-yandex-${PATCH_YANDEX_VERSION}-${GITHUB_RUN_ID}-${GITHUB_RUN_ATTEMPT}`;
    if (PATCH_DRAFT_TAG !== tag || !GITHUB_REF?.startsWith('refs/heads/') || !stableVersion(PATCH_YANDEX_VERSION) || !stableVersion(PATCH_VERSION)) {
        throw new Error('Unexpected automatic stable build metadata.');
    }

    const draft = await findDraftRelease(tag);
    if (draft.target_commitish !== commit || draft.prerelease !== false || draft.assets?.length !== 4) {
        throw new Error('Automatic release draft does not match the build.');
    }
    for (const file of [PATCH_ZIP, PATCH_INSTALLER, `${PATCH_ZIP}.sha256`, `${PATCH_INSTALLER}.sha256`]) {
        const asset = draft.assets.find(({ name }) => name === path.basename(file));
        if (asset?.state !== 'uploaded' || asset.digest !== `sha256:${await hashFile(file)}`) throw new Error(`The uploaded asset differs from ${path.basename(file)}.`);
    }

    const plan = await planPatch();
    if (plan.version !== PATCH_VERSION || plan.yandexVersion !== PATCH_YANDEX_VERSION || plan.baseTag !== PATCH_BASE_TAG) {
        throw new Error(`The stable patch changed while building. ${plan.status}`);
    }
    const branch = GITHUB_REF.slice('refs/heads/'.length).split('/').map(encodeURIComponent).join('/');
    const current = await github(`git/ref/heads/${branch}`);
    if (current.object?.sha !== commit) throw new Error('The source branch advanced during the build.');
    const published = await github(`releases/${draft.id}`, { method: 'PATCH', body: JSON.stringify({ draft: false, make_latest: 'true' }) });
    if (published.draft !== false || published.prerelease !== false) throw new Error('GitHub did not publish the stable release.');
    await fs.appendFile(process.env.GITHUB_STEP_SUMMARY, `[Overtone ${PATCH_VERSION}](${published.html_url})\n`);
}

if (require.main === module) {
    const action = process.argv[2];
    const operations = { detect, verify, publish };
    if (!Object.hasOwn(operations, action)) throw new Error('Expected detect, verify or publish.');
    Promise.resolve().then(operations[action]).catch((error) => {
        console.error(error);
        process.exitCode = 1;
    });
}
