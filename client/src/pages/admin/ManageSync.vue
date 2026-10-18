<script setup lang="ts">
    import {IQueryRequest, IQueryResult} from "@v-grid/core";
    import {GridTable, IGridEvents} from "@v-grid/vue";
    import {useGridConfiguration} from "@/composables/useGridConfiguration";
    import {useApiClient} from "@/composables/useApiClient.ts";
    import {SyncDbModel} from "bll/models/sync/SyncDbModel"
    import AdminSubview from "@/pages/admin/AdminSubview.vue";

    const api = useApiClient();
    const config = useGridConfiguration('Sync');

    async function readSync(request: IQueryRequest): Promise<IQueryResult<SyncDbModel>> {
        const {data} = await api.POST('/api/admin/sync/read-all', {
            credentials: 'include',
            body: request
        });

        return data as IQueryResult<SyncDbModel>;
    }

    const events: IGridEvents<SyncDbModel> = {
        read: readSync
    };
</script>

<template>
    <admin-subview>
        <grid-table
            :config="config"
            :events="events"
        />
    </admin-subview>
</template>