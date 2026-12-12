<script lang="ts" setup>
    import NavigationLinks from "@/components/layout/NavigationLinks.vue";
    import HomeHeader from "@/pages/home/HomeHeader.vue";
    import HomeLinks from "@/pages/home/HomeLinks.vue";
</script>

<template>
    <div class="grow flex flex-col max-w-180 mx-auto">
        <div class="xs:p-4 sm:p-8 h-full grow flex flex-col justify-center transition-all">
            <home-header/>
            <div class="flex flex-col sm:flex-row gap-4 justify-between my-4 mx-1 text-lg">
                <home-links class="link-container-left text-primary"/>
                <hr class="text-primary/30 mx-4"/>
                <navigation-links class="link-container-left sm:link-container-right text-primary"/>
            </div>
        </div>
    </div>
</template>