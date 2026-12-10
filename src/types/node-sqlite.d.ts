declare module "node:sqlite" {
  export interface SQLiteRunResult {
    changes: number | bigint;
    lastInsertRowid: number | bigint;
  }

  export interface SQLiteStatement {
    run(...params: unknown[]): SQLiteRunResult;
    get(...params: unknown[]): unknown;
    all(...params: unknown[]): unknown[];
  }

  export class DatabaseSync {
    constructor(location: string);
    exec(sql: string): void;
    prepare(sql: string): SQLiteStatement;
    close(): void;
  }
}
