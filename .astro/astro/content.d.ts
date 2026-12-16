declare module 'astro:content' {
	interface RenderResult {
		Content: import('astro/runtime/server/index.js').AstroComponentFactory;
		headings: import('astro').MarkdownHeading[];
		remarkPluginFrontmatter: Record<string, any>;
	}
	interface Render {
		'.md': Promise<RenderResult>;
	}

	export interface RenderedContent {
		html: string;
		metadata?: {
			imagePaths: Array<string>;
			[key: string]: unknown;
		};
	}
}

declare module 'astro:content' {
	type Flatten<T> = T extends { [K: string]: infer U } ? U : never;

	export type CollectionKey = keyof AnyEntryMap;
	export type CollectionEntry<C extends CollectionKey> = Flatten<AnyEntryMap[C]>;

	export type ContentCollectionKey = keyof ContentEntryMap;
	export type DataCollectionKey = keyof DataEntryMap;

	type AllValuesOf<T> = T extends any ? T[keyof T] : never;
	type ValidContentEntrySlug<C extends keyof ContentEntryMap> = AllValuesOf<
		ContentEntryMap[C]
	>['slug'];

	/** @deprecated Use `getEntry` instead. */
	export function getEntryBySlug<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		// Note that this has to accept a regular string too, for SSR
		entrySlug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;

	/** @deprecated Use `getEntry` instead. */
	export function getDataEntryById<C extends keyof DataEntryMap, E extends keyof DataEntryMap[C]>(
		collection: C,
		entryId: E,
	): Promise<CollectionEntry<C>>;

	export function getCollection<C extends keyof AnyEntryMap, E extends CollectionEntry<C>>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => entry is E,
	): Promise<E[]>;
	export function getCollection<C extends keyof AnyEntryMap>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => unknown,
	): Promise<CollectionEntry<C>[]>;

	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(entry: {
		collection: C;
		slug: E;
	}): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(entry: {
		collection: C;
		id: E;
	}): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		slug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(
		collection: C,
		id: E,
	): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;

	/** Resolve an array of entry references from the same collection */
	export function getEntries<C extends keyof ContentEntryMap>(
		entries: {
			collection: C;
			slug: ValidContentEntrySlug<C>;
		}[],
	): Promise<CollectionEntry<C>[]>;
	export function getEntries<C extends keyof DataEntryMap>(
		entries: {
			collection: C;
			id: keyof DataEntryMap[C];
		}[],
	): Promise<CollectionEntry<C>[]>;

	export function render<C extends keyof AnyEntryMap>(
		entry: AnyEntryMap[C][string],
	): Promise<RenderResult>;

	export function reference<C extends keyof AnyEntryMap>(
		collection: C,
	): import('astro/zod').ZodEffects<
		import('astro/zod').ZodString,
		C extends keyof ContentEntryMap
			? {
					collection: C;
					slug: ValidContentEntrySlug<C>;
				}
			: {
					collection: C;
					id: keyof DataEntryMap[C];
				}
	>;
	// Allow generic `string` to avoid excessive type errors in the config
	// if `dev` is not running to update as you edit.
	// Invalid collection names will be caught at build time.
	export function reference<C extends string>(
		collection: C,
	): import('astro/zod').ZodEffects<import('astro/zod').ZodString, never>;

	type ReturnTypeOrOriginal<T> = T extends (...args: any[]) => infer R ? R : T;
	type InferEntrySchema<C extends keyof AnyEntryMap> = import('astro/zod').infer<
		ReturnTypeOrOriginal<Required<ContentConfig['collections'][C]>['schema']>
	>;

	type ContentEntryMap = {
		"destinations": {
"akagera.md": {
	id: "akagera.md";
  slug: "akagera";
  body: string;
  collection: "destinations";
  data: InferEntrySchema<"destinations">
} & { render(): Render[".md"] };
"huye.md": {
	id: "huye.md";
  slug: "huye";
  body: string;
  collection: "destinations";
  data: InferEntrySchema<"destinations">
} & { render(): Render[".md"] };
"karongi.md": {
	id: "karongi.md";
  slug: "karongi";
  body: string;
  collection: "destinations";
  data: InferEntrySchema<"destinations">
} & { render(): Render[".md"] };
"kigali.md": {
	id: "kigali.md";
  slug: "kigali";
  body: string;
  collection: "destinations";
  data: InferEntrySchema<"destinations">
} & { render(): Render[".md"] };
"musanze.md": {
	id: "musanze.md";
  slug: "musanze";
  body: string;
  collection: "destinations";
  data: InferEntrySchema<"destinations">
} & { render(): Render[".md"] };
"nyungwe.md": {
	id: "nyungwe.md";
  slug: "nyungwe";
  body: string;
  collection: "destinations";
  data: InferEntrySchema<"destinations">
} & { render(): Render[".md"] };
"rubavu.md": {
	id: "rubavu.md";
  slug: "rubavu";
  body: string;
  collection: "destinations";
  data: InferEntrySchema<"destinations">
} & { render(): Render[".md"] };
"rusizi.md": {
	id: "rusizi.md";
  slug: "rusizi";
  body: string;
  collection: "destinations";
  data: InferEntrySchema<"destinations">
} & { render(): Render[".md"] };
};
"guides": {
"akagera-safari.md": {
	id: "akagera-safari.md";
  slug: "akagera-safari";
  body: string;
  collection: "guides";
  data: InferEntrySchema<"guides">
} & { render(): Render[".md"] };
"best-time-visit-rwanda.md": {
	id: "best-time-visit-rwanda.md";
  slug: "best-time-visit-rwanda";
  body: string;
  collection: "guides";
  data: InferEntrySchema<"guides">
} & { render(): Render[".md"] };
"cost-of-living-kigali.md": {
	id: "cost-of-living-kigali.md";
  slug: "cost-of-living-kigali";
  body: string;
  collection: "guides";
  data: InferEntrySchema<"guides">
} & { render(): Render[".md"] };
"east-africa-tourist-visa.md": {
	id: "east-africa-tourist-visa.md";
  slug: "east-africa-tourist-visa";
  body: string;
  collection: "guides";
  data: InferEntrySchema<"guides">
} & { render(): Render[".md"] };
"gorilla-permit-booking.md": {
	id: "gorilla-permit-booking.md";
  slug: "gorilla-permit-booking";
  body: string;
  collection: "guides";
  data: InferEntrySchema<"guides">
} & { render(): Render[".md"] };
"gorilla-trekking-rwanda.md": {
	id: "gorilla-trekking-rwanda.md";
  slug: "gorilla-trekking-rwanda";
  body: string;
  collection: "guides";
  data: InferEntrySchema<"guides">
} & { render(): Render[".md"] };
"gorilla-trekking.md": {
	id: "gorilla-trekking.md";
  slug: "gorilla-trekking";
  body: string;
  collection: "guides";
  data: InferEntrySchema<"guides">
} & { render(): Render[".md"] };
"kigali-48-hours.md": {
	id: "kigali-48-hours.md";
  slug: "kigali-48-hours";
  body: string;
  collection: "guides";
  data: InferEntrySchema<"guides">
} & { render(): Render[".md"] };
"kigali-airport-arrival-guide.md": {
	id: "kigali-airport-arrival-guide.md";
  slug: "kigali-airport-arrival-guide";
  body: string;
  collection: "guides";
  data: InferEntrySchema<"guides">
} & { render(): Render[".md"] };
"lake-kivu-guide.md": {
	id: "lake-kivu-guide.md";
  slug: "lake-kivu-guide";
  body: string;
  collection: "guides";
  data: InferEntrySchema<"guides">
} & { render(): Render[".md"] };
"living-in-rwanda-expat.md": {
	id: "living-in-rwanda-expat.md";
  slug: "living-in-rwanda-expat";
  body: string;
  collection: "guides";
  data: InferEntrySchema<"guides">
} & { render(): Render[".md"] };
"nyungwe-chimpanzee-trekking.md": {
	id: "nyungwe-chimpanzee-trekking.md";
  slug: "nyungwe-chimpanzee-trekking";
  body: string;
  collection: "guides";
  data: InferEntrySchema<"guides">
} & { render(): Render[".md"] };
"rwanda-trip-cost-7-days.md": {
	id: "rwanda-trip-cost-7-days.md";
  slug: "rwanda-trip-cost-7-days";
  body: string;
  collection: "guides";
  data: InferEntrySchema<"guides">
} & { render(): Render[".md"] };
"rwanda-visa-extension.md": {
	id: "rwanda-visa-extension.md";
  slug: "rwanda-visa-extension";
  body: string;
  collection: "guides";
  data: InferEntrySchema<"guides">
} & { render(): Render[".md"] };
"rwanda-visa-requirements.md": {
	id: "rwanda-visa-requirements.md";
  slug: "rwanda-visa-requirements";
  body: string;
  collection: "guides";
  data: InferEntrySchema<"guides">
} & { render(): Render[".md"] };
"rwanda-visa-us-citizens.md": {
	id: "rwanda-visa-us-citizens.md";
  slug: "rwanda-visa-us-citizens";
  body: string;
  collection: "guides";
  data: InferEntrySchema<"guides">
} & { render(): Render[".md"] };
"rwanda-work-permit-digital-nomad.md": {
	id: "rwanda-work-permit-digital-nomad.md";
  slug: "rwanda-work-permit-digital-nomad";
  body: string;
  collection: "guides";
  data: InferEntrySchema<"guides">
} & { render(): Render[".md"] };
};
"operators": {
"example-operator.md": {
	id: "example-operator.md";
  slug: "example-operator";
  body: string;
  collection: "operators";
  data: InferEntrySchema<"operators">
} & { render(): Render[".md"] };
};
"sponsors": {
"example-sponsor.md": {
	id: "example-sponsor.md";
  slug: "example-sponsor";
  body: string;
  collection: "sponsors";
  data: InferEntrySchema<"sponsors">
} & { render(): Render[".md"] };
};
"tours": {
"akagera-wildlife-safari.md": {
	id: "akagera-wildlife-safari.md";
  slug: "akagera-wildlife-safari";
  body: string;
  collection: "tours";
  data: InferEntrySchema<"tours">
} & { render(): Render[".md"] };
"golden-monkey-trek.md": {
	id: "golden-monkey-trek.md";
  slug: "golden-monkey-trek";
  body: string;
  collection: "tours";
  data: InferEntrySchema<"tours">
} & { render(): Render[".md"] };
"gorilla-trekking-experience.md": {
	id: "gorilla-trekking-experience.md";
  slug: "gorilla-trekking-experience";
  body: string;
  collection: "tours";
  data: InferEntrySchema<"tours">
} & { render(): Render[".md"] };
"lake-kivu-getaway.md": {
	id: "lake-kivu-getaway.md";
  slug: "lake-kivu-getaway";
  body: string;
  collection: "tours";
  data: InferEntrySchema<"tours">
} & { render(): Render[".md"] };
};
"videos": {
"example-video.md": {
	id: "example-video.md";
  slug: "example-video";
  body: string;
  collection: "videos";
  data: InferEntrySchema<"videos">
} & { render(): Render[".md"] };
};

	};

	type DataEntryMap = {
		"pages": {
"contact": {
	id: "contact";
  collection: "pages";
  data: InferEntrySchema<"pages">
};
"home": {
	id: "home";
  collection: "pages";
  data: InferEntrySchema<"pages">
};
"itinerary": {
	id: "itinerary";
  collection: "pages";
  data: InferEntrySchema<"pages">
};
"operators": {
	id: "operators";
  collection: "pages";
  data: InferEntrySchema<"pages">
};
"privacy": {
	id: "privacy";
  collection: "pages";
  data: InferEntrySchema<"pages">
};
"tours": {
	id: "tours";
  collection: "pages";
  data: InferEntrySchema<"pages">
};
"visa": {
	id: "visa";
  collection: "pages";
  data: InferEntrySchema<"pages">
};
};

	};

	type AnyEntryMap = ContentEntryMap & DataEntryMap;

	export type ContentConfig = typeof import("../../src/content/config.js");
}
