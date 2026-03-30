import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import CopyLinkButton from "@/components/copy-link-button";

export default async function DashboardPage() {
    const session = await auth();

    if (!session?.user?.id) {
        return null;
    }

    const store = await prisma.store.findUnique({
        where: { userId: session.user.id },
    });

    const [productsCount, ordersCount, customersCount] = await Promise.all([
        prisma.product.count({ where: { storeId: store?.id } }),
        prisma.order.count({ where: { storeId: store?.id } }),
        prisma.customer.count({ where: { storeId: store?.id } }),
    ]);

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 mt-1">Welcome back, {session.user.name}!</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center">
                            <svg className="w-5 h-5 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                        </div>
                        <span className="text-sm font-medium text-gray-600">Total Products</span>
                    </div>
                    <div className="text-3xl font-bold text-gray-900">{productsCount}</div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                        </div>
                        <span className="text-sm font-medium text-gray-600">Total Orders</span>
                    </div>
                    <div className="text-3xl font-bold text-gray-900">{ordersCount}</div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                            <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        </div>
                        <span className="text-sm font-medium text-gray-600">Total Customers</span>
                    </div>
                    <div className="text-3xl font-bold text-gray-900">{customersCount}</div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <a
                        href="/dashboard/products/new"
                        className="p-5 border-2 border-dashed border-gray-300 rounded-xl hover:border-brand-500 hover:bg-brand-50 transition-all group no-underline"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-100 group-hover:bg-brand-100 rounded-lg flex items-center justify-center transition-colors">
                                <svg className="w-5 h-5 text-gray-500 group-hover:text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                            </div>
                            <div>
                                <div className="text-base font-semibold text-gray-900">Add Product</div>
                                <div className="text-sm text-gray-500">Create a new product for your store</div>
                            </div>
                        </div>
                    </a>

                    <a
                        href={`/store/${store?.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-5 border-2 border-dashed border-gray-300 rounded-xl hover:border-brand-500 hover:bg-brand-50 transition-all group no-underline"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-100 group-hover:bg-brand-100 rounded-lg flex items-center justify-center transition-colors">
                                <svg className="w-5 h-5 text-gray-500 group-hover:text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                            </div>
                            <div>
                                <div className="text-base font-semibold text-gray-900">View Storefront</div>
                                <div className="text-sm text-gray-500">See how customers view your store</div>
                            </div>
                        </div>
                    </a>
                </div>
            </div>

            {/* Store Link */}
            {store && (
                <div className="bg-brand-50 p-6 rounded-xl border border-brand-200">
                    <h2 className="text-lg font-bold text-gray-900 mb-1">Your Store Link</h2>
                    <p className="text-sm text-gray-600 mb-4">
                        Share this link with your customers on WhatsApp, Instagram, or anywhere!
                    </p>
                    <CopyLinkButton link={`https://yourstore.ng/store/${store.slug}`} />
                </div>
            )}
        </div>
    );
}
