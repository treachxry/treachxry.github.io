import {TrackBearResponse, useTrackBearApi} from "@/composables/useTrackBearApi";
import {OpenAPIRoute} from "chanfana";
import {StoryDbModel} from "bll/models/story/StoryDbModel";
import {StoryData} from "bll/models/story/StoryData";
import {StoryViewModel} from "bll/models/story/StoryViewModel";
import {SyncRepository} from "@/repositories/SyncRepository";

export class Stories extends OpenAPIRoute {
    async handle(c: AppContext): Promise<StoryViewModel[]> {
        const syncResult: Promise<boolean> = this.syncWhenExpired(c);

        c.executionCtx.waitUntil(syncResult);

        const results: StoryViewModel[] = await this.readAll(c);

        return c.json(results);
    }

    private async readAll(c: AppContext): Promise<StoryViewModel[]> {
        const query = await c.env.profile.prepare(`
            SELECT
                S.*,
                (
                    SELECT json_group_array(T.[Name]) 
                    FROM [Tag4Story] TS
                    JOIN [Tag] T ON T.[ID] = TS.[TagID]
                    WHERE TS.[StoryID] = S.[ID]
                ) AS [tags]
            FROM [Story] S
            WHERE S.[isActive] = 1 AND S.[phase] != 'finished'
        `).all<any>();

        return query.results.map((m: any) => ({
            ...m as StoryDbModel,
            tags: JSON.parse(m.tags) ?? []
        }));
    }

    private async syncWhenExpired(c: AppContext): Promise<boolean> {
        const syncKey = 'Story';
        const syncRepository = new SyncRepository(c.env.profile);

        const syncModel = await syncRepository.getByKey(syncKey);

        if(syncModel && !syncModel.isActive) {
            return false;
        }

        const now: number = Math.round(Date.now() / 1000);

        const elapsed: number = now - (syncModel?.lastSuccess ?? 0);
        const shouldSync: boolean = elapsed >= c.env.SYNC_INTERVAL_SECONDS || elapsed < 0;

        if(!shouldSync) {
            return false;
        }

        let error: string | null = null;

        try {
            await this.syncStories(c);
        }
        catch (e: any) {
            error = e?.message ?? 'Unknown error';
        }

        await syncRepository.updateByKey(syncKey, now, error);

        return error === null;
    }

    private async syncStories(c: AppContext): Promise<void> {
        const {sendRequest} = useTrackBearApi(c.env.TRACKBEAR_API_KEY);

        const response: TrackBearResponse<StoryData[]> = await sendRequest<StoryData[]>('/project');

        if(!response.data) {
            throw new Error(`${response.error?.code ?? 0} - ${response.error?.message ?? 'Unknown error'}`);
        }

        const stories: Partial<StoryDbModel>[] = response.data
            .filter(story => story.displayOnProfile)
            .map(data => ({
                ...data,
                wordCount: Number(data.totals['word']) ?? 0,
                lastUpdated: new Date(data.lastUpdated ?? 0).getTime(),
                tbID: data.id,
                summary: data.description
            }));

        const statement = c.env.profile.prepare(`
        INSERT OR REPLACE INTO [Story] (
            [tbID],
            [title],
            [summary], 
            [phase], 
            [wordCount], 
            [lastUpdated]
        ) VALUES (?1, ?2, ?3, ?4, ?5, ?6)
        ON CONFLICT DO UPDATE SET
            [tbID] = ?1,
            [title] = ?2,
            [summary] = ?3,
            [phase] = ?4,
            [wordCount] = ?5,
            [lastUpdated] = ?6
    `);

        await c.env.profile.batch(stories.map(s => {
            return statement.bind(
                s.tbID,
                s.title,
                s.summary,
                s.phase,
                s.wordCount,
                s.lastUpdated
            );
        }));
    }
}
