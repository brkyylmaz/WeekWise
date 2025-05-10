# Expo React Native Uygulaması

## İçindekiler

- [Kurulum](#kurulum)
- [Proje Yapısı](#proje-yapısı)
- [Hooks ve Kullanımları](#hooks-ve-kullanımları)
  - [Veritabanı İşlemleri](#veritabanı-işlemleri-use-supabasets)
  - [Ödeme İşlemleri](#ödeme-işlemleri-use-revenuecatts)
  - [İzin Yönetimi](#izin-yönetimi-use-permissionsts)
  - [Bildirim Yönetimi](#bildirim-yönetimi-use-notificationts)
  - [Tema Yönetimi](#tema-yönetimi-use-selected-themetsx)
  - [Uygulama Değerlendirme](#uygulama-değerlendirme-use-reviewts)
- [Temel Özellikler](#temel-özellikler)

## Kurulum

```bash
pnpm install
npx expo prebuild
pnpm ios
```

## Proje Yapısı

```
src
  ├── api   ## API istekleri
  ├── app   ## Expo Router sayfaları
  ├── components  ## UI bileşenleri
  ├── lib  ## Yardımcı fonksiyonlar ve hooks
  ├── translations  ## Çeviriler
  ├── types  ## TypeScript tipleri
```

## Hooks ve Kullanımları

### Veritabanı İşlemleri (use-supabase.ts)

```typescript
import { insertDb, updateDb, deleteDb, getDb } from '@/lib/hooks/use-supabase';

// Veri ekleme
await insertDb('tablo_adi', { alan: 'değer' });

// Veri güncelleme
await updateDb('tablo_adi', { alan: 'yeni_değer' }, { id: 1 });

// Veri silme
await deleteDb('tablo_adi', { id: 1 });

// Veri sorgulama
await getDb('tablo_adi', { id: 1 }, '*');
```

### Ödeme İşlemleri (use-revenuecat.ts)

```typescript
import { initRevenueCat, getOfferings } from '@/lib/hooks/use-revenuecat';

// RevenueCat başlatma
await initRevenueCat();

// Satın alma paketlerini alma
const offerings = await getOfferings();
```

### İzin Yönetimi (use-permissions.ts)

```typescript
import {
  requestCameraPermission,
  requestNotificationPermission,
} from '@/lib/hooks/use-permissions';

// Kamera izni
const hasCamera = await requestCameraPermission();

// Bildirim izni
const hasNotification = await requestNotificationPermission();
```

### Bildirim Yönetimi (use-notification.ts)

```typescript
import {
  initNotification,
  schedulePushNotification,
} from '@/lib/hooks/use-notification';

// Bildirim sistemini başlatma
await initNotification();

// Bildirim gönderme
await schedulePushNotification({
  notification: {
    title: 'Başlık',
    body: 'Mesaj',
  },
});
```

### Tema Yönetimi (use-selected-theme.tsx)

```typescript
import { useSelectedTheme } from '@/lib/hooks/use-selected-theme';

const { setSelectedTheme } = useSelectedTheme();
setSelectedTheme('dark');
```

### Uygulama Değerlendirme (use-review.ts)

```typescript
import { showReview } from '@/lib/hooks/use-review';

// Uygulama mağazasında değerlendirme isteği gösterme
showReview();
```

## Temel Özellikler

- 🔐 Supabase ile güvenli veritabanı yönetimi
- 💳 RevenueCat ile ödeme sistemi
- 📱 Expo ile cross-platform geliştirme
- 🔔 Push bildirim sistemi
- 🌓 Tema desteği
- 📸 Kamera ve medya erişimi
- 🔄 Otomatik güncelleme sistemi
- ⭐ Uygulama mağazası değerlendirme sistemi
