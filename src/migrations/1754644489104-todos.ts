import { MigrationInterface, QueryRunner } from "typeorm";

export class Todos1754644489104 implements MigrationInterface {
    name = 'Todos1754644489104'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "todo" ("todo_id" SERIAL NOT NULL, "todo_name" character varying(500) NOT NULL, "todo_description" character varying(500) NOT NULL, "isCompleted" boolean NOT NULL, "priority" character varying(25) NOT NULL, CONSTRAINT "PK_180c2378dde266c191bd4ea61a0" PRIMARY KEY ("todo_id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "todo"`);
    }

}
