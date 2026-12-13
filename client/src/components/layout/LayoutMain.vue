<script setup lang="ts">
    import Navigation from "@/components/layout/Navigation.vue";
</script>

<template>
    <div class="grow">
        <navigation/>
        <router-view v-slot="{Component}">
            <transition mode="out-in" name="fade">
                <keep-alive>
                    <component :is="Component"/>
                </keep-alive>
            </transition>
        </router-view>
    </div>
</template>