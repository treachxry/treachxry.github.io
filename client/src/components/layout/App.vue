<script lang="ts" setup>
    import {initializeApiClient} from "@/composables/useApiClient";
    import LoadingIndicator from "@/components/ui/LoadingIndicator.vue";
    import AsyncWrapper from "@/components/ui/AsyncWrapper.vue";

    initializeApiClient();
</script>

<template>
    <async-wrapper>
        <router-view v-slot="{Component}">
            <main class="h-full overflow-y-auto flex flex-col">
                <transition mode="out-in" name="fade">
                    <component :is="Component"/>
                </transition>
            </main>
        </router-view>
        <template #fallback>
            <loading-indicator/>
        </template>
    </async-wrapper>
</template>