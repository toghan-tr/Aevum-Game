# Aevum Cheat 🎮

**Aevum Game** (`https://aevumgame.online/`) için geliştirilmiş, tarayıcı konsolundan çalışan gelişmiş bir kaynak ve oyuncu düzenleme aracıdır. Tek oyunculu modda kaynaklarınızı anlık olarak değiştirmenizi, diğer oyuncuları görüntülemenizi ve detaylı düzenlemeler yapmanızı sağlar.

---

## ✨ Özellikler

- 💎 **Kaynak Düzenleme** — Altın, odun, yiyecek ve taş gibi kaynakları anlık değiştirebilirsiniz.
- 👥 **Oyuncu Listesi** — Oyundaki tüm oyuncuları listeler.
- 🔍 **Oyuncu Detay Paneli** — Herhangi bir oyuncuya tıklayarak kaynaklarını ayrı bir panelde görüntüleyebilirsiniz.

> **Bilgilendirme:** Bu araç yalnızca **tek oyunculu modda** çalışır. Çok oyunculu oturumlarda **gerçek oyuncuların kaynakları değiştirilmez**; sunucu tarafı doğrulama nedeniyle değişiklikler diğer oyunculara yansımaz ve oyun tarafından reddedilir.

---

## 🚀 Kurulum ve Kullanım

### Adım 1 — Oyunu Açın
Tarayıcınızda `https://aevumgame.online/` adresine gidin ve oyunun tamamen yüklenmesini bekleyin. Ana menüde veya oyun içinde olabilirsiniz.

### Adım 2 — Geliştirici Konsolunu Açın

Klavyenizden aşağıdaki tuş kombinasyonlarından birini kullanın:

| İşletim Sistemi | Tuş Kombinasyonu |
|-----------------|------------------|
| Windows / Linux | `F12` **veya** `Ctrl + Shift + J` |
| macOS | `Cmd + Option + J` |

> **Ne olur?** Tarayıcının sağ tarafında (bazı tarayıcılarda alt tarafta) geliştirici araçları paneli açılır. Bu panelin en üstünde bir sekme çubuğu göreceksiniz: **Elements**, **Console**, **Sources**, **Network** gibi sekmeler.

### Adım 3 — Console Sekmesine Geçin

Açılan geliştirici araçları panelinin **üst kısmındaki sekme çubuğunda** `Console` yazılı sekmeye tıklayın.

> **Bulamıyor musunuz?** Sekme çubuğu dar olduğunda `Console` sekmesi `»` (çift ok) simgesinin altında gizlenmiş olabilir. `»` simgesine tıklayıp açılan listeden `Console` seçeneğini seçin.

Console sekmesine geçtiğinizde karşınıza boş bir alan ve en altta `>` işaretiyle başlayan bir yazı alanı çıkar. Kodumuzu buraya yapıştıracağız.

### Adım 4 — Yapıştırma İznini Etkinleştirin

Chrome ve bazı tarayıcılar, güvenlik nedeniyle konsola ilk yapıştırma denemesinde sizi uyarır ve yapıştırmayı engeller. Bu durumda Console alanına şu komutu **klavyenizle** yazın (kopyala-yapıştır değil, harf harf):
