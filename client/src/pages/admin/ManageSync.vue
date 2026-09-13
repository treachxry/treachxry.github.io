<script setup lang="ts">
    import {ref} from "vue";
    import {useGridConfiguration} from "@/composables/useGridConfiguration";
    import {useApiClient} from "@/composables/useApiClient.ts";
    import {SyncDbModel} from "bll/models/sync/SyncDbModel"
    import AdminSubview from "@/pages/admin/AdminSubview.vue";
    import {GridTable, IGridEvents} from "@v-grid/vue";

    const api = useApiClient();

    const {data} = await api.GET('/api/admin/sync/read-all', {credentials: 'include'});
    const models = ref(data as SyncDbModel[]);
    const config = useGridConfiguration<SyncDbModel>('Sync');

    const events: IGridEvents<SyncDbModel> = {};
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