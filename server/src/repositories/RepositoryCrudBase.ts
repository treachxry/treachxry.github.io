import {IGridConfiguration, IQueryRequest, IQueryResult} from "@v-grid/core";
import {useSqlBuilder} from "@/composables/useSqlBuilder";

export interface IRepository<TModel> {
    create(model: TModel): Promise<void>
    read(request: IQueryRequest): Promise<IQueryResult<TModel>>
    update(model: TModel): Promise<void>
    remove(request: IQueryRequest): Promise<void>
}

export class RepositoryCrudBase<TModel> implements IRepository<TModel> {
    private readonly config: IGridConfiguration;
    private readonly db: D1Database;

    constructor(config: IGridConfiguration, db: D1Database) {
        this.config = config;
        this.db = db;
    }

    async read(request: IQueryRequest) {
        const total: number = await this.queryReadCount();
        const data: TModel[] = await this.queryReadList(request);

        const results: IQueryResult<TModel> = {
            total: total,
            data: data,
            request: request
        };

        return results;
    }

    async create(model: TModel): Promise<void> {
        throw new Error('Not implemented');
    }

    async update(model: TModel): Promise<void> {
        throw new Error('Not implemented');
    }

    async remove(request: IQueryRequest): Promise<void> {
        await this.queryDelete(request);
    }

    protected async queryReadList(request: IQueryRequest): Promise<TModel[]> {
        const {getSelectExpression, getFromExpression, getWhereExpression, getOrderByExpression, getPageExpression, joinSql} = useSqlBuilder(this.config);

        const {sql, parameters} = joinSql([
            getSelectExpression(),
            getFromExpression(),
            getWhereExpression(request.filters),
            getOrderByExpression(request.sorts),
            getPageExpression(request.page, request.pageSize)
        ]);

        const query = await this.db
            .prepare(sql)
            .bind(...parameters)
            .all<TModel>();

        return query.results;
    }

    protected async queryReadCount(): Promise<number> {
        const {getFromExpression} = useSqlBuilder(this.config);

        const sql = `SELECT COUNT(1) AS [total] ${getFromExpression()}`;

        const query = await this.db
            .prepare(sql)
            .all<{total: number}>();

        return query.results[0].total;
    }

    protected async queryDelete(request: IQueryRequest): Promise<void> {
        const {getFromExpression, getWhereExpression, joinSql} = useSqlBuilder(this.config);

        const {sql, parameters} = joinSql([
            'DELETE',
            getFromExpression(),
            getWhereExpression(request.filters)
        ]);

        const query = await this.db
            .prepare(sql)
            .bind(...parameters)
            .run();
    }
}


