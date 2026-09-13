<script setup lang="ts">
    import {ref} from "vue";
    import {useGridConfiguration} from "@/composables/useGridConfiguration";
    import {LoreDbModel} from "bll/models/lore/LoreDbModel.ts";
    import {useApiClient} from "@/composables/useApiClient.ts";
    import AdminSubview from "@/pages/admin/AdminSubview.vue";
    import {GridTable, IGridEvents} from "@v-grid/vue";

    const api = useApiClient();
    const models = ref(await readLore());
    const config = useGridConfiguration<LoreDbModel>('Lore');

    async function readLore(): Promise<LoreDbModel[]> {
        const {data} = await api.GET('/api/admin/lore/read', {credentials: 'include'});

        return data as LoreDbModel[];
    }

    async function createLore(model: LoreDbModel): Promise<void> {
        model.iconUrl ??= null;
        model.isActive ??= false;

        const {response} = await api.POST('/api/admin/lore/create', {credentials: 'include', body: model});

        if(response.ok) {
            models.value = await readLore();
        }
    }

    async function updateLore(updated: LoreDbModel[]) {
        const {response} = await api.POST('/api/admin/lore/update', {credentials: 'include', body: updated});

        if(response.ok) {
            models.value = await readLore();
        }
    }

    async function deleteLore(model: LoreDbModel): Promise<void> {
        const {response} = await api.POST('/api/admin/lore/delete', {credentials: 'include', body: model});

        if(response.ok) {
            models.value = await readLore();
        }
    }

    const events: IGridEvents<LoreDbModel> = {
        create: createLore,
        update: updateLore,
        remove: deleteLore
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