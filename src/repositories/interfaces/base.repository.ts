export interface IBaseRepository<TEntity,TCreate,TUpdate>{
    create(user:TCreate):Promise<TEntity>;

        findById(id:string):Promise<TEntity|null>;
        update(id:string,data:Partial<TUpdate>):Promise<TEntity>;
}