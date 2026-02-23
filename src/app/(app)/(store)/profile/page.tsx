import Link from "next/link";

export default function ProfilePage() {
  return (
    <div className="bg-card border border-border/50 rounded-2xl p-6 md:p-8">
      <h2 className="font-serif text-3xl text-foreground mb-3">Overview</h2>
      <p className="text-muted-foreground mb-8">
        Welcome back. From here you can track orders, review favorites and
        manage your payment methods.
      </p>

      <div className="grid sm:grid-cols-3 gap-4">
        <Link
          href="/profile/orders"
          className="rounded-xl border border-border/50 p-4 hover:bg-muted boty-transition"
        >
          <p className="text-sm text-muted-foreground mb-1">Orders</p>
          <p className="font-medium text-foreground">View your purchases</p>
        </Link>
        <Link
          href="/profile/favorites"
          className="rounded-xl border border-border/50 p-4 hover:bg-muted boty-transition"
        >
          <p className="text-sm text-muted-foreground mb-1">Favorites</p>
          <p className="font-medium text-foreground">Saved products</p>
        </Link>
        <Link
          href="/profile/payment-methods"
          className="rounded-xl border border-border/50 p-4 hover:bg-muted boty-transition"
        >
          <p className="text-sm text-muted-foreground mb-1">Payment</p>
          <p className="font-medium text-foreground">Manage cards</p>
        </Link>
      </div>
    </div>
  );
}

