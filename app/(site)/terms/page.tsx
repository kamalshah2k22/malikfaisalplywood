import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/site/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms for using the ${site.name} website: product information, pictures, quotations and orders.`,
  alternates: { canonical: "/terms" },
};

// The owner has not given delivery, return or payment rules, so none are stated here.
const sections: LegalSection[] = [
  {
    id: "website",
    title: "About this website",
    body: (
      <p>
        This website belongs to {site.name} in Islamabad. It shows the kinds of boards we deal in and helps you ask for a
        quotation. You cannot buy or pay on this website. By using it, you accept these terms.
      </p>
    ),
  },
  {
    id: "products",
    title: "Product information",
    body: (
      <ul>
        <li>
          Thicknesses and sheet sizes marked as common are general market sizes, not a list of our current stock. We
          confirm what is available in your quotation.
        </li>
        <li>Wood is a natural material. Colour, grain and surface can differ from sheet to sheet.</li>
        <li>We try to keep the information correct, but it can contain mistakes or go out of date.</li>
      </ul>
    ),
  },
  {
    id: "pictures",
    title: "Pictures and film",
    body: (
      <p>
        The film and wood pictures on this website are 3D illustrations. They are not photos of our products or of
        finished projects. Please see the board itself before you decide.
      </p>
    ),
  },
  {
    id: "advice",
    title: "Advice on boards",
    body: (
      <p>
        Our guides and suggestions are a starting point. For structural work, shuttering, or places with constant
        water, ask your engineer, architect or carpenter to confirm the right board.
      </p>
    ),
  },
  {
    id: "quotations",
    title: "Quotations and orders",
    body: (
      <ul>
        <li>Sending a request does not place an order, and it does not reserve stock.</li>
        <li>Prices and stock can change. Ask us how long a quotation is valid.</li>
        <li>An order is agreed directly between you and the store.</li>
        <li>Please agree payment, delivery, and any return or exchange with us before you pay.</li>
      </ul>
    ),
  },
  {
    id: "links",
    title: "Other websites",
    body: (
      <p>
        This website links to services such as WhatsApp and Google Maps. They have their own terms, and we do not control
        them.
      </p>
    ),
  },
  {
    id: "content",
    title: "Using our content",
    body: (
      <p>Please do not copy our logo, pictures or text for business use without asking us first.</p>
    ),
  },
  {
    id: "law",
    title: "Law and changes",
    body: (
      <p>
        These terms follow the laws of Pakistan. Nothing here removes a right the law gives you. If we change these terms,
        we will update this page and the date at the top. To see how we handle your details, read our{" "}
        <Link href="/privacy" className="font-semibold text-honey-700 underline underline-offset-4">
          privacy policy
        </Link>
        .
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      href="/terms"
      title="Terms Of Use"
      accent="Of Use"
      intro="How to use this website, and what to agree with us before you order."
      updated="24 December 2026"
      sections={sections}
    />
  );
}
