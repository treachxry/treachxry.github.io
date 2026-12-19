import createClient from "openapi-fetch";
import {useSingleton} from "@/composables/useSingleton";
import {useAppSettings} from "@/composables/useAppSettings";
import {paths} from "bll/api/api";

const {initializeComposable, useComposable} = useSingleton(useApiClient);

export {
    initializeComposable as initializeApiClient,
    useComposable as useApiClient
}

function useApiClient() {
    const appSettings: AppSettings = useAppSettings();

    const client = createClient<paths>({
        baseUrl: appSettings.apiUrl
    });

    async function readStories(): Promise<unknown> {
        const response = await client.GET('/api/stories');

        return response.data;
    }

    async function readLore(): Promise<unknown> {
        const response = await client.GET('/api/lore');

        return response.data;
    }

    return {
        readStories,
        readLore
    };
}