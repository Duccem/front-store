import Link from "next/link";

export default function OrderDetailPage() {
  return (
    <div className="bg-card border border-border/50 rounded-2xl p-6 md:p-8">
      <h2 className="font-serif text-3xl text-foreground mb-3">
        Order Details
      </h2>
      <p className="text-muted-foreground mb-6">
        This order detail view is ready for backend data integration.
      </p>

      <Link
        href="/profile/orders"
        className="inline-flex px-5 py-2.5 rounded-full border border-border text-sm font-medium hover:bg-muted boty-transition"
      >
        Back to Orders
      </Link>
    </div>
  );
}

