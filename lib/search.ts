export type Section = {
  id: string;
  heading: string;
  body: string;
};

export type SearchEntry = {
  chapter: string;
  sections: Section[];
};

export function headingId(title: string) {
  return title.replace(/<[^>]+>/g, "").replace(/[\s：，。、《》()（）/]+/g, "-").replace(/^-|-$/g, "");
}
