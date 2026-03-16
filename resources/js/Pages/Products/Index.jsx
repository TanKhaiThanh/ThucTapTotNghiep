import { Link, Head } from '@inertiajs/react';

export default function Index({ products, categories, filters }) {
    return (
        <div className="bg-white min-h-screen text-gray-900 font-sans">
            <Head title="Tất cả sản phẩm - Modern Fashion" />
            
            {/* Navbar (Copy from Welcome or make a Component) */}
            <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20 items-center">
                        <Link href="/" className="text-2xl font-black tracking-tighter text-indigo-600">ANTIGRAVITY</Link>
                        <div className="hidden sm:flex sm:space-x-8">
                            <Link href="/" className="text-gray-500 hover:text-gray-900 px-1 pt-1 text-sm font-medium">Trang chủ</Link>
                            <Link href="/products" className="text-gray-900 px-1 pt-1 text-sm font-medium border-b-2 border-indigo-500">Sản phẩm</Link>
                        </div>
                        <div className="flex items-center space-x-4">
                            <span className="text-gray-400">Giỏ hàng (0)</span>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 space-y-4 md:space-y-0">
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Bộ Sưu Tập</h1>
                    
                    <div className="flex items-center space-x-2 overflow-x-auto pb-2 w-full md:w-auto">
                        <Link 
                            href="/products" 
                            className={`px-6 py-2 rounded-full text-sm font-bold transition whitespace-nowrap ${!filters.category ? 'bg-indigo-600 text-white shadow-lg' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                        >
                            Tất cả
                        </Link>
                        {categories.map(cat => (
                            <Link 
                                key={cat.id}
                                href={`/products?category=${cat.slug}`}
                                className={`px-6 py-2 rounded-full text-sm font-bold transition whitespace-nowrap ${filters.category === cat.slug ? 'bg-indigo-600 text-white shadow-lg' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                            >
                                {cat.name}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 sm:gap-x-8">
                    {products.data.map((product) => (
                        <div key={product.id} className="group relative">
                            <div className="relative w-full h-96 rounded-3xl overflow-hidden bg-gray-100 mb-6 group-hover:shadow-2xl transition duration-500">
                                <Link href={route('products.show', product.slug)}>
                                    <img
                                        src={product.image_url}
                                        alt={product.name}
                                        className="w-full h-full object-center object-cover transform scale-100 group-hover:scale-110 transition duration-700"
                                    />
                                </Link>
                                <div className="absolute bottom-6 left-6 right-6 translate-y-full group-hover:translate-y-0 transition duration-500 opacity-0 group-hover:opacity-100">
                                    <button className="w-full bg-white text-gray-900 py-4 rounded-2xl font-black shadow-xl uppercase tracking-widest text-xs">
                                        Thêm vào túi
                                    </button>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{product.category.name}</h3>
                                <div className="flex justify-between items-center">
                                    <p className="text-lg font-bold text-gray-900">
                                        <Link href={route('products.show', product.slug)}>{product.name}</Link>
                                    </p>
                                    <p className="text-lg font-black text-indigo-600">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination Placeholder */}
                {products.links.length > 3 && (
                    <div className="mt-20 flex justify-center space-x-2">
                        {products.links.map((link, idx) => (
                            <Link 
                                key={idx}
                                href={link.url}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                className={`px-4 py-2 rounded-lg text-sm font-bold ${link.active ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 border border-gray-100 hover:bg-gray-50'} ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                            />
                        ))}
                    </div>
                )}
            </main>

            <footer className="bg-gray-900 text-white py-20 mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="text-3xl font-black tracking-tighter text-indigo-400">ANTIGRAVITY</span>
                    <p className="mt-4 text-gray-400 max-w-md mx-auto">Thiết kế hiện đại cho thế hệ mới.</p>
                </div>
            </footer>
        </div>
    );
}
