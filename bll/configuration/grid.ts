import {IGridConfigurationManager, GridConfigurationManager} from "@v-grid/core";
import {TagDbModel} from "../models/tag/TagDbModel";
import {LoreDbModel} from "../models/lore/LoreDbModel";
import {StoryDbModel} from "../models/story/StoryDbModel";
import {SyncDbModel} from "../models/sync/SyncDbModel";

let grid: IGridConfigurationManager | undefined;

export function getConfiguration(): IGridConfigurationManager {
    if (grid === undefined) {
        grid = new GridConfigurationManager();
        initConfiguration(grid);
    }

    return grid;
}

function initConfiguration(config: IGridConfigurationManager): void {
    config.addGrid<TagDbModel>('Tag', grid => {
        grid.column(m => m.id).title('ID').visible(false);
        grid.column(m => m.name).title('Name');
    });

    config.addGrid<LoreDbModel>('Lore', grid => {
        grid.column(m => m.id).title('ID').visible(false);
        grid.column(m => m.key).title('Key');
        grid.column(m => m.type).title('Type');
        grid.column(m => m.name).title('Name');
        grid.column(m => m.iconUrl).title('Icon URL');
        grid.column(m => m.content).title('Content').template('CellTextbox');
        grid.column(m => m.isActive).title('Public').template('CellBoolean');
    });

    config.addGrid<StoryDbModel>('Story', grid => {
        grid.column(m => m.id).title('ID').visible(false);
        grid.column(m => m.tbID).title('TrackBear ID').visible(false);
        grid.column(m => m.title).title('Title').editable(false);
        grid.column(m => m.summary).title('Summary').editable(false).template('CellTextbox');
        grid.column(m => m.phase).title('Phase').editable(false);
        grid.column(m => m.wordCount).title('Word count').editable(false);
        grid.column(m => m.lastUpdated).title('Last updated').editable(false).template('CellNumber');
        grid.column(m => m.url).title('Url');
        grid.column(m => m.isActive).title('Public').template('CellBoolean');
    });

    config.addGrid<SyncDbModel>('Sync', grid => {
        grid.column(m => m.id).title('ID').visible(false);
        grid.column(m => m.key).title('Name').editable(false);
        grid.column(m => m.lastSuccess).title('Last synced').editable(false);
        grid.column(m => m.lastAttempt).title('Last attempt').editable(false);
        grid.column(m => m.error).title('Error').editable(false);
        grid.column(m => m.interval).title('Interval (s)');
        grid.column(m => m.isActive).title('Active');
    });
}