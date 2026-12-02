import { Types, Schema, model } from "mongoose";

export interface SettingAttributes {
    _id: Types.ObjectId;
    site_name: string;
    contact_email: string;
}

export type SettingRecord = SettingAttributes;

const settingSchema = new Schema<SettingRecord>(
    { 
        site_name: { type: String, required: true, trim: true, maxlength: 100 },
        contact_email: { type: String, required: true, trim: true }
    }
);

export const SettingModel = model<SettingRecord>("Setting", settingSchema);