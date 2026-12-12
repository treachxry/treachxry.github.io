import {z} from "zod";
import {contentJson, OpenAPIRoute} from "chanfana";
import {AppContext} from "@/models/AppContext";
import {StoryDbModel} from "bll/models/story/StoryDbModel";
import {IQueryRequest, IQueryResult} from "@v-grid/core";
import {IRepository, RepositoryBase} from "@/repositories/RepositoryBase";
import {requestSchema} from "@/functions/schemas";
import {getConfiguration} from "bll/configuration/grid";

export class ReadStories extends OpenAPIRoute {
    schema = {
        request: {
            body: contentJson(requestSchema)
        }
    }

    async handle(c: AppContext) {
        const {body} = await this.getValidatedData<typeof this.schema>();
        const request: IQueryRequest = body as IQueryRequest;

        const repo: IRepository<StoryDbModel> = new RepositoryBase(getConfiguration().getGrid('Story')!, c.env.profile);
        const results: IQueryResult<StoryDbModel> = await repo.read(request);

        return c.json(results);
    }
}

export class UpdateStory extends OpenAPIRoute {
    schema = {
        request: {
            body: contentJson(z.array(z.object({
                id: z.number().positive(),
                url: z.string().max(200).nullable(),
                isActive: z.boolean()
            })))
        }
    }

    async handle(c: AppContext) {
        const {body} = await this.getValidatedData<typeof this.schema>();

        const statement = c.env.profile.prepare(`
            UPDATE [Story]
            SET [url] = ?2, [isActive] = ?3
            WHERE [id] = ?1
        `)

        await c.env.profile.batch(body.map(m => {
            return statement.bind(m.id, m.url, m.isActive)
        }));

        return c.json({});
    }
}

export class DeleteStory extends OpenAPIRoute {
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
            DELETE FROM [Story]
            WHERE [id] = ?1
        `)
            .bind(body.id)
            .run();

        return c.json({id: body.id});
    }
}