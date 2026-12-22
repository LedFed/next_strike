import fs from 'fs';
import path from 'path';

export default function sitemap() {
    const baseUrl = 'https://strikeops.ru';
    const currentDate = new Date().toISOString();

    // 1. Статические страницы и статьи
    const staticPages = [
        { url: `${baseUrl}/`, lastModified: currentDate, priority: 1.0 },
        { url: `${baseUrl}/catalog`, lastModified: currentDate, priority: 0.8 },
        { url: `${baseUrl}/delivery`, lastModified: currentDate, priority: 0.5 },
        { url: `${baseUrl}/articles/granats`, lastModified: currentDate, priority: 0.7 },
    ];

    // 2. Актуальные категории (строго совпадают с getStaticPaths и canonical)
    const categories = ['Салюты', 'Гранаты', 'Дым', 'Пневматика', 'Сигнальное', 'Петарды'];
    const categoryPages = categories.map((category) => ({
        url: `${baseUrl}/category/${encodeURIComponent(category)}`,
        lastModified: currentDate,
        priority: 0.8,
    }));

    // 3. Карточки товаров из bdlist.json
    let productPages = [];
    try {
        const filePath = path.join(process.cwd(), 'public', 'bdlist.json');
        const jsonData = fs.readFileSync(filePath, 'utf-8');
        const products = JSON.parse(jsonData);

        productPages = products.map((product) => ({
            url: `${baseUrl}/product/${encodeURIComponent(product.id)}`,
            lastModified: currentDate,
            priority: 0.7,
        }));
    } catch (error) {
        console.error('Ошибка чтения bdlist.json для sitemap:', error);
    }

    return [...staticPages, ...categoryPages, ...productPages];
}
