import { Request, Response } from "express";
import { SettingService } from "../services/setting.service";
import { sendSuccess } from "../utils/api-response";

export class SettingController {

    constructor(private service: SettingService) {}

    processSettingsResponse = (res: Response, settings: any): void => {
        if (!settings) {
            sendSuccess(res, { site_name: "", contact_email: "" }, 200);
            return;
        }
        sendSuccess(res, { site_name: settings.site_name, contact_email: settings.contact_email }, 200);
    }

    getSettings = async (req: Request, res: Response): Promise<void> => {
        const settings = await this.service.getSettings();
        this.processSettingsResponse(res, settings);
        return;
    }

    updateSettings = async (req: Request, res: Response): Promise<void> => {
        const settings = await this.service.updateSettings(req.body);
        this.processSettingsResponse(res, settings);
        return;
    }

}