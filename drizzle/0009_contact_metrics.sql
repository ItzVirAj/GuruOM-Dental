CREATE TABLE "contact_metrics" (
	"day" date NOT NULL,
	"event" text NOT NULL,
	"total" integer DEFAULT 1 NOT NULL,
	CONSTRAINT "contact_metrics_day_event_pk" PRIMARY KEY("day","event")
);
