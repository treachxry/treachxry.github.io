<script setup lang="ts">
    import {computed, ref} from "vue";
    import {useApiClient} from "@/composables/useApiClient.ts";
    import {LoreViewModel} from "bll/models/lore/LoreViewModel"
    import LoreCard from "@/pages/writing/LoreCard.vue";
    import PaginationView from "@/components/ui/PaginationView.vue";

    const api = useApiClient();
    const data = await api.readLore();

    const models = computed(() => data as LoreViewModel[]);
    const activeKey = ref<string | null>(null);

    const activeItem = computed(() => {
        return models.value.find(m => m.key === activeKey.value);
    });

    function openItem(key: string | null) {
        activeKey.value = key;
    }
</script>

<template>
    <div class="grid gap-8">
        <pagination-view :data="models" :page-size="10">
            <template #default="{data}">
                <div class="link-container-left grid md:grid-cols-2 gap-x-8 justify-start">
                    <div v-for="item in data">
                        <button class="nav-link text-lg text-primary" @click="openItem(item.key)">
                            > {{item.name}} <span class="text-base-content/40">({{item.type}})</span>
                        </button>
                    </div>
                </div>
            </template>
        </pagination-view>

        <transition name="fade">
            <div v-if="activeItem" class="fixed inset-0 from-base-100/60 to-base-200/60 bg-linear-180 z-50 backdrop-blur-sm" @click="openItem(null)">
                <div class="max-w-240 mx-auto px-4 sm:px-8 py-3 flex flex-col">
                    <button class="button mb-3 px-8 ms-auto" @click.stop="openItem(null)">
                        Close lore entry
                    </button>
                    <lore-card
                        :lore="activeItem"
                        @click.stop
                        class="overflow-y-auto"
                        style="max-height: calc(100vh - 4.5rem)"
                    />
                </div>
            </div>
        </transition>
    </div>
</template>