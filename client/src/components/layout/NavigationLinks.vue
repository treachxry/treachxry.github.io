<script setup lang="ts">
    import {BookOpenIcon, CodeIcon, NewspaperIcon, PaletteIcon} from "@lucide/vue";
</script>

<template>
    <div>
        <router-link to="/writing" class="nav-link">
            <book-open-icon/>
            <span>My stories</span>
        </router-link>
        <router-link to="/art" class="nav-link">
            <palette-icon/>
            <span>My illustrations</span>
        </router-link>
        <router-link to="/coding" class="nav-link">
            <code-icon/>
            <span>Coding projects</span>
        </router-link>
        <router-link to="/blog" class="nav-link hidden!">
            <newspaper-icon/>
            <span>Blog</span>
        </router-link>
    </div>
</template>