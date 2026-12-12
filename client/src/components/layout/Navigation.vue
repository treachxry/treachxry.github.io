<script setup lang="ts">
    import {ref} from "vue";
    import {ArrowLeftIcon, MenuIcon} from "@lucide/vue";
    import NavigationLinks from "@/components/layout/NavigationLinks.vue";

    const mediaQuery = window.matchMedia("(width <= 720px)");
    const isMobileNavigation = ref(mediaQuery.matches);
    const navigationOpen = ref(false);

    mediaQuery.addEventListener("change", event => {
        isMobileNavigation.value = event.matches;
        navigationOpen.value = false;
    });
</script>

<template>
    <div class="mt-4 flex justify-center relative">
        <div class="link-container-top max-w-180 w-full border-b border-primary text-primary" :class="{'justify-between': isMobileNavigation}">
            <router-link to="/" class="nav-link">
                <arrow-left-icon/>
                <span>Homepage</span>
            </router-link>
            <template v-if="isMobileNavigation">
                <button class="nav-link" @click="navigationOpen = !navigationOpen">
                    <menu-icon/>
                </button>
                <div class="pointer-events-none overflow-clip absolute left-0 right-0 top-full z-50">
                    <navigation-links class="bg-primary text-primary-content transition-all pointer-events-auto link-container-right" :class="{'-translate-y-full opacity-0': !navigationOpen}"/>
                </div>
            </template>
            <template v-else>
                <navigation-links class="link-container-top desktop-navigation"/>
            </template>
        </div>
    </div>
</template>

<style>
    @reference "@/assets/style.css";

    .desktop-navigation .router-link-active {
        @apply relative;

        &::after {
            @apply content-[""] absolute inset-0 border-3 border-transparent border-b-primary transition-all pointer-events-none;
        }

        &:hover::after {
            @apply bottom-0.5;
        }
    }
</style>
