import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Clock, Mail, PoundSterling, ShoppingBag } from "lucide-react";
import { BusinessOverview } from "@/components/admin/business/BusinessOverview";
import { OrdersBoard } from "@/components/admin/OrdersBoard";
import { getDashboardStats } from "@/lib/admin-data";
import { formatPrice } from "@/lib/format";
import {
  formatDateLong,
  londonNow,
} from "@/lib/hours";
import { listOrders } from "@/lib/orders";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = { title: "Dashboard" };

function Stat({
  label,
  value,
  icon: Icon,
  href,
  highlight = false,
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  href?: string;
  highlight?: boolean;
}) {
  const body = (
    <div className={`adm-card h-full p-4 transition ${highlight ? "ring-2 ring-amber-400" : ""} ${href ? "hover:shadow-md" : ""}`}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold tracking-wide text-black/50 uppercase">{label}</p>
        <Icon className="h-4 w-4 text-gold-deep" aria-hidden="true" />
      </div>
      <p className="mt-2 text-3xl font-bold">{value}</p>
    </div>
  );
  return href ? (
    <Link href={href} className="block rounded-2xl">
      {body}
    </Link>
  ) : (
    body
  );
}

export default async function AdminDashboardPage() {
  const today = londonNow().date;
  const [stats, orders, settings] = await Promise.all([
    getDashboardStats(),
    listOrders({ scope: "live" }),
    getSettings(),
  ]);

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-black/50">{formatDateLong(today)}</p>
          <h1 className="text-3xl font-semibold">Dashboard</h1>
        </div>
        <Link
          href="/admin/settings"
          className={`rounded-full px-4 py-2 text-sm font-semibold ${
            settings.orderingEnabled ? "bg-emerald-100 text-emerald-900" : "bg-red-100 text-red-800"
          }`}
        >
          {settings.orderingEnabled ? "● Online ordering is live" : "● Online ordering is paused"}
        </Link>
      </header>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="New orders" value={stats.newOrders} icon={ShoppingBag} highlight={stats.newOrders > 0} href="/admin/orders" />
        <Stat label="Collections today" value={stats.todayOrders} icon={Clock} />
        <Stat label="Today's value" value={formatPrice(stats.todayValue)} icon={PoundSterling} />
        <Stat label="Unread messages" value={stats.unreadMessages} icon={Mail} href="/admin/messages" />
      </div>

      <section aria-labelledby="live-orders">
        <h2 id="live-orders" className="mb-3 text-xl font-semibold">
          Live orders
        </h2>
        <OrdersBoard initialOrders={orders} scope="live" today={today} />
      </section>

      <BusinessOverview />
    </div>
  );
}
