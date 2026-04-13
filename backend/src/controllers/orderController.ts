import { Request, Response } from 'express';
import prisma from '../prisma';

interface AuthRequest extends Request {
  user?: {
    id: string;
    role: string;
  };
}

export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { items, pickupDate, deliveryAddress } = req.body;
    const customerId = req.user?.id;

    if (!customerId) return res.status(401).json({ error: 'Unauthorized' });

    // Calculate total
    let total = 0;
    const orderItemsData = [];

    for (const item of items) {
      const service = await prisma.service.findUnique({ where: { id: item.serviceId } });
      if (service) {
        total += service.price * item.quantity;
        orderItemsData.push({
          serviceId: item.serviceId,
          quantity: item.quantity
        });
      }
    }

    const order = await prisma.order.create({
      data: {
        customerId,
        pickupDate: new Date(pickupDate),
        deliveryAddress,
        total,
        status: 'pending',
        items: {
          create: orderItemsData
        }
      },
      include: {
        items: true
      }
    });

    res.status(201).json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create order' });
  }
};

export const getOrders = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const role = req.user?.role;

    let orders;
    if (role === 'admin') {
      orders = await prisma.order.findMany({
        include: { customer: true, items: { include: { service: true } } }
      });
    } else if (role === 'driver') {
      orders = await prisma.order.findMany({
        where: { OR: [{ driverId: userId }, { status: 'pending' }] },
        include: { customer: true, items: { include: { service: true } } }
      });
    } else {
      orders = await prisma.order.findMany({
        where: { customerId: userId },
        include: { items: { include: { service: true } } }
      });
    }

    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

export const updateOrderStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    if (!id || typeof id !== 'string') {
      res.status(400).json({ error: 'Invalid order ID' });
      return;
    }

    const { status, driverId } = req.body;

    const updateData: any = { status };
    if (driverId) updateData.driverId = driverId as string;

    const order = await prisma.order.update({
      where: { id: id as string },
      data: updateData
    });

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update order' });
  }
};
