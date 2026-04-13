const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const services = [
    { name: 'Wash & Fold', price: 15.0, description: 'Everyday clothes washed, expertly dried, and neatly folded.' },
    { name: 'Dry Cleaning', price: 25.0, description: 'Premium care for delicate fabrics, suits, and dresses.' },
    { name: 'Ironing & Pressing', price: 10.0, description: 'Professional pressing services for crisp, wrinkle-free garments.' },
    { name: 'Stain Removal', price: 12.0, description: 'Advanced spot treatment techniques for tough stains.' },
    { name: 'Repairs & Alterations', price: 20.0, description: 'Minor fixes, hemming, and basic alterations.' },
    { name: 'Special Care Items', price: 30.0, description: 'Dedicated handling for blankets, carpets, and curtains.' },
  ];

  for (const s of services) {
    await prisma.service.upsert({
      where: { name: s.name },
      update: {},
      create: s,
    });
  }

  console.log('Seed completed successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
