import { Request, Response } from "express";
import { ApiError } from "../../lib/apiError";
import { smsService } from "./sms.service";
import type { ConvertRawSmsInput, IngestSmsBatchInput, IngestSmsInput } from "./sms.schemas";

export const smsController = {
  async ingest(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const result = await smsService.ingest(req.user.id, req.body as IngestSmsInput);
    res.status(result.transaction ? 201 : 202).json(result);
  },

  async ingestBatch(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const { messages } = req.body as IngestSmsBatchInput;
    const results = await smsService.ingestBatch(req.user.id, messages);
    res.status(200).json({ results });
  },

  async unrecognized(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const items = await smsService.unrecognized(req.user.id);
    res.status(200).json({ items });
  },

  async convert(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const transaction = await smsService.convert(req.user.id, req.params.rawSmsId, req.body as ConvertRawSmsInput);
    res.status(201).json({ transaction });
  },
};
