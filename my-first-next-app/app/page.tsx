import Link from 'next/link';

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold mb-6 text-center">Добро пожаловать!</h1>
      <div className="flex flex-col gap-4 max-w-md mx-auto">
        <Link
          href="/"
          className="p-4 bg-blue-500 text-white rounded-lg text-center hover:bg-blue-600 transition-colors"
        >
          главная
        </Link>
        <Link
          href="/catalog"
          className="p-4 bg-green-500 text-white rounded-lg text-center hover:bg-green-600 transition-colors"
        >
          каталог
        </Link>
        <Link
          href="/catalog/phone"
          className="p-4 bg-purple-500 text-white rounded-lg text-center hover:bg-purple-600 transition-colors"
        >
          смартфоны
        </Link>
        <Link
          href="/catalog/laptop"
          className="p-4 bg-orange-500 text-white rounded-lg text-center hover:bg-orange-600 transition-colors"
        >
          ноутбуки
        </Link>
        <Link
          href="/contacts"
          className="p-4 bg-red-500 text-white rounded-lg text-center hover:bg-red-600 transition-colors"
        >
          контакты
        </Link>
      </div>
    </main>
  );
}
