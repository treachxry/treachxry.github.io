import {IGridConfiguration} from "@v-grid/core";
import {getConfiguration} from "bll/configuration/grid.ts";

export function useGridConfiguration<TModel extends object>(name: string): IGridConfiguration<TModel> {
    const manager = getConfiguration();
    const config = manager.getGrid<TModel>(name);

    if(!config) {
        throw Error(`No grid configuration named "${name}" exists`);
    }

    return config;
}