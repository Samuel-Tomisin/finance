"use client";

import { MoreHorizontal, SlidersHorizontal, Funnel, Download } from "lucide-react";
import { ReactNode } from "react";

type OrderStatus = "Delivered" | "Completed" | "Pending";

interface Order {
  id: string;
  product: string;
  date: string;
  price: string;
  payment: string;
  status: OrderStatus;
}

interface ActionButton {
  icon: ReactNode;
  label: string;
}

const orders: Order[] = [
  {
    id: "#A38829KL",
    product: "Nike Sportwear",
    date: "Jan 12, 12:23 pm",
    price: "$189.00",
    payment: "Transfer",
    status: "Delivered",
  },
  {
    id: "#A73289JH",
    product: "New Balance Sneakers",
    date: "Jan 12, 08:39 am",
    price: "$210.00",
    payment: "Credit Card",
    status: "Completed",
  },
  {
    id: "#A91023BC",
    product: "Adidas Ultraboost",
    date: "Jan 11, 03:15 pm",
    price: "$245.00",
    payment: "Credit Card",
    status: "Delivered",
  },
];

const statusStyles: Record<OrderStatus, string> = {
  Delivered: "bg-blue-100 text-blue-600",
  Completed: "bg-green-100 text-green-600",
  Pending: "bg-yellow-100 text-yellow-600",
};

const TABLE_HEADERS = ["Order Id", "Product", "Order Date", "Price", "Payment", "Status", "Action"] as const;

export default function LatestOrders() {
  const actionButtons: ActionButton[] = [
    { icon: <SlidersHorizontal size={15} />, label: "Customize" },
    { icon: <Funnel size={15} />, label: "Filter" },
    { icon: <Download size={15} />, label: "Export" },
  ];

  return (
    <div className="w-full rounded-3xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">

      {/* HEADER */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Latest Orders</h2>

        {/* ACTION BUTTONS */}
        <div className="flex flex-wrap items-center gap-2">
          {actionButtons.map(({ icon, label }) => (
            <button
              key={label}
              className="flex items-center gap-1.5 rounded-xl border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 transition hover:bg-gray-100 sm:px-4 sm:py-2 sm:text-sm"
            >
              {icon}
              <span className="hidden xs:inline sm:inline">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── DESKTOP / TABLET TABLE (md and up) ── */}
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full border-separate border-spacing-y-3">
          <thead>
            <tr className="text-left text-sm text-gray-400">
              {TABLE_HEADERS.map((h) => (
                <th key={h} className="pb-3 font-medium whitespace-nowrap pr-4">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr
                key={index}
                className="rounded-2xl bg-[#fafafa] text-sm text-gray-700"
              >
                <td className="rounded-l-2xl px-4 py-4 font-semibold whitespace-nowrap">
                  {order.id}
                </td>
                <td className="px-4 py-4 font-medium whitespace-nowrap">{order.product}</td>
                <td className="px-4 py-4 text-gray-500 whitespace-nowrap">{order.date}</td>
                <td className="px-4 py-4 font-semibold whitespace-nowrap">{order.price}</td>
                <td className="px-4 py-4 whitespace-nowrap">{order.payment}</td>
                <td className="px-4 py-4">
                  <StatusBadge status={order.status} />
                </td>
                <td className="rounded-r-2xl px-4 py-4">
                  <ActionButton />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── MOBILE CARD LIST (below md) ── */}
      <div className="flex flex-col gap-3 md:hidden">
        {orders.map((order, index) => (
          <div
            key={index}
            className="rounded-2xl bg-[#fafafa] p-4 text-sm text-gray-700"
          >
            {/* Top row: ID + action */}
            <div className="mb-3 flex items-center justify-between">
              <span className="font-semibold text-gray-900">{order.id}</span>
              <ActionButton />
            </div>

            {/* Product name */}
            <p className="mb-3 font-medium text-gray-800">{order.product}</p>

            {/* Grid of details */}
            <div className="grid grid-cols-2 gap-y-2 text-xs">
              <div>
                <p className="text-gray-400">Date</p>
                <p className="text-gray-600">{order.date}</p>
              </div>
              <div>
                <p className="text-gray-400">Price</p>
                <p className="font-semibold text-gray-800">{order.price}</p>
              </div>
              <div>
                <p className="text-gray-400">Payment</p>
                <p className="text-gray-600">{order.payment}</p>
              </div>
              <div>
                <p className="text-gray-400">Status</p>
                <div className="mt-0.5">
                  <StatusBadge status={order.status} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface StatusBadgeProps {
  status: OrderStatus;
}

function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}

function ActionButton() {
  return (
    <button className="text-gray-400 transition hover:text-black">
      <MoreHorizontal size={18} />
    </button>
  );
}