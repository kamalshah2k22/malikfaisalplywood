export type SpecRow = { label: string; value: string };

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  sort_order: number;
};

export type ProductStatus = "draft" | "published";

export type Product = {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  summary: string | null;
  description: string | null;
  specifications: SpecRow[];
  finish_options: string[];
  applications: string[];
  images: string[];
  is_featured: boolean;
  /** Describes a standard type of board, not a confirmed stock item. */
  is_general?: boolean;
  status: ProductStatus;
  sort_order: number;
};

export type ProductWithCategory = Product & {
  category: Pick<Category, "id" | "name" | "slug">;
};

export type CategoryWithProducts = Category & { products: Product[] };

export type Testimonial = {
  id: string;
  quote: string;
  client_name: string | null;
  client_company: string | null;
  is_published: boolean;
  sort_order: number;
};

export type InquiryStatus = "new" | "contacted" | "closed";

export type Inquiry = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  product_interest: string | null;
  message: string;
  status: InquiryStatus;
  created_at: string;
};
