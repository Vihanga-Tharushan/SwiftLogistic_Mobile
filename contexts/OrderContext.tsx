import React, { createContext, useState } from "react";

export interface Order {
  id: string;
  orderNumber: string;
  pickupLocation: string;
  deliveryLocation: string;
  status: "available" | "accepted" | "collected" | "delivered";
  distance: string;
  items: number;
  customerName: string;
}

interface OrderContextType {
  orders: Order[];
  acceptOrder: (orderId: string) => void;
  collectOrder: (orderId: string) => void;
  deliverOrder: (orderId: string) => void;
}

export const OrderContext = createContext<OrderContextType | undefined>(
  undefined,
);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "1",
      orderNumber: "ORD-001",
      pickupLocation: "Central Warehouse, Main St",
      deliveryLocation: "123 Oak Avenue, Downtown",
      status: "available",
      distance: "2.5 km",
      items: 3,
      customerName: "John Smith",
    },
    {
      id: "2",
      orderNumber: "ORD-002",
      pickupLocation: "Central Warehouse, Main St",
      deliveryLocation: "456 Pine Road, Uptown",
      status: "available",
      distance: "4.2 km",
      items: 2,
      customerName: "Jane Doe",
    },
    {
      id: "3",
      orderNumber: "ORD-003",
      pickupLocation: "Central Warehouse, Main St",
      deliveryLocation: "789 Elm Street, Midtown",
      status: "accepted",
      distance: "1.8 km",
      items: 5,
      customerName: "Bob Johnson",
    },
  ]);

  const acceptOrder = (orderId: string) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId ? { ...order, status: "accepted" } : order,
      ),
    );
  };

  const collectOrder = (orderId: string) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId ? { ...order, status: "collected" } : order,
      ),
    );
  };

  const deliverOrder = (orderId: string) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId ? { ...order, status: "delivered" } : order,
      ),
    );
  };

  return (
    <OrderContext.Provider
      value={{ orders, acceptOrder, collectOrder, deliverOrder }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = React.useContext(OrderContext);
  if (!context) {
    throw new Error("useOrders must be used within OrderProvider");
  }
  return context;
}
