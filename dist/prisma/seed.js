"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
process.env.DATABASE_URL = "file:./dev.db";
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const services = [
        { icon: 'Code', title: 'Custom Web Development', description: 'We build blazing fast, SEO-optimized, and highly secure websites tailored to represent your enterprise brand.' },
        { icon: 'Monitor', title: 'Web-Based Applications', description: 'From SaaS platforms to complex enterprise portals, we engineer scalable applications using Next.js and React.' },
        { icon: 'ShoppingCart', title: 'Ecommerce Stores', description: 'Headless commerce and Shopify solutions optimized for conversions and rapid load times.' },
        { icon: 'LayoutDashboard', title: 'Internal Tools & Dashboards', description: 'Bespoke software to automate your operations, visualize data, and manage your business efficiently.' },
        { icon: 'Package', title: 'Inventory Management Systems', description: 'Custom inventory tracking solutions integrated directly into your existing operational workflows.' },
        { icon: 'CreditCard', title: 'POS Systems', description: 'Cloud-based point of sale solutions customized for retail, restaurant, or service businesses.' },
        { icon: 'Cpu', title: 'AI Solutions', description: 'Leverage LLMs, custom machine learning models, and intelligent automation to gain a competitive edge.' },
        { icon: 'Wrench', title: 'Deployment & Maintenance', description: 'CI/CD pipelines, cloud infrastructure management (AWS/Vercel), and 24/7 monitoring.' },
    ];
    for (const service of services) {
        await prisma.service.create({
            data: service,
        });
    }
    console.log('Seeded database with initial services.');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map