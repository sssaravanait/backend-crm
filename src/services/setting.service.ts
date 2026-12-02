import { SettingRepository } from "../repositories/setting.repository";
import { UpdateSettingInput, SettingResponse } from "../schemas/setting.schema";

export class SettingService {

    constructor(private repository: SettingRepository) {}

    getSettings = async (): Promise<SettingResponse | null> => {
        const settings = await this.repository.getSettings();
        return settings;
    }

    updateSettings = async (settings: UpdateSettingInput): Promise<SettingResponse | null> => {
        const updatedSettings = await this.repository.updateSettings(settings);
        return updatedSettings;
    }
}