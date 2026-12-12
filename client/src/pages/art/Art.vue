<script setup lang="ts">
    import LayoutPages from "@/components/layout/LayoutPages.vue";

    const links = [
        {
            url: 'https://bsky.app/profile/layer.industries',
            name: 'LayerIndustries'
        },
        {
            url: 'https://www.pixiv.net/en/users/24417561',
            name: 'maguro27'
        },
        {
            url: 'https://bsky.app/profile/nopinkdoggo.bsky.social',
            name: 'Geni'
        },
        {
            url: 'https://bsky.app/profile/sleepystephbot.bsky.social',
            name: 'Sleepystephbot'
        },
        {
            url: 'https://bsky.app/profile/tonibabelony.bsky.social',
            name: 'ToniBabelony'
        },
        {
            url: 'https://www.pixiv.net/en/users/109060982',
            name: 'yamakaji_pixiv'
        },
        {
            url: 'https://www.pixiv.net/en/users/17998142',
            name: 'yasaikakiage'
        },
        {
            url: 'https://www.pixiv.net/en/users/38815134',
            name: 'salmon'
        },
    ];
</script>

<template>
    <layout-pages>
        <div>
            <h2 class="section-title">My drawings</h2>
            <div class="section-body">
                <p>Coming soon...</p>
                <p>I've only done tiny bits of digital art so very much a complete beginner. I'll post my stuff here after I improve a bit more. For now, I shall recommend you to check out a few other artists who inspire me:</p>
                <p class="link-container-left grid md:grid-cols-2 justify-start text-primary">
                    <span v-for="link in links">
                        <a :href="link.url" target="_blank" class="nav-link">> {{link.name}}</a>
                    </span>
                </p>
            </div>
        </div>
    </layout-pages>
</template>