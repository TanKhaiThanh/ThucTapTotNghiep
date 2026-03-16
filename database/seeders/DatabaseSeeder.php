<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Tạo User mẫu
        User::factory()->create([
            'name' => 'Admin',
            'email' => 'admin@gmail.com',
            'password' => bcrypt('password'),
        ]);

        // Tạo Danh mục
        $categories = [
            ['name' => 'Áo Thun', 'slug' => 'ao-thun'],
            ['name' => 'Áo Khoác', 'slug' => 'ao-khoac'],
            ['name' => 'Quần Jean', 'slug' => 'quan-jean'],
            ['name' => 'Phụ Kiện', 'slug' => 'phu-kien'],
        ];

        foreach ($categories as $cat) {
            $category = \App\Models\Category::create($cat);

            // Tạo Sản phẩm cho mỗi danh mục
            for ($i = 1; $i <= 4; $i++) {
                \App\Models\Product::create([
                    'category_id' => $category->id,
                    'name' => "Sản phẩm {$cat['name']} $i",
                    'slug' => "san-pham-{$cat['slug']}-$i",
                    'description' => "Mô tả chi tiết cho sản phẩm {$cat['name']} số $i. Phong cách hiện đại, chất liệu cực tốt.",
                    'price' => rand(150000, 950000),
                    'image_url' => "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop", // Ảnh placeholder
                    'stock' => rand(10, 50),
                ]);
            }
        }
    }
}
