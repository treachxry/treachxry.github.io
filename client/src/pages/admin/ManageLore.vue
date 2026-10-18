<script setup lang="ts">
    import {useGridConfiguration} from "@/composables/useGridConfiguration";
    import {LoreDbModel} from "bll/models/lore/LoreDbModel.ts";
    import {useApiClient} from "@/composables/useApiClient.ts";
    import AdminSubview from "@/pages/admin/AdminSubview.vue";
    import {GridTable, IGridEvents} from "@v-grid/vue";
    import {IQueryRequest, IQueryResult} from "@v-grid/core";

    const api = useApiClient();
    const config = useGridConfiguration('Lore');

    async function readLore(request: IQueryRequest): Promise<IQueryResult<LoreDbModel>> {
        const {data} = await api.POST('/api/admin/lore/read-all', {
            credentials: 'include',
            body: request
        });

        return data as IQueryResult<LoreDbModel>;
    }

    async function createLore(model: LoreDbModel): Promise<void> {
        await api.POST('/api/admin/lore/create', {
            credentials: 'include',
            body: model
        });
    }

    async function updateLore(updated: LoreDbModel[]) {
        await api.POST('/api/admin/lore/update', {
            credentials: 'include',
            body: updated
        });
    }

    async function deleteLore(model: LoreDbModel): Promise<void> {
        await api.POST('/api/admin/lore/delete', {
            credentials: 'include',
            body: model
        });
    }

    const events: IGridEvents<LoreDbModel> = {
        read: readLore,
        create: createLore,
        update: updateLore,
        remove: deleteLore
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