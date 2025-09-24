-- Initial schema for flight deals tracker
CREATE TABLE "airports" (
	"iata_code" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"municipality_name" text NOT NULL,
	"iso_country" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "countries" (
	"iso_code" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "currencies" (
	"code" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "destination_images" (
	"id" serial PRIMARY KEY NOT NULL,
	"municipality_name" text NOT NULL,
	"iso_country" text NOT NULL,
	"url" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"unsplash_id" text,
	"photographer" text,
	"photographer_url" text
);
--> statement-breakpoint
CREATE TABLE "flight_tracker_results" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tracker_id" uuid NOT NULL,
	"kiwi_id" text NOT NULL,
	"fly_from" text NOT NULL,
	"fly_to" text NOT NULL,
	"local_outbound_start_date" timestamp with time zone NOT NULL,
	"local_outbound_end_date" timestamp with time zone NOT NULL,
	"local_return_start_date" timestamp with time zone NOT NULL,
	"local_return_end_date" timestamp with time zone NOT NULL,
	"price" integer NOT NULL,
	"currency" text NOT NULL,
	"layovers" integer NOT NULL,
	"company" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"sent_alert_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "flight_trackers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"fly_from" text NOT NULL,
	"fly_to" text NOT NULL,
	"start_date" timestamp with time zone NOT NULL,
	"end_date" timestamp with time zone NOT NULL,
	"price" integer NOT NULL,
	"currency" text NOT NULL,
	"trip_type_id" integer NOT NULL,
	"layovers" integer NOT NULL,
	"company_id" integer,
	"adults" integer NOT NULL,
	"children" integer NOT NULL,
	"ticket_class_code" text NOT NULL,
	"expired_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "memberships" (
	"id" integer PRIMARY KEY NOT NULL,
	"membership" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "municipalities" (
	"name" text NOT NULL,
	"iso_country" text NOT NULL,
	CONSTRAINT "municipalities_name_iso_country_pk" PRIMARY KEY("name","iso_country")
);
--> statement-breakpoint
CREATE TABLE "short_links" (
	"slug" text PRIMARY KEY NOT NULL,
	"original_url" text NOT NULL,
	"flight_tracker_results_id" uuid NOT NULL,
	"clicked_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ticket_classes" (
	"code" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "trip_types" (
	"id" integer PRIMARY KEY NOT NULL,
	"name" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" text PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"country_code" text,
	"phone_number" text,
	"membership_id" integer DEFAULT 1 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now(),
	"first_name" text,
	"last_name" text,
	"email_verified" timestamp with time zone,
	"phone_verified" timestamp with time zone,
	"banned_at" timestamp with time zone,
	"last_login_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
CREATE UNIQUE INDEX "flight_tracker_results_tracker_kiwi_uniq" ON "flight_tracker_results" USING btree ("tracker_id","kiwi_id");--> statement-breakpoint
ALTER TABLE "airports" ADD CONSTRAINT "custom_fk" FOREIGN KEY ("municipality_name","iso_country") REFERENCES "municipalities"("name","iso_country") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "destination_images" ADD CONSTRAINT "custom_fk" FOREIGN KEY ("municipality_name","iso_country") REFERENCES "municipalities"("name","iso_country") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "flight_tracker_results" ADD CONSTRAINT "flight_tracker_results_tracker_id_flight_trackers_id_fk" FOREIGN KEY ("tracker_id") REFERENCES "flight_trackers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "flight_tracker_results" ADD CONSTRAINT "flight_tracker_results_fly_from_airports_iata_code_fk" FOREIGN KEY ("fly_from") REFERENCES "airports"("iata_code") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "flight_tracker_results" ADD CONSTRAINT "flight_tracker_results_fly_to_airports_iata_code_fk" FOREIGN KEY ("fly_to") REFERENCES "airports"("iata_code") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "flight_tracker_results" ADD CONSTRAINT "flight_tracker_results_currency_currencies_code_fk" FOREIGN KEY ("currency") REFERENCES "currencies"("code") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "flight_trackers" ADD CONSTRAINT "flight_trackers_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "flight_trackers" ADD CONSTRAINT "flight_trackers_fly_from_airports_iata_code_fk" FOREIGN KEY ("fly_from") REFERENCES "airports"("iata_code") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "flight_trackers" ADD CONSTRAINT "flight_trackers_fly_to_airports_iata_code_fk" FOREIGN KEY ("fly_to") REFERENCES "airports"("iata_code") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "flight_trackers" ADD CONSTRAINT "flight_trackers_currency_currencies_code_fk" FOREIGN KEY ("currency") REFERENCES "currencies"("code") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "flight_trackers" ADD CONSTRAINT "flight_trackers_trip_type_id_trip_types_id_fk" FOREIGN KEY ("trip_type_id") REFERENCES "trip_types"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "flight_trackers" ADD CONSTRAINT "flight_trackers_ticket_class_code_ticket_classes_code_fk" FOREIGN KEY ("ticket_class_code") REFERENCES "ticket_classes"("code") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "municipalities" ADD CONSTRAINT "municipalities_iso_country_countries_iso_code_fk" FOREIGN KEY ("iso_country") REFERENCES "countries"("iso_code") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "short_links" ADD CONSTRAINT "short_links_flight_tracker_results_id_flight_tracker_results_id" FOREIGN KEY ("flight_tracker_results_id") REFERENCES "flight_tracker_results"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_membership_id_memberships_id_fk" FOREIGN KEY ("membership_id") REFERENCES "memberships"("id") ON DELETE no action ON UPDATE no action;