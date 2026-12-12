import {z} from "zod";
import {contentJson, OpenAPIRoute} from "chanfana";
import {AppContext} from "@/models/AppContext";
import {requestSchema} from "@/functions/schemas";
import {IQueryRequest, IQueryResult} from "@v-grid/core";
import {IRepository, RepositoryBase} from "@/repositories/RepositoryBase";
import {StoryDbModel} from "bll/models/story/StoryDbModel";
import {getConfiguration} from "bll/configuration/grid";

export class ReadTags extends OpenAPIRoute {
    schema = {
        request: {
            body: contentJson(requestSchema)
        }
    }

    async handle(c: AppContext) {
        const {body} = await this.getValidatedData<typeof this.schema>();
        const request: IQueryRequest = body as IQueryRequest;

        const repo: IRepository<StoryDbModel> = new RepositoryBase(getConfiguration().getGrid('Tag')!, c.env.profile);
        const results: IQueryResult<StoryDbModel> = await repo.read(request);

        return c.json(results);
    }
}

export class CreateOrUpdateTag extends OpenAPIRoute {
    schema = {
        request: {
            body: contentJson(z.object({
                id: z.number(),
                name: z.string().min(1).max(100)
            }))
        }
    }

    async handle(c: AppContext) {
        const {body} = await this.getValidatedData<typeof this.schema>();

        if(body.id === 0) {
            const id = await c.env.profile.prepare(`
                INSERT INTO [Tag] ([name])
                VALUES (?1)
            `)
                .bind(body.name)
                .first<number>();

            body.id = id ?? 0;
        }
        else {
            await c.env.profile.prepare(`
                UPDATE [Tag]
                SET [name] = ?2
                WHERE [id] = ?1
            `)
                .bind(body.id, body.name)
                .run();
        }

        return c.json({id: body.id});
    }
}

export class DeleteTag extends OpenAPIRoute {
    schema = {
        request: {
            body: contentJson(z.object({
                id: z.number()
            }))
        }
    }

    async handle(c: AppContext) {
        const {body} = await this.getValidatedData<typeof this.schema>();

        await c.env.profile.prepare(`
            DELETE FROM [Tag]
            WHERE [id] = ?1
        `)
            .bind(body.id)
            .run();

        return c.json({id: body.id});
    }
}