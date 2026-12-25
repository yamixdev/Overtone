import type { ReactNode } from 'react';
import type { ModSettingsApi } from '../api/modSettings';
import { AudioSettings } from '../features/audio/AudioSettings';
import { GlobalShortcutsSettings } from '../features/global-shortcuts/GlobalShortcutsSettings';
import { LastFmSettings } from '../features/lastfm/LastFmSettings';
import { LocalAddonsSettings } from '../features/local-addons/LocalAddonsSettings';
import { UpdatesSettings } from '../features/updates/UpdatesSettings';
import { SchemaSettingsSection } from './SchemaSettingsSection';
import { appSectionsSchema, downloaderSchema, playlistSchema } from './sections/general';
import { crossfadeSchema } from './sections/crossfade';
import { discordRpcSchema, lrclibSchema } from './sections/integrations';
import { miniplayerSchema, modAppearanceSchema, playerBarSchema, windowSchema } from './sections/interface';
import { overtoneLinkSchema, systemSchema, ynisonSchema } from './sections/system';
import { vibeAppearanceSchema, vibeBehaviorSchema, vibePerformanceSchema } from './sections/vibe';
import type { SettingsSectionSchema } from './types';

type SettingsRenderProps = {
    api: ModSettingsApi | undefined;
    displayMaxFps: number;
    onRestartRequired: () => void;
};

type SettingsSectionDefinition = {
    id: string;
    label: string;
    render: (props: SettingsRenderProps) => ReactNode;
};

function schemaSection(id: string, label: string, schema: SettingsSectionSchema): SettingsSectionDefinition {
    return {
        id,
        label,
        render: ({ api, displayMaxFps, onRestartRequired }) => (
            <SchemaSettingsSection
                api={api}
                displayMaxFps={displayMaxFps}
                schema={schema}
                onRestartRequired={onRestartRequired}
            />
        ),
    };
}

function customSection(
    id: string,
    label: string,
    render: SettingsSectionDefinition['render'],
): SettingsSectionDefinition {
    return { id, label, render };
}

export const SETTINGS_GROUPS = [
    {
        label: 'Общие',
        sections: [
            schemaSection('playlists', 'Плейлисты', playlistSchema),
            schemaSection('downloader', 'Скачивание', downloaderSchema),
            schemaSection('application', 'Разделы приложения', appSectionsSchema),
            customSection('shortcuts', 'Горячие клавиши', ({ api }) => <GlobalShortcutsSettings api={api} />),
            customSection('modifications', 'Модификации', () => <LocalAddonsSettings />),
        ],
    },
    {
        label: 'Интерфейс',
        sections: [
            schemaSection('mod-appearance', 'Внешний вид мода', modAppearanceSchema),
            schemaSection('window', 'Окно', windowSchema),
            schemaSection('player', 'Плеер', playerBarSchema),
            schemaSection('miniplayer', 'Миниплеер', miniplayerSchema),
        ],
    },
    {
        label: 'Моя Волна',
        sections: [
            schemaSection('vibe-performance', 'Производительность', vibePerformanceSchema),
            schemaSection('vibe-appearance', 'Вид анимации', vibeAppearanceSchema),
            schemaSection('vibe-behavior', 'Поведение', vibeBehaviorSchema),
        ],
    },
    {
        label: 'Интеграции',
        sections: [
            schemaSection('discord-rpc', 'Discord RPC', discordRpcSchema),
            schemaSection('lrclib', 'LRCLib', lrclibSchema),
            customSection('lastfm', 'Скробблинг', ({ api }) => <LastFmSettings api={api} />),
        ],
    },
    {
        label: 'Система и ynison',
        sections: [
            schemaSection('system', 'Системные настройки', systemSchema),
            customSection('audio', 'Настройки аудио', ({ api, onRestartRequired }) => (
                <AudioSettings api={api} onRestartRequired={onRestartRequired} />
            )),
            schemaSection('crossfade', 'Кроссфейд', crossfadeSchema),
            schemaSection('ynison', 'Ynison Remote', ynisonSchema),
            schemaSection('overtone-link', 'Overtone Link', overtoneLinkSchema),
            customSection('updates', 'Обновления', (props) => <UpdatesSettings {...props} />),
        ],
    },
] as const;

export const SETTINGS_SECTIONS: readonly SettingsSectionDefinition[] = SETTINGS_GROUPS.flatMap(
    (group) => group.sections,
);

export type SettingsSectionId = (typeof SETTINGS_GROUPS)[number]['sections'][number]['id'];
