# Dyt. Gizem Yıldız — Kişisel Web Sitesi

> **Not:** Konsept projesi: hayali müşteri için hazırlanmış örnek çalışmadır.

Diyetisyen Dyt. Gizem Yıldız için geliştirilen kişisel web sitesi ve portfolyo konsept projesidir.

## Kullanılan Teknolojiler

- **Next.js** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Supabase**

## Kurulum ve Çalıştırma

1. Depoyu klonlayın ve proje dizinine geçin:

```bash
git clone https://github.com/Arifecinar/dyt-gizem-yildiz-website.git
cd dyt-gizem-yildiz-website
```

2. Bağımlılıkları yükleyin:

```bash
npm install
```

3. Ortam değişkenlerini hazırlayın:

```bash
cp .env.example .env.local
```

`.env.local` dosyası içine kendi Supabase proje bilgilerinizi girin (`.env` ve `.env.local` dosyaları `.gitignore` kapsamındadır, repoya gönderilmez).

4. Geliştirme sunucusunu başlatın:

```bash
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açarak uygulamayı görüntüleyebilirsiniz.

## Kullanılabilir Komutlar

- `npm run dev` — Geliştirme sunucusunu başlatır
- `npm run build` — Production derlemesini oluşturur
- `npm run start` — Production sunucusunu başlatır
- `npm run lint` — ESLint kontrollerini çalıştırır
