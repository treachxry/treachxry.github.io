<script setup lang="ts">
    import {Project} from "@/models/Project.ts";

    defineProps<{
        project: Project
    }>();
</script>

<template>
    <div>
        <div class="text-xl mb-2">{{project.title}}</div>
        <div>{{project.description}}</div>
        <div class="flex gap-1.5 justify-between flex-row items-start xs:items-center link-container-left text-primary">
            <a v-if="project.liveUrl" class="nav-link p-0!" target="_blank" :href="project.liveUrl">Live website ></a>
            <a v-if="project.sourceUrl" class="nav-link p-0!" target="_blank" :href="project.sourceUrl">Source code ></a>
        </div>
    </div>
</template>