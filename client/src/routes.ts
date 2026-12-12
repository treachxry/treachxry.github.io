import {createRouter, createWebHashHistory, RouteRecordRaw} from "vue-router";

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        component: () => import("@/pages/home/Home.vue")
    },
    {
        path: '/',
        component: () => import("@/components/layout/LayoutMain.vue"),
        children: [
            {
                path: 'writing',
                component: () => import("@/pages/writing/Writing.vue")
            },
            {
                path: 'art',
                component: () => import("@/pages/art/Art.vue")
            },
            {
                path: 'coding',
                component: () => import("@/pages/coding/Coding.vue")
            },
            {
                path: 'blog',
                component: () => import("@/pages/blog/Blog.vue")
            }
        ]
    },
    {
        path: '/:pathMatch(.*)*',
        component: () => import("@/components/ui/NotFound.vue")
    }
];

export const router = createRouter({
    history: createWebHashHistory(),
    routes: routes
});