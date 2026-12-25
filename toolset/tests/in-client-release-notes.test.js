const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const { loadMainModule, Logger } = require('./main-module-fixture');

const rootPackage = require('../../package.json');
const appPackage = require('../../src/package.json');
const notes = require('../../src/main/lib/releaseNotes/overtoneReleaseNotes.json');
const { RELEASE_NOTES_KEY_PREFIX } = require('../../src/main/constants/i18nKeys.js');
// CI installs root dependencies before running this suite; the parser belongs to src.
const stringToAST = text => [{ type: 0, value: text }];

const currentYandexKey = RELEASE_NOTES_KEY_PREFIX + '5.133.2';
const release170 = notes.find(note => note.version === '1.7.0');

function loadOvertone(store) {
    return loadMainModule('src/main/lib/releaseNotes/overtoneReleaseNotes.js', {
        semver: require('semver'),
        '../../config.js': { config: { modification: { ...appPackage.modification, version: '1.7.0' } } },
        '../../types/store.js': { StoreKeys: { SEEN_OVERTONE_RELEASE_NOTES: 'seen' } },
        '../store.js': { get: key => store[key], set: (key, value) => { store[key] = value; } },
        './overtoneReleaseNotes.json': notes,
    });
}

function loadYandex(response) {
    return loadMainModule('src/main/lib/loadReleaseNotes.js', {
        electron: { net: { fetch: response } },
        '../config': { config: { common: { UPDATE_URL: 'https://example.invalid/' } } },
        '../packages/logger/Logger': { Logger },
        '../constants/i18nKeys.js': { RELEASE_NOTES_KEY_PREFIX },
        './i18n/stringToAST.js': { stringToAST },
    });
}

function renderOvertone(entry, language) {
    const directory = path.resolve(__dirname, '../../src/app/_next/static/chunks');
    const begin = '// for PulseSync: BEGIN display local Overtone release notes';
    const end = '// for PulseSync: END display local Overtone release notes';
    const source = fs.readdirSync(directory).filter(name => name.endsWith('.js'))
        .map(name => fs.readFileSync(path.join(directory, name), 'utf8'))
        .find(source => source.includes(begin));
    assert(source);
    const jsx = (component, props) => ({ component, props });
    const render = vm.runInNewContext(source.slice(source.indexOf(begin) + begin.length, source.indexOf(end)) + '\nOvertoneNotes', {
        l: { jsx, jsxs: jsx }, o: { useEffect() {} },
        Z: () => ({}), L: () => ({ t: 'Heading' }), C: { $: () => '' },
    });
    return render({ entries: [entry], language })[0].props.children;
}

test('Overtone release metadata agrees without changing the underlying Yandex Music version', () => {
    assert.equal(appPackage.modification.version, rootPackage.version);
    if (rootPackage.version === '1.7.0') assert.equal(appPackage.version, '5.133.2');
    assert.equal(appPackage.modification.realYMVersion, appPackage.version);
    assert.equal(notes[0].version, rootPackage.version);
    assert.equal(release170.paragraphs.length, release170.paragraphsEn.length);
    assert.equal(new Set(notes.map(note => note.version)).size, notes.length);
});

test('new local release note appears after an upgrade and acknowledgement does not repeat', () => {
    const store = { seen: ['1.6.1'] };
    const { getOvertoneReleaseNotes, markOvertoneReleaseNotesSeen } = loadOvertone(store);
    const pending = getOvertoneReleaseNotes();
    assert.equal(pending.currentVersion, '1.7.0');
    assert.equal(pending.entries[0].version, '1.7.0');
    assert.equal(pending.showOnStartup, true);
    markOvertoneReleaseNotesSeen('1.6.1');
    assert.equal(getOvertoneReleaseNotes().showOnStartup, true);
    markOvertoneReleaseNotesSeen('1.7.0');
    markOvertoneReleaseNotesSeen('1.7.0');
    assert.deepEqual(store.seen, ['1.6.1', '1.7.0']);
    assert.equal(getOvertoneReleaseNotes().showOnStartup, false);
});

test('official Yandex notes have a clearly labeled local fallback in both supported languages when unavailable', async () => {
    const { loadReleaseNotes } = loadYandex(async () => { throw new Error('offline'); });
    const ru = await loadReleaseNotes('ru');
    const en = await loadReleaseNotes('en');
    assert.match(JSON.stringify(ru[currentYandexKey]), /официальн/);
    assert.match(JSON.stringify(en[currentYandexKey]), /official/i);
    assert(ru[RELEASE_NOTES_KEY_PREFIX + '5.128.0']);
});

test('a generic successful Yandex response retains the version-specific local fallback', async () => {
    const generic = stringToAST('<p>Generic note.</p>');
    const { loadReleaseNotes } = loadYandex(async () => ({
        ok: true, status: 200, json: async () => ({ [RELEASE_NOTES_KEY_PREFIX + 'default']: generic }),
    }));
    const result = await loadReleaseNotes('en');
    assert.match(JSON.stringify(result[currentYandexKey]), /official/i);
    assert.deepEqual(result[RELEASE_NOTES_KEY_PREFIX + 'default'], generic);
});
test('a later version-specific official Yandex note overrides only the corresponding local fallback', async () => {
    const official = stringToAST('<p>Official version-specific note.</p>');
    const older = stringToAST('<p>Earlier official note.</p>');
    const { loadReleaseNotes } = loadYandex(async () => ({
        ok: true, status: 200, json: async () => ({
            [currentYandexKey]: official,
            [RELEASE_NOTES_KEY_PREFIX + '5.130.1']: older,
        }),
    }));
    const result = await loadReleaseNotes('en');
    assert.deepEqual(result[currentYandexKey], official);
    assert.deepEqual(result[RELEASE_NOTES_KEY_PREFIX + '5.130.1'], older);
});

test('the existing Overtone modal renders English or Russian release paragraphs and retains older history', () => {
    const entry = release170;
    const ru = renderOvertone(entry, 'ru');
    const en = renderOvertone(entry, 'en');
    assert.equal(ru[2].props.children, entry.paragraphs[0]);
    assert.equal(en[2].props.children, entry.paragraphsEn[0]);
    assert.notEqual(ru[1].props.children, en[1].props.children);
    const previous = notes.find(entry => entry.version === '1.6.1');
    assert.equal(renderOvertone(previous, 'en')[2].props.children, previous.paragraphs[0]);
});