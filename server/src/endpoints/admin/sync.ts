import {z} from "zod";
import {contentJson, OpenAPIRoute} from "chanfana";
import {AppContext} from "@/models/AppContext";
import {requestSchema} from "@/functions/schemas";
import {IQueryRequest, IQueryResult} from "@v-grid/core";
import {IRepository, RepositoryBase} from "@/repositories/RepositoryBase";
import {StoryDbModel} from "bll/models/story/StoryDbModel";
import {getConfiguration} from "bll/configuration/grid";

export class ReadSync extends OpenAPIRoute {
    schema = {
        request: {
            body: contentJson(requestSchema)
        }
    }

    async handle(c: AppContext) {
        const {body} = await this.getValidatedData<typeof this.schema>();
        const request: IQueryRequest = body as IQueryRequest;

        const repo: IRepository<StoryDbModel> = new RepositoryBase(getConfiguration().getGrid('Sync')!, c.env.profile);
        const results: IQueryResult<StoryDbModel> = await repo.read(request);

        return c.json(results);
    }
}

export class UpdateSync extends OpenAPIRoute {
    schema = {
        request: {
            body: contentJson(z.object({
                id: z.number(),
                key: z.string().min(1).max(50),
                interval: z.number().optional(),
                isActive: z.boolean()
            }))
        }
    }

    async handle(c: AppContext) {
        const {body} = await this.getValidatedData<typeof this.schema>();

        if(body.id === 0) {
            await c.env.profile.prepare(`
                INSERT INTO [Sync]
                ([key], [lastSuccess], [lastAttempt], [error], [interval], [isActive])
                VALUES (?1, NULL, NULL, NULL, ?2, ?3)
            `)
                .bind(body.key, body.interval, body.isActive)
                .run();
        }
        else {
            await c.env.profile.prepare(`
                UPDATE [Sync]
                SET [interval] = ?2, [isActive] = ?3
                WHERE [id] = ?1
            `)
                .bind(body.id, body.interval, body.isActive)
                .run();

            return c.json({id: body.id});
        }
    }
}