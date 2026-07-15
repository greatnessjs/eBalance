import { Request, Response } from "express";
import { ApiError } from "../../lib/apiError";
import { transactionsService } from "./transactions.service";
import type {
  CreateTransactionInput,
  ListTransactionsQuery,
  UpdateTransactionInput,
} from "./transactions.schemas";

export const transactionsController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const result = await transactionsService.list(req.user.id, req.query as unknown as ListTransactionsQuery);
    res.status(200).json(result);
  },

  async get(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const transaction = await transactionsService.get(req.user.id, req.params.id);
    res.status(200).json({ transaction });
  },

  async create(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const transaction = await transactionsService.create(req.user.id, req.body as CreateTransactionInput);
    res.status(201).json({ transaction });
  },

  async update(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const transaction = await transactionsService.update(
      req.user.id,
      req.params.id,
      req.body as UpdateTransactionInput
    );
    res.status(200).json({ transaction });
  },

  async remove(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    await transactionsService.remove(req.user.id, req.params.id);
    res.status(204).send();
  },
};
