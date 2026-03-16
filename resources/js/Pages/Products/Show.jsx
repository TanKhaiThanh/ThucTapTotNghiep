import { Link, Head } from '@inertiajs/react';

export default function Show({ product, relatedProducts }) {
    return (
        <div className="bg-white min-h-screen text-gray-900 font-sans">
            <Head title={`${product.name} - Modern Fashion`} />
            
            {/* Navbar */}
            <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20 items-center">
                        <Link href="/" className="text-2xl font-black tracking-tighter text-indigo-600">ANTIGRAVITY</Link>
                        <div className="flex items-center space-x-4 text-sm font-medium">
                            <Link href="/products" className="text-gray-500 hover:text-gray-900">Quay lại cửa hàng</Link>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-x-16 lg:items-start">
                    {/* Image gallery */}
                    <div className="flex flex-col">
                        <div className="w-full aspect-w-1 aspect-h-1 rounded-3xl overflow-hidden bg-gray-100 shadow-2xl">
                            <img
                                src={product.image_url}
                                alt={product.name}
                                className="w-full h-full object-center object-cover"
                            />
                        </div>
                    </div>

                    {/* Product info */}
                    <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
                        <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-2">{product.category.name}</h2>
                        <h1 className="text-4xl font-black tracking-tight text-gray-900 mb-6">{product.name}</h1>
                        
                        <div className="mb-8">
                            <p className="text-3xl font-black text-gray-900">
                                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
                            </p>
                        </div>

                        <div className="mt-6">
                            <h3 className="sr-only">Description</h3>
                            <div className="text-lg text-gray-600 space-y-6 leading-relaxed">
                                {product.description}
                            </div>
                        </div>

                        <form className="mt-10">
                            <div className="flex space-x-4">
                                <button
                                    type="button"
                                    className="flex-1 bg-indigo-600 border border-transparent rounded-2xl py-4 px-8 flex items-center justify-center text-lg font-bold text-white hover:bg-indigo-700 focus:outline-none transition shadow-xl shadow-indigo-200"
                                >
                                    Thêm vào túi đồ
                                </button>
                                <button
                                    type="button"
                                    className="bg-gray-100 p-4 rounded-2xl text-gray-500 hover:text-red-500 hover:bg-red-50 transition"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                                </button>
                            </div>
                        </form>

                        <section className="mt-12 pt-12 border-t border-gray-100">
                            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Chi tiết & Bảo quản</h3>
                            <ul className="text-sm text-gray-500 space-y-2 list-disc pl-4">
                                <li>Chất liệu: 100% Cotton hữu cơ</li>
                                <li>Giặt máy với nhiệt độ thường</li>
                                <li>Không sử dụng chất tẩy mạnh</li>
                                <li>Sản xuất tại Việt Nam</li>
                            </ul>
                        </section>
                    </div>
                </div>

                {/* Related products */}
                <section className="mt-24">
                    <h2 className="text-2xl font-black text-gray-900 mb-10">Bạn Cũng Có Thể Thích</h2>
                    <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 sm:gap-x-6">
                        {relatedProducts.map((p) => (
                            <div key={p.id} className="group relative">
                                <div className="w-full h-80 rounded-2xl overflow-hidden bg-gray-100 mb-4 group-hover:opacity-75 transition">
                                    <Link href={route('products.show', p.slug)}>
                                        <img src={p.image_url} alt={p.name} className="w-full h-full object-center object-cover" />
                                    </Link>
                                </div>
                                <h3 className="text-sm font-bold text-gray-900">
                                    <Link href={route('products.show', p.slug)}>{p.name}</Link>
                                </h3>
                                <p className="mt-1 text-sm font-bold text-indigo-600">
                                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p.price)}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}
