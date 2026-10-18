import {IGridConfiguration, IGridConfigurationManager} from "@v-grid/core";
import {getConfiguration} from "bll/configuration/grid.ts";

export function useGridConfiguration(name: string): IGridConfiguration {
    const manager: IGridConfigurationManager = getConfiguration();
    const config: IGridConfiguration | undefined = manager.getGrid(name);

    if(!config) {
        throw Error(`No grid configuration named "${name}" exists`);
    }

    return config;
}