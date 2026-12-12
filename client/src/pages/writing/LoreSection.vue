<script setup lang="ts">
    import {computed, ref} from "vue";
    import {useApiClient} from "@/composables/useApiClient.ts";
    import {LoreViewModel} from "bll/models/lore/LoreViewModel"
    import LoreCard from "@/pages/writing/LoreCard.vue";

    const api = useApiClient();
    const {data} = await api.GET('/api/lore');

    const models = computed(() => data as LoreViewModel[]);
    const activeKey = ref<string>();

    const activeItem = computed(() => {
        return models.value.find(m => m.key === activeKey.value);
    })

    await new Promise((resolve) => setTimeout((_: any) => resolve(_), 5000));

    function openItem(key: string | undefined = undefined) {
        activeKey.value = key;
    }
</script>

<template>
    <div class="grid gap-8">
        <div class="link-container-left grid md:grid-cols-2 gap-x-8 justify-start">
            <div v-for="item in models">
                <button class="nav-link text-lg text-primary" @click="openItem(item.key)">
                    > {{item.name}} <span class="text-base-content/40">({{item.type}})</span>
                </button>
            </div>
        </div>

        <transition name="fade">
            <div v-if="activeItem" class="fixed inset-0 from-base-100/60 to-base-200/60 bg-linear-180 z-50 backdrop-blur-sm" @click="openItem()">
                <div class="max-w-240 mx-auto px-4 sm:px-8 py-3 flex flex-col">
                    <button class="button mb-3 px-8 ms-auto" @click.stop="openItem()">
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