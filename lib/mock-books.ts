export type Book = {
  id: string;
  title: string;
  author: string;
  coverStyle: string;
};

export const mockBooks: Book[] = [
  {
    id: "pride-and-prejudice",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    coverStyle: "bg-[#435443] text-[#fcf1ce]",
  },
  {
    id: "little-women",
    title: "Little Women",
    author: "Louisa May Alcott",
    coverStyle: "bg-[#934c44] text-[#fff0d5]",
  },
  {
    id: "the-secret-garden",
    title: "The Secret Garden",
    author: "Frances Hodgson Burnett",
    coverStyle: "bg-[#dbe0bd] text-[#354832]",
  },
  {
    id: "jane-eyre",
    title: "Jane Eyre",
    author: "Charlotte Brontë",
    coverStyle: "bg-[#465266] text-[#f4e9cf]",
  },
  {
    id: "the-great-gatsby",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    coverStyle: "bg-[#c9a160] text-[#2e281e]",
  },
  {
    id: "frankenstein",
    title: "Frankenstein",
    author: "Mary Shelley",
    coverStyle: "bg-[#56465b] text-[#f6e9df]",
  },
  {
    id: "persuasion",
    title: "Persuasion",
    author: "Jane Austen",
    coverStyle: "bg-[#596952] text-[#faf2d7]",
  },
  {
    id: "the-odyssey",
    title: "The Odyssey",
    author: "Homer",
    coverStyle: "bg-[#a76951] text-[#201912]",
  },
];
