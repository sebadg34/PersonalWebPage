export type Link = { label?: string; url: string };

export type Post = {
  id: string;
  title: string;
  description: string;
  image?: string;
  logo?: string;
  links: Link[];
  createdAt: string;
};
