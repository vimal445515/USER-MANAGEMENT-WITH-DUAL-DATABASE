import type { IBaseRepository } from "../interfaces/base.repository.ts";

export abstract class BaseRepository<
  TEntity,
  TCreate,
  TUpdate,
> implements IBaseRepository<TEntity, TCreate, TUpdate> {
  protected abstract model: any;
  async create(user: TCreate): Promise<TEntity> {
    let data = this.model.create({
      data: user,
    });
    return data;
  }

  async findById(id: string): Promise<TEntity | null> {
    let data = this.model.findUnique({
      where: { id },
    });
    return data;
  }

  async update(id: string, data: Partial<TUpdate>): Promise<TEntity> {
    return this.model.update({
      where: { id },
      data,
    });
  }
}
