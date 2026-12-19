import {FilterType, IFilter, IGridConfiguration, ISort, SortDirection} from "@v-grid/core";

export interface SqlWithParameters {
    sql: string
    parameters: string[]
}

export function useSqlBuilder(config: IGridConfiguration) {
    function getSelectExpression(): SqlWithParameters {
        const columns = config.columns.map(c => `[${c.key}]`);

        return {
            sql: `SELECT ${columns.join(', ')}`,
            parameters: []
        };
    }

    function getFromExpression(): SqlWithParameters {
        return {
            sql: `FROM [${config.name}]`,
            parameters: []
        };
    }

    function getOrderByExpression(sorts: ISort[]): SqlWithParameters {
        if(!Array.isArray(sorts)) {
            sorts = [];
        }

        const parts = sorts.map(s => {
            const direction = s.direction === SortDirection.Ascending ? '' : ' DESC';
            const matchedColumn = config.columns.find(c => c.key === s.name);

            if(!matchedColumn) {
                return;
            }

            return `[${matchedColumn.key}]${direction}`
        }).filter(s => s);

        const sql = parts.length === 0 ? '' : `ORDER BY ${parts.join(', ')}`

        return {
            sql: sql,
            parameters: []
        };
    }

    function getWhereExpression(filters: IFilter[]): SqlWithParameters {
        if(!Array.isArray(filters) || filters.length === 0) {
            return {
                sql: '',
                parameters: []
            };
        }

        const parameters: string[] = [];

        const parts = filters.map(f => {
            const type = getFilterTypeExpression(f.type);
            const value = String(f.value);
            const matchedColumn = config.columns.find(c => c.key === f.name);

            if(!type || !value || !matchedColumn) {
                return;
            }

            parameters.push(value);

            return `([${matchedColumn.key}] ${type} ?${parameters.length})`
        }).filter(f => f);

        const sql = parts.length === 0 ? '' : `WHERE ${parts.join(' AND ')}`;

        return {
            sql,
            parameters
        };
    }

    function getPageExpression(page: number, pageSize: number): SqlWithParameters {
        const integerLimit: number = Math.pow(2, 31) - 1;
        const offset: number = Number((page - 1) * pageSize);
        const limit: number = Number(pageSize);

        const include: boolean =
            (limit > 0 && limit < integerLimit && Number.isInteger(limit)) &&
            (offset < integerLimit && Number.isInteger(offset))

        const sql = include ? `LIMIT ${limit} OFFSET ${offset}` : '';

        return {
            sql: sql,
            parameters: []
        };
    }

    function getFilterTypeExpression(type: FilterType): string | undefined {
        switch(type) {
            case FilterType.Equal: return '=';
            case FilterType.NotEqual: return '!=';
            case FilterType.LessThan: return '<';
            case FilterType.LessOrEqual: return '<=';
            case FilterType.GreaterThan: return '>';
            case FilterType.GreaterOrEqual: return '>=';
            default: return;
        }
    }

    function joinSql(parts: (string | SqlWithParameters)[]): SqlWithParameters {
        const sql: string = parts.map(x => typeof x === 'string' ? x : x.sql).filter(x => x && x.length > 0).join('\n');
        const parameters: string[] = [];

        parts.forEach(p => {
            if(typeof p === 'string') {
                return;
            }

            parameters.push(...p.parameters);
        });

        return {
            sql,
            parameters
        };
    }

    return {
        getSelectExpression,
        getFromExpression,
        getOrderByExpression,
        getWhereExpression,
        getPageExpression,
        joinSql
    };
}