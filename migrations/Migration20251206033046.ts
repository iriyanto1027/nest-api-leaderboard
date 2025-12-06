import { Migration } from '@mikro-orm/migrations';

export class Migration20251206033046 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table "users" ("id" uuid not null, "name" varchar(255) not null, "email" varchar(255) not null, "password" varchar(255) not null, "role" varchar(255) not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), constraint "users_pkey" primary key ("id"));`);
    this.addSql(`alter table "users" add constraint "users_email_unique" unique ("email");`);

    this.addSql(`create table "leaderboards" ("id" uuid not null, "user_id" uuid not null, "score" int not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), constraint "leaderboards_pkey" primary key ("id"));`);

    this.addSql(`alter table "leaderboards" add constraint "leaderboards_user_id_foreign" foreign key ("user_id") references "users" ("id") on update cascade;`);
  }

}
