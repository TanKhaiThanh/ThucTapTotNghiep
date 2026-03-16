import { Link, Head } from '@inertiajs/react';

export default function Welcome({ products, categories }) {
    return (
        <div className="bg-white min-h-screen text-gray-900 font-sans">
            <Head title="Modern Fashion Store" />
            
            {/* Navbar */}
            <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20 items-center">
                        <div className="flex-shrink-0 flex items-center">
                            <span className="text-2xl font-black tracking-tighter text-indigo-600">ANTIGRAVITY</span>
                        </div>
                        <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                            <Link href="/" className="text-gray-900 px-1 pt-1 text-sm font-medium border-b-2 border-indigo-500">Trang chủ</Link>
                            <Link href="/products" className="text-gray-500 hover:text-gray-900 px-1 pt-1 text-sm font-medium border-b-2 border-transparent hover:border-gray-300">Sản phẩm</Link>
                            {categories.map(cat => (
                                <Link key={cat.id} href={`/products?category=${cat.slug}`} className="text-gray-500 hover:text-gray-900 px-1 pt-1 text-sm font-medium border-b-2 border-transparent hover:border-gray-300">{cat.name}</Link>
                            ))}
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link href={route('login')} className="text-sm font-medium text-gray-500 hover:text-gray-900">Đăng nhập</Link>
                            <Link href={route('register')} className="bg-indigo-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-indigo-700 transition">Tham gia</Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
                        <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
                            <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl">
                                <span className="block">Thời Trang</span>
                                <span className="block text-indigo-600">Hiện Đại & Đẳng Cấp</span>
                            </h1>
                            <p className="mt-6 text-xl text-gray-500 sm:mt-8">
                                Khám phá bộ sưu tập mới nhất với những thiết kế tối giản nhưng không kém phần sang trọng. Nâng tầm phong cách của bạn ngay hôm nay.
                            </p>
                            <div className="mt-10 sm:flex sm:justify-center lg:justify-start space-x-4">
                                <Link href="/products" className="flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-full text-white bg-indigo-600 hover:bg-indigo-700 md:text-lg transition shadow-xl shadow-indigo-200">
                                    Mua sắm ngay
                                </Link>
                                <Link href="#" className="flex items-center justify-center px-8 py-4 border border-gray-200 text-base font-bold rounded-full text-gray-700 bg-white hover:bg-gray-50 md:text-lg transition">
                                    Tìm hiểu thêm
                                </Link>
                            </div>
                        </div>
                        <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
                            <div className="relative mx-auto w-full rounded-3xl shadow-2xl overflow-hidden group">
                                <img
                                    className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition duration-700"
                                    src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1470&auto=format&fit=crop"
                                    alt="Hero fashion"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Featured Products */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Sản Phẩm Nổi Bật</h2>
                            <p className="mt-4 text-gray-500">Những thiết kế được yêu thích nhất trong tuần qua.</p>
                        </div>
                        <Link href="/products" className="hidden sm:block text-sm font-bold text-indigo-600 hover:text-indigo-500"> Xem tất cả sản phẩm &rarr;</Link>
                    </div>

                    <div className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 sm:gap-x-6">
                        {products.map((product) => (
                            <div key={product.id} className="group relative">
                                <div className="relative w-full h-80 rounded-2xl overflow-hidden bg-gray-100 mb-4 group-hover:shadow-2xl transition duration-500">
                                    <Link href={route('products.show', product.slug)}>
                                        <img
                                            src={product.image_url}
                                            alt={product.name}
                                            className="w-full h-full object-center object-cover transform scale-100 group-hover:scale-110 transition duration-700"
                                        />
                                    </Link>
                                    <div className="absolute top-4 right-4">
                                        <button className="bg-white/90 backdrop-blur-sm p-3 rounded-full text-red-500 shadow-sm hover:bg-white hover:scale-110 transition">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                                        </button>
                                    </div>
                                    <div className="absolute bottom-4 left-4 right-4 translate-y-full group-hover:translate-y-0 transition duration-500 opacity-0 group-hover:opacity-100">
                                        <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-indigo-200">
                                            Thêm vào giỏ hàng
                                        </button>
                                    </div>
                                </div>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-sm text-gray-500 mb-1">{product.category.name}</h3>
                                        <p className="text-lg font-bold text-gray-900">
                                            <Link href={route('products.show', product.slug)}>{product.name}</Link>
                                        </p>
                                    </div>
                                    <p className="text-lg font-black text-indigo-600">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories Grid */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Mua Theo Danh Mục</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {categories.map((cat, idx) => (
                            <Link key={cat.id} href={`/products?category=${cat.slug}`} className="relative h-64 rounded-3xl overflow-hidden group">
                                <img 
                                    src={`https://images.unsplash.com/photo-${1521572163474 + idx}?q=80&w=600&auto=format&fit=crop`} 
                                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                                    alt={cat.name}
                                />
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition duration-500"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-white text-2xl font-black uppercase tracking-widest">{cat.name}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <span className="text-2xl font-black tracking-tighter text-indigo-600">ANTIGRAVITY</span>
                        <p className="mt-6 text-gray-500">Khởi nguồn phong cách, nâng tầm bản sắc cá nhân.</p>
                    </div>
                    {/* Simplified footer links */}
                    <div>
                        <h4 className="font-bold mb-6">Liên kết</h4>
                        <ul className="space-y-4 text-gray-500">
                            <li><Link href="/">Trang chủ</Link></li>
                            <li><Link href="/products">Sản phẩm</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6">Chính sách</h4>
                        <ul className="space-y-4 text-gray-500">
                            <li><Link href="#">Giao hàng</Link></li>
                            <li><Link href="#">Đổi trả</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6">Kết nối</h4>
                        <p className="text-gray-500">Đăng ký để nhận tin ưu đãi mới nhất.</p>
                        <div className="mt-4 flex">
                            <input type="email" placeholder="Email của bạn" className="bg-gray-100 border-none rounded-l-xl focus:ring-2 focus:ring-indigo-500 w-full" />
                            <button className="bg-indigo-600 text-white px-4 rounded-r-xl font-bold">Gửi</button>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-4 border-t border-gray-100 pt-8 text-center text-gray-400 text-sm">
                    © 2026 Antigravity. Tất cả quyền lợi được bảo lưu.
                </div>
            </footer>
        </div>
    );
}
