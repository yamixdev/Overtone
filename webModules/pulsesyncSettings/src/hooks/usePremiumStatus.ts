import { useEffect, useState } from 'react';
import type { ModSettingsApi } from '../api/modSettings';

export function usePremiumStatus(api: ModSettingsApi | undefined) {
    const [error, setError] = useState<string>();
    const [loadedApi, setLoadedApi] = useState<ModSettingsApi>();
    const [value, setValue] = useState(false);

    useEffect(() => {
        if (!api) {
            return;
        }

        let active = true;

        void api
            .getPremiumStatus()
            .then((nextValue) => {
                if (active) {
                    setValue(nextValue);
                    setError(undefined);
                }
            })
            .catch((reason: unknown) => {
                if (active) {
                    setError(reason instanceof Error ? reason.message : 'Не удалось проверить подписку');
                }
            })
            .finally(() => {
                if (active) {
                    setLoadedApi(api);
                }
            });

        return () => {
            active = false;
        };
    }, [api]);

    return { error, isLoading: Boolean(api && loadedApi !== api), value: Boolean(api && value) };
}
