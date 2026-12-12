<script setup lang="ts">
    import Navigation from "@/components/layout/Navigation.vue";
</script>

<template>
    <div class="grow flex flex-col max-w-180 mx-auto">
        <navigation/>
        <router-view v-slot="{Component}">
            <transition mode="out-in" name="fade">
                <component :is="Component"/>
            </transition>
        </router-view>
    </div>
</template>