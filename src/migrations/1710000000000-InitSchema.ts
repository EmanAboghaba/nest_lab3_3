import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1710000000000 implements MigrationInterface {
    name = 'InitSchema1710000000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "users" (
                "id" SERIAL PRIMARY KEY,
                "username" VARCHAR NOT NULL UNIQUE,
                "email" VARCHAR NOT NULL UNIQUE,
                "password" VARCHAR NOT NULL
            );
        `);

        await queryRunner.query(`
            CREATE TABLE "products" (
                "id" SERIAL PRIMARY KEY,
                "name" VARCHAR NOT NULL,
                "price" DECIMAL NOT NULL
            );
        `);

        await queryRunner.query(`
            CREATE TYPE "payment_method_enum" AS ENUM ('Cash', 'Visa');
        `);

        await queryRunner.query(`
            CREATE TABLE "orders" (
                "id" SERIAL PRIMARY KEY,
                "amount" DECIMAL NOT NULL,
                "longitude" DECIMAL NOT NULL,
                "latitude" DECIMAL NOT NULL,
                "paymentMethod" "payment_method_enum" NOT NULL,
                "clientId" INTEGER,
                CONSTRAINT "FK_client" FOREIGN KEY ("clientId") REFERENCES "users"("id") ON DELETE SET NULL
            );
        `);

        await queryRunner.query(`
            CREATE TABLE "orders_products_products" (
                "ordersId" INTEGER NOT NULL,
                "productsId" INTEGER NOT NULL,
                PRIMARY KEY ("ordersId", "productsId"),
                CONSTRAINT "FK_order" FOREIGN KEY ("ordersId") REFERENCES "orders"("id") ON DELETE CASCADE,
                CONSTRAINT "FK_product" FOREIGN KEY ("productsId") REFERENCES "products"("id") ON DELETE CASCADE
            );
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "orders_products_products"`);
        await queryRunner.query(`DROP TABLE "orders"`);
        await queryRunner.query(`DROP TYPE "payment_method_enum"`);
        await queryRunner.query(`DROP TABLE "products"`);
        await queryRunner.query(`DROP TABLE "users"`);
    }
}
