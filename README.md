# hello-next

Ekrana **Hello World** yazan, Windows sunucuda çalışmak üzere yapılandırılmış Next.js 16 uygulaması.

Sayfa: [src/app/page.tsx](src/app/page.tsx)

## Geliştirme (yerel)

```bash
npm install
npm run dev
```

http://localhost:3000

## Windows sunucuda çalıştırma

Proje `output: "standalone"` ile yapılandırıldı ([next.config.ts](next.config.ts)). Yani build sonrası
`.next/standalone` klasörü **kendi kendine yeten** bir sunucu içerir — sunucuya `node_modules` kopyalamanız
veya orada `npm install` çalıştırmanız gerekmez.

`npm run build` sonrası `postbuild` adımı `public` ve `.next/static` klasörlerini standalone içine kopyalar
(Next bunu kendisi yapmaz), böylece klasör doğrudan taşınabilir hale gelir.

### Seçenek A — Build'i kendi makinenizde alıp sunucuya kopyalayın (önerilen)

```bash
npm ci
npm run build
```

Sonra sunucuya sadece `.next/standalone` klasörünün **içeriğini** kopyalayın ve Windows'ta çalıştırın:

```powershell
$env:PORT = "3000"
$env:HOSTNAME = "0.0.0.0"   # dışarıdan erişim için; sadece localhost yeterliyse gerekmez
node server.js
```

### Seçenek B — Build'i doğrudan Windows sunucuda alın

Sunucuda [Node.js LTS](https://nodejs.org) kurulu olmalı (bu proje Node 24 ile test edildi; Node 20+ yeterli).

```powershell
npm ci
npm run build
npm run start:standalone
```

### Kalıcı servis yapma

`node server.js` konsolu kapatınca durur. Sunucuda sürekli açık kalması için Windows servisi olarak kaydedin:

- **NSSM** (basit): `nssm install hello-next "C:\Program Files\nodejs\node.exe" "C:\apps\hello-next\server.js"`
- **PM2**: `npm i -g pm2 pm2-windows-startup` → `pm2 start server.js --name hello-next` → `pm2 save`

Dışarıdan erişim için Windows Firewall'da ilgili portu (ör. 3000) açmayı ve genelde 80/443'ü karşılayıp
uygulamaya yönlendiren bir **IIS reverse proxy** (URL Rewrite + ARR) kurmayı unutmayın.

> Not: `iisnode` kullanmayın — bakımı bırakılmış durumda ve modern Next.js ile uyumlu değil.
> Doğru yaklaşım Node'u kendi başına çalıştırıp IIS'i önüne reverse proxy olarak koymaktır.
