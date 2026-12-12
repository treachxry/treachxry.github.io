<script lang="ts" setup>
    import LayoutPages from "@/components/layout/LayoutPages.vue";
    import WritingAbout from "@/pages/writing/WritingAbout.vue";
    import AsyncWrapper from "@/components/ui/AsyncWrapper.vue";
    import StorySection from "@/pages/writing/StorySection.vue";
    import LoreSection from "@/pages/writing/LoreSection.vue";
</script>

<template>
    <layout-pages>
        <writing-about/>

        <div>
            <h2 class="section-title">Work in progress stories</h2>
            <div class="section-body">
                <async-wrapper>
                    <story-section/>
                    <template #fallback>
                        <div class="h-40 flex items-center justify-center animate-pulse">
                            Loading stories...
                        </div>
                    </template>
                </async-wrapper>
            </div>
        </div>

        <div>
            <h2 class="section-title">Lore</h2>
            <div class="section-body">
                <p>Non-essential background info about characters, locations, and other notable elements featured in my stories. For your curiosity and for my lore dumping needs.</p>
                <async-wrapper>
                    <lore-section/>
                    <template #fallback>
                        <div class="h-40 flex items-center justify-center animate-pulse">
                            Loading lore entries...
                        </div>
                    </template>
                </async-wrapper>
            </div>
        </div>
    </layout-pages>
</template>