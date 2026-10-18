<script setup lang="ts">
</script>

<template>
    <div class="grid gap-4">
        <div class="card">
            <h2 class="section-title">Manage site data</h2>
            <div class="action-grid flex gap-2">
                <router-link to="/admin/stories" class="link">Stories</router-link>
                <router-link to="/admin/lore" class="link">Lore</router-link>
                <router-link to="/admin/tags" class="link">Tags</router-link>
                <router-link to="/admin/sync" class="link">Sync</router-link>
            </div>
        </div>
        <slot/>
    </div>
</template>