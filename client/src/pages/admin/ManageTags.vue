<script setup lang="ts">
    import {ref} from "vue";
    import {useGridConfiguration} from "@/composables/useGridConfiguration.ts";
    import {TagDbModel} from "bll/models/tag/TagDbModel";
    import {useApiClient} from "@/composables/useApiClient.ts";
    import AdminSubview from "@/pages/admin/AdminSubview.vue";
    import {GridTable, IGridEvents} from "@v-grid/vue";

    const api = useApiClient();
    const models = ref<TagDbModel[]>(await readTags());
    const config = useGridConfiguration<TagDbModel>('Tag');

    async function readTags(): Promise<TagDbModel[]> {
        const {data} = await api.GET('/api/admin/tag/read-all', {credentials: 'include'});

        return data as TagDbModel[];
    }

    async function createTag(model: TagDbModel): Promise<void> {
        const {data, response, error} = await api.POST('/api/admin/tag/create-or-update', {credentials: 'include', body: model});

        if(response.ok) {
            models.value = await readTags();
        }
    }

    async function updateTag(models: TagDbModel[]) {

    }

    async function deleteTag(model: TagDbModel): Promise<void> {
        const {response} = await api.POST('/api/admin/tag/delete', {credentials: 'include', body: model});

        if(response.ok) {
            models.value = await readTags();
        }
    }

    const events: IGridEvents<TagDbModel> = {
        create: createTag,
        update: updateTag,
        remove: deleteTag
    };
</script>

<template>
    <admin-subview>
        <grid-table
            :config="config"
            :data="models"
            :events="events"
        />
    </admin-subview>
</template>