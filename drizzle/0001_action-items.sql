ALTER TABLE "meetings" ADD COLUMN "action_items" jsonb;--> statement-breakpoint
ALTER TABLE "meetings" ADD COLUMN "decisions" jsonb;--> statement-breakpoint
ALTER TABLE "meetings" ADD COLUMN "follow_up_email" text;