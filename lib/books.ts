export type RecordId = string | number;

export type Book = {
  id: RecordId;
  title: string;
  author: string;
  cover_url: string | null;
};
