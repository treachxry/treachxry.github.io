<script setup lang="ts">
    defineProps<{
        error: Error
        clearError: () => void
    }>();
</script>

<template>
    <div class="flex flex-col items-start gap-2 bg-red-400/10 p-2 border-red-500 border">
        <p class="text-red-500">
            <span class="underline font-semibold">An unexpected error has occurred</span>
            <span v-if="error.message">: {{ error.message }}</span>
        </p>

        <button @click="clearError" class="button">
            Retry
        </button>
    </div>
</template>