<script setup lang="ts">
    import ErrorBoundary from "@/components/ui/ErrorBoundary.vue";
    import ErrorPanel from "@/components/ui/ErrorPanel.vue";
</script>

<template>
    <error-boundary>
        <transition name="fade">
            <suspense timeout="0">
                <slot/>
                <template #fallback>
                    <slot name="fallback"/>
                </template>
            </suspense>
        </transition>
        <template #error="{error, clearError}">
            <error-panel :error :clear-error/>
        </template>
    </error-boundary>
</template>