import type { Dictionary } from '@/lib/i18n'

const servers = (n: string | number): string => `${n} 台服务器`

export const tree: Dictionary = {
  // Sunucu sağ tık menüsü
  Bağlan: '连接',
  '{n} Sunucuya Bağlan': ({ n }) => `连接 ${servers(n)}`,
  '{n} Sunucuya Farklı Bağlan…': ({ n }) => `使用布局连接 ${servers(n)}…`,
  '{n} Sunucuda Dosyaları Aç': ({ n }) => `在 ${servers(n)} 上打开文件`,
  'Dosya Yöneticisi': '文件管理',
  '{n} Sunucuyu Etiketle': ({ n }) => `为 ${servers(n)} 添加标签`,
  'Etiketleri Düzenle': '编辑标签',
  'Adresi Kopyala': '复制地址',
  "Yerel IP'yi Kopyala": '复制内网 IP',
  'Adı Kopyala': '复制名称',

  // Hepsine bağlan alt menüsü
  'Tümünü Yan Yana Açarak Bağlan': '全部并排连接',
  'Tümünü Alt Alta Açarak Bağlan': '全部上下排列连接',
  'Tümünü Izgara Şeklinde Açarak Bağlan': '全部网格排列连接',
  'Sunucular okunuyor…': '正在加载服务器…',

  // Klasör sağ tık menüsü
  'Klasörü Aç': '打开文件夹',
  'Sunucular Okunamadı': '无法加载服务器',
  'Klasördeki Sunucular Okunuyor…': '正在加载文件夹中的服务器…',
  'Klasörde Doğrudan Sunucu Yok': '文件夹中没有直接下属的服务器',
  'Klasördeki {n} Sunucuya Bağlan': ({ n }) => `连接文件夹中的 ${servers(n)}`,
  'Klasördeki {n} Sunucuya Farklı Bağlan…': ({ n }) =>
    `使用布局连接文件夹中的 ${servers(n)}…`,
  Yenile: '刷新',

  // Sunucu bilgi kartı
  Etiketler: '标签',
  'İç IP': '内网 IP',
  Adres: '地址',
  Protokoller: '协议',
  Hesaplar: '账号',
  'Son bağlantı': '上次连接',
  Açıklama: '描述',

  // Arama sonuçları
  'Aranıyor…': '正在搜索…',
  '"{query}" için sunucu bulunamadı': '未找到与“{query}”匹配的服务器',
  "{n} Sunucu Seçildi · {key}'yi Bırakınca Bağlanılır": ({ n, key }) =>
    `已选 ${servers(n)} · 松开 ${key} 即可连接`,
  '{key} + Tık İle Birden Çok Sunucu Seçin': '{key} + 点击可选择多台服务器',

  // Sunucu ağacı
  Favoriler: '收藏',
  Gruplanmamış: '未分组',
  'Yükleniyor…': '正在加载…',
  Sunucular: '服务器',
  'Sunucular yükleniyor…': '正在加载服务器…',
  'Sunucu ağaçta bulunamadı': '未在服务器树中找到该服务器',
  'Bu sunucu bir klasöre bağlı değil ya da artık yetkiniz yok.':
    '该服务器不在任何文件夹中，或您已无权访问。',

  // Kenar çubuğu ve profil menüsü
  'Sunucu Ağacı': '服务器树',
  'Sunucu, IP, etiket ara': '搜索服务器、IP、标签',
  'Aramayı temizle': '清除搜索',
  Ayarlar: '设置',
  'Ayarlar ({shortcut})': '设置（{shortcut}）',
  'Dışa Aktar…': '导出…',
  'İçe Aktar…': '导入…',
  'Çıkış Yap': '退出登录',
  'Sürüm {version}': '版本 {version}',

  // Etiket penceresi
  '{n} Sunucunun Etiketleri': ({ n }) => `${servers(n)} 的标签`,
  'Eklediğiniz etiketler seçili tüm sunuculara, kaldırdıklarınız hepsinden uygulanır.':
    '添加的标签将应用于所有选中的服务器；移除的标签将从所有选中的服务器中移除。',
  'Etiket yazın (birden çoksa Enter ya da virgülle ayırın)':
    '输入标签（多个标签用 Enter 或逗号分隔）',
  '{tag} etiketini kaldır': '移除标签 {tag}',
  Vazgeç: '取消',
  Kaydet: '保存',

  // Giriş ekranı
  "JumpServer'a Bağlan": '连接到 JumpServer',
  'Giriş yapacağınız JumpServer sunucusunun adresini girin.':
    '输入要登录的 JumpServer 服务器地址。',
  'Sunucu Adresi': '服务器地址',
  'jump.ornek.com': 'jump.example.com',
  'Son kullanılanlar:': '最近使用：',
  'Bu Sunucuya Bağlan': '连接此服务器',
  Devam: '继续',
  Dil: '语言',
  '{host} kontrol ediliyor…': '正在检查 {host}…',
  'Sunucu Adresini Değiştir': '更改服务器地址',
  'Sunucuyu Değiştir': '切换服务器',
  '{host} hesabınızla giriş yapın': '使用您的 {host} 账号登录',

  // Uygulama çerçevesi
  'Sağ Panel': '右侧面板',
  'Beklenmeyen bir hata oluştu': '发生了意外错误',
  'Yeniden yükle': '重新加载'
}
