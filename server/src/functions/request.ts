import {FilterType, IFilter, IGridConfiguration, IQueryRequest, ISort, SortDirection} from "@v-grid/core";

export function getReadRequestSql(config: IGridConfiguration, request: IQueryRequest): {sql: string, parameters: string[]} {
    const integerLimit: number = Math.pow(2, 31) - 1;
    const parameters: string[] = [];

    const parts = [
        `SELECT ${config.columns.map(c => `[${c.key}]`).join(', ')}`,
        `FROM [${config.name}]`,
        getWhereExpression(config, request.filters),
        getOrderByExpression(config, request.sorts),
        getPageExpression(request.page, request.pageSize)
    ];

    const sql = parts.filter(x => x && x.length > 0).join('\n');

    return {
        sql,
        parameters
    };

    function getPageExpression(page: number, pageSize: number): string | undefined {
        const offset: number = Number((page - 1) * pageSize);
        const limit: number = Number(pageSize);

        const include: boolean =
            (limit > 0 && limit < integerLimit && Number.isInteger(limit)) &&
            (offset < integerLimit && Number.isInteger(offset))

        if(include) {
            return `LIMIT ${limit} OFFSET ${offset}`;
        }
    }

    function getOrderByExpression(config: IGridConfiguration, sorts: ISort[]): string | undefined {
        if(!Array.isArray(sorts) || sorts.length === 0) {
            return;
        }

        const parts = sorts.map(s => {
            const direction = s.direction === SortDirection.Ascending ? '' : ' DESC';
            const matchedColumn = config.columns.find(c => c.key === s.name);

            if(!matchedColumn) {
                return;
            }

            return `[${matchedColumn.key}]${direction}`
        }).filter(s => s);

        if(parts.length === 0) {
            return;
        }

        return `ORDER BY ${parts.join(', ')}`;
    }

    function getWhereExpression(config: IGridConfiguration, filters: IFilter[]): string | undefined {
        if(!Array.isArray(filters) || filters.length === 0) {
            return;
        }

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

        if(parts.length === 0) {
            return;
        }

        return `WHERE ${parts.join(' AND ')}`;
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
}

export function getCountRequestSql(config: IGridConfiguration): string {
    return `SELECT COUNT(1) AS [total] FROM [${config.name}]`;
}