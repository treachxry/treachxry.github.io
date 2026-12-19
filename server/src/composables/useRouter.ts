import {Hono} from "hono";
import {cors} from "hono/cors";
import {fromHono, HonoOpenAPIRouterType, RouterOptions} from "chanfana";

export function useRouter(options?: RouterOptions): HonoOpenAPIRouterType<AppBindings> {
    const app: Hono<AppBindings> = new Hono();
    const router: HonoOpenAPIRouterType<AppBindings> = fromHono(app, options);

    router.use('*', cors({
        origin: ['http://localhost:5173', 'https://treachxry.github.io'],
        allowMethods: ['GET', 'POST', 'OPTIONS'],
        credentials: true
    }));

    return router;
}