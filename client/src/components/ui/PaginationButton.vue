<script setup lang="ts">
    defineProps<{
        label: number | string
        active: boolean
    }>();
</script>

<template>
    <button
        class="button flex justify-center"
        :class="[active ? 'bg-primary text-primary-content': 'hover:bg-primary/20']"
    >
        <span class="ps-px">{{label}}</span>
    </button>
</template>