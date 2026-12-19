import {SyncDbModel} from "bll/models/sync/SyncDbModel";
import {RepositoryBase} from "@/repositories/RepositoryBase";

export class SyncRepository extends RepositoryBase {
    constructor(db: D1Database) {
        super(db);
    }

    async getByKey(key: string): Promise<SyncDbModel | null> {
        const row = await this.db.prepare(`
                SELECT *
                FROM [Sync]
                WHERE [key] = ?
            `)
            .bind(key)
            .first();

        return row as unknown as (SyncDbModel | null);
    }

    async updateByKey(key: string, timestamp: number, error: null | string): Promise<void> {
        const success: boolean = error === null;

        if(success) {
            await this.db.prepare(`
                    INSERT INTO [Sync] ([key], [lastSuccess], [lastAttempt], [error]) VALUES (?1, ?2, ?2, ?3)
                    ON CONFLICT DO UPDATE SET [lastSuccess] = ?2, [lastAttempt] = ?2, [error] = ?3
                `)
                .bind(key, timestamp, error)
                .run();
        }
        else {
            await this.db.prepare(`
                    INSERT INTO [Sync] ([key], [lastAttempt], [error]) VALUES (?1, ?2, ?3)
                    ON CONFLICT DO UPDATE SET [lastAttempt] = ?2, [error] = ?3
                `)
                .bind(key, timestamp, error)
                .run();
        }
    }
}