<script setup lang="ts">
    import {ref} from "vue";
    import {ArrowLeftIcon, MenuIcon} from "@lucide/vue";
    import NavigationLinks from "@/components/layout/NavigationLinks.vue";

    const mediaQuery = window.matchMedia("(width < 720px)");
    const isMobileNavigation = ref(mediaQuery.matches);
    const navigationOpen = ref(false);

    mediaQuery.addEventListener("change", event => {
        isMobileNavigation.value = event.matches;
        navigationOpen.value = false;
    });
</script>

<template>
    <div class="max-w-180 mx-auto sticky top-0 bg-base-200">
        <div class="link-container-top w-full border-b border-primary text-primary relative pt-4 transition-all" :class="{'justify-between py-2!': isMobileNavigation}">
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