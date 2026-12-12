import {z} from "zod";
import {contentJson, OpenAPIRoute} from "chanfana";
import {AppContext} from "@/models/AppContext";
import {IQueryRequest, IQueryResult} from "@v-grid/core";
import {IRepository, RepositoryBase} from "@/repositories/RepositoryBase";
import {StoryDbModel} from "bll/models/story/StoryDbModel";
import {requestSchema} from "@/functions/schemas";
import {getConfiguration} from "bll/configuration/grid";

export class ReadLore extends OpenAPIRoute {
    schema = {
        request: {
            body: contentJson(requestSchema)
        }
    }

    async handle(c: AppContext) {
        const {body} = await this.getValidatedData<typeof this.schema>();
        const request: IQueryRequest = body as IQueryRequest;

        const repo: IRepository<StoryDbModel> = new RepositoryBase(getConfiguration().getGrid('Lore')!, c.env.profile);
        const results: IQueryResult<StoryDbModel> = await repo.read(request);

        return c.json(results);
    }
}

export class CreateLore extends OpenAPIRoute {
    schema = {
        request: {
            body: contentJson(z.object({
                id: z.number(),
                key: z.string().min(1).max(100),
                name: z.string().min(1).max(100),
                type: z.string().min(1).max(100),
                iconUrl: z.string().max(200).nullable(),
                content: z.string().max(50000),
                isActive: z.boolean()
            }))
        }
    }

    async handle(c: AppContext) {
        const {body} = await this.getValidatedData<typeof this.schema>();

        const id = await c.env.profile.prepare(`
            INSERT INTO [Lore] ([key], [name], [type], [iconUrl], [content], [isActive])
            VALUES (?1, ?2, ?3, ?4, ?5, ?6)
        `)
            .bind(body.key, body.name, body.type, body.iconUrl, body.content, body.isActive)
            .first<number>();

        body.id = id ?? 0;

        return c.json({});
    }
}

export class UpdateLore extends OpenAPIRoute {
    schema = {
        request: {
            body: contentJson(z.array(z.object({
                id: z.number(),
                key: z.string().min(1).max(100),
                name: z.string().min(1).max(100),
                type: z.string().min(1).max(100),
                iconUrl: z.string().max(200).nullable(),
                content: z.string().max(50000),
                isActive: z.boolean()
            })))
        }
    }

    async handle(c: AppContext) {
        const {body} = await this.getValidatedData<typeof this.schema>();

        const statement = c.env.profile.prepare(`
            UPDATE [Lore]
            SET [key] = ?2, [name] = ?3, [type] = ?4, [iconUrl] = ?5, [content] = ?6, [isActive] = ?7
            WHERE [id] = ?1
        `)

        await c.env.profile.batch(body.map(m => {
            return statement.bind(m.id, m.key, m.name, m.type, m.iconUrl, m.content, m.isActive)
        }));

        return c.json({});
    }
}

export class DeleteLore extends OpenAPIRoute {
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
            DELETE FROM [Lore]
            WHERE [id] = ?1
        `)
            .bind(body.id)
            .run();

        return c.json({id: body.id});
    }
}