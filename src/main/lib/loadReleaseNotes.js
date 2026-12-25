'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.loadReleaseNotes = void 0;
const electron_1 = require('electron');
const config_1 = require('../config');
const Logger_1 = require('../packages/logger/Logger');
const { RELEASE_NOTES_KEY_PREFIX } = require('../constants/i18nKeys.js');
const { stringToAST } = require('./i18n/stringToAST.js');
const commonLogger = new Logger_1.Logger('Common');
const russianFallbackNotes = {
    [`${RELEASE_NOTES_KEY_PREFIX}5.133.2`]: stringToAST(
        '<date>23 декабря 2026 г. (дата сборки)</date>' +
            '<p>Отдельная официальная заметка для версии 5.133.2 пока недоступна.</p>' +
            '<p>По файлам исходной версии клиента подтверждены обновления компонентов интерфейса и ресурсов, а также поддержка дополнительных форматов UUID в ссылках на плейлисты.</p>',
    ),
    [`${RELEASE_NOTES_KEY_PREFIX}5.128.0`]: stringToAST(
        '<p>В Коллекции у «Моей волны» появилась своя страница. Сохранённые волны ищите во вкладке «Вам понравилось». Если у вас есть комнаты, они будут во вкладке «На двоих».</p>' +
            '<p>Доступ к странице зависит от аккаунта.</p>',
    ),
};
const englishFallbackNotes = {
    [`${RELEASE_NOTES_KEY_PREFIX}5.133.2`]: stringToAST(
        '<date>December 23, 2026 (build date)</date>' +
            '<p>A version-specific official release note for 5.133.2 is not available yet.</p>' +
            '<p>The original client files confirm updates to interface components and resources, as well as support for additional UUID formats in playlist links.</p>',
    ),
};
const loadReleaseNotes = async (language) => {
    const url = `${config_1.config.common.UPDATE_URL}release-notes/${language}.json`;
    const locale = String(language).toLowerCase().split('-')[0];
    const fallbackNotes = locale === 'ru' ? russianFallbackNotes : locale === 'en' ? englishFallbackNotes : undefined;
    try {
        const response = await electron_1.net.fetch(url, {
            cache: 'no-store',
            signal: AbortSignal.timeout(5000),
        });
        commonLogger.info(`Request to ${url} completed with status: `, response.status);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const notes = await response.json();
        if (!notes || typeof notes !== 'object' || Array.isArray(notes)) throw new TypeError('Expected a release notes dictionary');
        return fallbackNotes ? { ...fallbackNotes, ...notes } : notes;
    } catch (error) {
        commonLogger.error(`Release-notes loading failed with error: `, error);
        return fallbackNotes;
    }
};
exports.loadReleaseNotes = loadReleaseNotes;
