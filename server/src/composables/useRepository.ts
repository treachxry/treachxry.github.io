import {IQueryRequest, IQueryResult} from "@v-grid/core";
import {getConfiguration} from "bll/configuration/grid";
import {getCountRequestSql, getReadRequestSql} from "@/functions/request";

export interface IRepository<TModel> {
    read(request: IQueryRequest): Promise<IQueryResult<TModel>>
}

export function useRepository<TModel>(name: string, db: D1Database): IRepository<TModel> {
    async function read(request: IQueryRequest) {
        const configuration = getConfiguration();
        const grid = configuration.getGrid(name);

        if(!grid) {
            throw new Error(`No configuration named '${name}' exists`);
        }

        const {sql, parameters} = getReadRequestSql(grid, request);
        const countSql = getCountRequestSql(grid);

        console.log(sql, parameters)

        const dataQuery = await db
            .prepare(sql)
            .bind(...parameters)
            .all<TModel>();

        const countQuery = await db
            .prepare(countSql)
            .all<{total: number}>();

        const results: IQueryResult<TModel> = {
            data: dataQuery.results,
            total: countQuery.results[0].total,
            request: request
        };

        return results;
    }

    return {
        read
    };
}