import { SettingResponse, UpdateSettingInput } from "../schemas/setting.schema";
import { SettingModel } from "../models/setting.model";

export interface SettingRepository {
    getSettings(): Promise<SettingResponse | null>;
    updateSettings(settings: Partial<UpdateSettingInput>): Promise<SettingResponse | null>;
}

export class MongoSettingRepository implements SettingRepository {
    async getSettings(): Promise<SettingResponse | null> {
        return SettingModel.findOne().lean<SettingResponse>().exec();
    }

    async updateSettings(settings: Partial<UpdateSettingInput>): Promise<SettingResponse | null> {
        return SettingModel.findOneAndUpdate(
            {},
            { $set: settings },
            { new: true, upsert: true, runValidators: true }
        )
            .lean<SettingResponse>()
            .exec();
    }
}