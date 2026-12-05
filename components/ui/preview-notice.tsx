import { Container } from "./primitives";

/** Shown while the catalogue is preview data (Supabase not connected). */
export function PreviewNotice({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <div role="note" className="border-b border-honey-600/40 bg-honey-200/40 text-sm text-walnut-900">
      <Container className="py-2.5">
        <strong className="font-semibold">Preview catalogue.</strong> Categories and listings below are a
        provisional structure awaiting confirmation from Malik Faisal Plywood — not the final product range.
      </Container>
    </div>
  );
}
