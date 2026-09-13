<script setup lang="ts">
    import {ref} from "vue";
    import {useGridConfiguration} from "@/composables/useGridConfiguration";
    import {StoryDbModel} from "bll/models/story/StoryDbModel.ts";
    import {useApiClient} from "@/composables/useApiClient.ts";
    import AdminSubview from "@/pages/admin/AdminSubview.vue";
    import {GridTable, IGridEvents} from "@v-grid/vue";

    const api = useApiClient();
    const models = ref(await readStories());
    const config = useGridConfiguration<StoryDbModel>('Story');

    async function readStories(): Promise<StoryDbModel[]> {
        const {data} = await api.GET('/api/admin/story/read-all', {credentials: 'include'});

        return data as StoryDbModel[];
    }

    async function updateStory(updated: StoryDbModel[]) {
        const body = updated.map(m => ({
            id: m.id,
            url: m.url,
            isActive: m.isActive
        }));

        const {response} = await api.POST('/api/admin/story/update', {credentials: 'include', body: body});

        if(response.ok) {
            models.value = await readStories();
        }
    }

    async function deleteStory(model: StoryDbModel) {
        const {response} = await api.POST('/api/admin/story/delete', {credentials: 'include', body: model});

        if(response.ok) {
            models.value = await readStories();
        }
    }

    const events: IGridEvents<StoryDbModel> = {
        update: updateStory,
        remove: deleteStory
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