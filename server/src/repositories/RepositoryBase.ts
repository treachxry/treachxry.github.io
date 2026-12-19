export class RepositoryBase {
    protected readonly db: D1Database;

    constructor(db: D1Database) {
        this.db = db;
    }
}