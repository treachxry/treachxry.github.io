import {requireAuth} from "@/functions/middleware";
import {useRouter} from "@/composables/useRouter";
import {Lore} from "@/endpoints/lore";
import {Stories} from "@/endpoints/stories";
import {Login} from "@/endpoints/auth/login";
import {Logout} from "@/endpoints/auth/logout";
import {Me} from "@/endpoints/admin/me";
import {ReadSync, UpdateSync} from "@/endpoints/admin/sync";
import {DeleteLore, ReadLore, CreateLore, UpdateLore} from "@/endpoints/admin/lore";
import {DeleteStory, ReadStories, UpdateStory} from "@/endpoints/admin/story";
import {DeleteTag, ReadTags, CreateOrUpdateTag} from "@/endpoints/admin/tags";

const app = createApp();

app.route('/admin', createAdminRouter());
app.route('/auth', createAuthRouter());

export default app;

function createApp() {
    const router = useRouter({
        docs_url: '/',
        base: '/api'
    });

    router
        .get('lore', Lore)
        .get('stories', Stories);

    router.get('ddd', (c: AppContext) => {

    })

    return router;
}

function createAdminRouter() {
    const router = useRouter();

    router.use('*', requireAuth);

    router
        .get('/me', Me)

        .post('/sync/read-all', ReadSync)
        .post('/sync/create-or-update', UpdateSync)

        .post('/lore/read-all', ReadLore)
        .post('/lore/create', CreateLore)
        .post('/lore/update', UpdateLore)
        .post('/lore/delete', DeleteLore)

        .post('/story/read-all', ReadStories)
        .post('/story/update', UpdateStory)
        .post('/story/delete', DeleteStory)

        .post('/tag/read-all', ReadTags)
        .post('/tag/create-or-update', CreateOrUpdateTag)
        .post('/tag/delete', DeleteTag)

    return router;
}

function createAuthRouter() {
    const router = useRouter();

    router
        .post('/login', Login)
        .post('/logout', Logout)

    return router;
}