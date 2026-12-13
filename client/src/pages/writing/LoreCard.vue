<script setup lang="ts">
    import {computed, ref} from "vue";
    import MarkdownIt from "markdown-it";
    import {LoreViewModel} from "bll/models/lore/LoreViewModel.ts";

    const {lore} = defineProps<{
        lore: LoreViewModel
    }>();

    const md = new MarkdownIt();
    const htmlContent = computed(() => md.render(lore.content.trim()));
    const imagePreviewActive = ref<boolean>(false);

    function toggleImagePreview() {
        imagePreviewActive.value = !imagePreviewActive.value;
    }
</script>

<template>
    <div class="card relative">
        <div class="flex items-center gap-4 mb-6">
            <div class="size-25">
                <div v-if="lore.iconUrl" class="preview-image" :class="{'active': imagePreviewActive}">
                    <img class="object-cover" alt="Lore entry icon" :src="lore.iconUrl" @click="toggleImagePreview"/>
                </div>
                <div v-else class="opacity-60 size-full flex justify-center items-center bg-base-content/15 border-2">
                    <span class="text-6xl">?</span>
                </div>
            </div>
            <div>
                <h1 class="text-xl">{{lore.name}}</h1>
                <div class="opacity-70">Type: {{lore.type}}</div>

                <div v-if="lore.links?.length" class="link-container-top flex-wrap">
                    <div class="me-2 opacity-70">Featured in:</div>
                    <div v-for="(link, i) in lore.links">
                        <span v-if="i">, </span>
                        <a v-if="link.url" class="nav-link text-primary h-auto! p-0!" target="_blank" :href="link.url">{{link.label}}</a>
                        <span v-else class="opacity-40">{{link.label}}</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="markdown-content" v-html="htmlContent"/>
    </div>
</template>