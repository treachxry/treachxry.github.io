<script setup lang="ts">
    import {ref} from "vue";
    import {IQueryRequest, IQueryResult} from "@v-grid/core";
    import {GridTable, IGridEvents} from "@v-grid/vue";
    import {useGridConfiguration} from "@/composables/useGridConfiguration";
    import {StoryDbModel} from "bll/models/story/StoryDbModel.ts";
    import {useApiClient} from "@/composables/useApiClient.ts";
    import AdminSubview from "@/pages/admin/AdminSubview.vue";

    const api = useApiClient();
    const config = useGridConfiguration('Story');

    const request = ref<IQueryRequest>({
        pageSize: 50,
        page: 1,
        sorts: [],
        filters: []
    });

    async function readStories(request: IQueryRequest): Promise<IQueryResult<StoryDbModel>> {
        const {data} = await api.POST('/api/admin/story/read-all', {
            credentials: 'include',
            body: request
        });

        return data as IQueryResult<StoryDbModel>;
    }

    async function updateStory(updated: StoryDbModel[]) {
        const body = updated.map(m => ({
            id: m.id,
            url: m.url,
            isActive: m.isActive
        }));

        await api.POST('/api/admin/story/update', {
            credentials: 'include',
            body: body
        });
    }

    async function deleteStory(model: StoryDbModel) {
        await api.POST('/api/admin/story/delete', {
            credentials: 'include',
            body: model
        });
    }

    const events: IGridEvents<StoryDbModel> = {
        read: readStories,
        update: updateStory,
        remove: deleteStory
    };
</script>

<template>
    <admin-subview>
        <grid-table
            :config="config"
            :events="events"
            :request="request"
        />
    </admin-subview>
</template>