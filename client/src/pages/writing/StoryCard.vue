<script setup lang="ts">
    import {StoryViewModel} from "bll/models/story/StoryViewModel.ts";

    const {story} = defineProps<{
        story: StoryViewModel
    }>();
</script>

<template>
    <div>
        <div class="flex gap-1.5 flex-col xs:flex-row items-start xs:items-center">
            <div class="me-auto text-[22px]">
                {{story.title}}
            </div>
            <div class="px-1.5 rounded-sm bg-base-content/10 text-base-content/80">
                {{story.phase}} | {{story.wordCount}} words
            </div>
        </div>

        <div class="py-2 text-base-content/80">
            {{story.summary}}
        </div>

        <div class="flex gap-1.5 flex-col xs:flex-row items-start xs:items-center">
            <div class="flex flex-wrap gap-1.25 me-auto">
                <span v-for="tag in story.tags" class="text-nowrap px-1.25 rounded-sm text-primary/80 bg-primary/10 text-[15px]">
                    {{tag}}
                </span>
            </div>

            <span v-if="story.url" class="link-container-left">
                <a :href="story.url" class="nav-link text-primary text-nowrap p-1 -m-1" target="_blank">
                    read on AO3 >
                </a>
            </span>
            <span v-else class="text-base-content/50 text-[15px]">
                To be published...
            </span>
        </div>
    </div>
</template>