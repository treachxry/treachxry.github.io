<script setup lang="ts">
    import {useGridConfiguration} from "@/composables/useGridConfiguration.ts";
    import {TagDbModel} from "bll/models/tag/TagDbModel";
    import {useApiClient} from "@/composables/useApiClient.ts";
    import AdminSubview from "@/pages/admin/AdminSubview.vue";
    import {GridTable, IGridEvents} from "@v-grid/vue";
    import {IQueryRequest, IQueryResult} from "@v-grid/core";

    const api = useApiClient();
    const config = useGridConfiguration('Tag');

    async function readTags(request: IQueryRequest): Promise<IQueryResult<TagDbModel>> {
        const {data} = await api.POST('/api/admin/tag/read-all', {
            credentials: 'include',
            body: request
        });

        return data as IQueryResult<TagDbModel>;
    }

    async function createTag(model: TagDbModel): Promise<void> {
        await api.POST('/api/admin/tag/create-or-update', {
            credentials: 'include',
            body: model
        });
    }

    async function updateTag(models: TagDbModel[]) {
        for(const model of models) {
            await api.POST('/api/admin/tag/create-or-update', {
                credentials: 'include',
                body: model
            });
        }
    }

    async function deleteTag(model: TagDbModel): Promise<void> {
        await api.POST('/api/admin/tag/delete', {
            credentials: 'include',
            body: model
        });
    }

    const events: IGridEvents<TagDbModel> = {
        read: readTags,
        create: createTag,
        update: updateTag,
        remove: deleteTag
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