import { Router } from "express";

import { authenticate } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validate.middleware";

import { SettingController } from "../controllers/setting.controller";
import { MongoSettingRepository } from "../repositories/setting.repository";
import { SettingService } from "../services/setting.service";
import { updateSettingSchema } from "../schemas/setting.schema";

export const settingRouter = (
    service: SettingService = new SettingService(new MongoSettingRepository())
): Router => {

    const router = Router();
    const controller = new SettingController(service);

    router.use(authenticate);

    router.get("/", controller.getSettings);
    router.post("/", validate(updateSettingSchema), controller.updateSettings);

    return router;
};
