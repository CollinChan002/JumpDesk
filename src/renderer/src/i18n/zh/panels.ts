import type { Dictionary } from '@/lib/i18n'

export const panels: Dictionary = {
  // Sağ panel sekmeleri
  Snippetler: '代码片段',
  Geçmiş: '历史记录',
  Dosyalar: '文件',
  Alarmlar: '告警',
  Vurgular: '高亮',
  'Sağ Panelin Genişliğini Ayarla': '调整右侧面板宽度',

  // Dosyalar
  'Dosyaları görmek için bir SSH oturumu seçin.': '选择一个 SSH 会话以查看其文件。',
  'Dosya yöneticisi yalnız SSH oturumlarında kullanılabilir.':
    '文件管理仅在 SSH 会话中可用。',
  'Dosya oturumu açılıyor…': '正在打开文件会话…',
  'Yeniden Dene': '重试',
  'Ayrı Sekmede Aç': '在单独的标签页中打开',

  // Geçmiş
  'Geçmişi görmek için bir SSH oturumu seçin.': '选择一个 SSH 会话以查看其历史记录。',
  '{title} geçmişinde ara': '搜索 {title} 的历史记录',
  'Geçmiş okunuyor…': '正在读取历史记录…',
  'Geçmiş hazırlanıyor…': '正在准备历史记录…',
  'Bu sunucudan geçmiş okunamadı (bash ya da zsh gerekir).':
    '无法从此服务器读取历史记录（需要 bash 或 zsh）。',
  'Eşleşen komut yok': '无匹配命令',
  'Geçmiş boş': '历史记录为空',
  Çalıştır: '运行',
  'Terminale Yaz (Çalıştırmadan)': '写入终端（不运行）',
  Kopyala: '复制',

  // Alarmlar
  '{pattern} Kuralını Aç/Kapat': '开启/关闭 {pattern} 规则',
  '{pattern} Kuralını Sil': '删除 {pattern} 规则',
  'Büyük/Küçük Harf Duyarlı': '区分大小写',
  'Düzenli İfade': '正则表达式',
  'Kuralı Sil': '删除规则',
  'Kelime ya da düzenli ifade': '关键词或正则表达式',
  'Kural Ekle': '添加规则',
  'Oturuma Git Ve Satırı Bul': '跳转到会话并定位该行',
  'Oturum Kapandı': '会话已关闭',
  Okundu: '已读',
  Okunmadı: '未读',
  'Satırı Kopyala': '复制该行',
  'Kuralları Düzenle': '编辑规则',
  'Henüz alarm yok. Açık terminallerde kurallardan biri geçince burada listelenir.':
    '暂无告警。已打开终端中匹配规则的行会显示在这里。',
  Kurallar: '规则',
  '{n} Aktif': '{n} 条已启用',
  'Tüm Alarmları Listeden Kaldır': '从列表中移除全部告警',
  'Alarmları Temizle': '清空告警',
  'Alarm Kuralları': '告警规则',
  'Açık terminallerde bu kelimelerden ya da düzenli ifadelerden biri geçen satırlar alarm olarak yakalanır.':
    '已打开终端中包含这些关键词或匹配这些正则表达式的行会被捕获为告警。',
  'İçe Aktar…': '导入…',
  'Dışa Aktar…': '导出…',
  Oturum: '会话',

  // Vurgular
  'Vurgu Metnini Düzenle': '编辑高亮文本',
  '{pattern} Vurgusunu Aç/Kapat': '开启/关闭 {pattern} 高亮',
  '{pattern} Vurgusunu Sil': '删除 {pattern} 高亮',
  'Düzenlemek İçin Çift Tıklayın': '双击编辑',
  'Yazı Rengi': '文字颜色',
  'Arka Plan Rengi': '背景颜色',
  'Vurgulanacak Metin': '要高亮的文本',
  Yazı: '文字',
  'Arka Plan': '背景',
  Örnek: '示例',
  'Vurgu Ekle': '添加高亮',
  'Yazı Ya Da Arka Plan Rengi Seçin': '请选择文字颜色或背景颜色',
  Ekle: '添加',
  'Henüz vurgu yok. Bir kelime ya da düzenli ifade ekleyin; terminalde eşleşen metin seçtiğiniz renklerle gösterilir.':
    '暂无高亮。添加一个关键词或正则表达式，终端中匹配的文本将以您选择的颜色显示。',

  // Renk seçici
  Şeffaf: '透明',
  'Şeffaf (Rengi Değiştirme)': '透明（保留原色）',
  'Özel Renk Seç': '选择自定义颜色',
  'Renk Kodu': '颜色代码',

  // Snippetler
  'Önce bir SSH oturumu seçin': '请先选择一个 SSH 会话',
  'Snippet etkin terminal sekmesinde çalışır.': '代码片段在当前终端标签页中运行。',
  '“{name}” Snippetini Düzenle': '编辑代码片段“{name}”',
  'Snippetleri Düzenle': '编辑代码片段',
  'Snippet ara': '搜索代码片段',
  '{name} bağlanınca {n} snippet çalışır': ({ name, n }) =>
    `连接 ${name} 时运行 ${n} 个代码片段`,
  '{name} için bağlanınca çalışacak snippet seçilmedi':
    '未选择连接 {name} 时要运行的代码片段',
  'Bağlanınca Çalıştır': '连接时运行',
  'Otomatik Çalıştırmadan Çıkar': '从“连接时运行”中移除',
  '{name} Bağlanınca Çalıştır': '连接 {name} 时运行',
  'Henüz snippet yok. Aşağıdaki düğmeyle ekleyin ya da bir JumpDesk dosyasından içe aktarın (sağ tık → İçe Aktar).':
    '暂无代码片段。点击下方按钮添加，或从 JumpDesk 文件导入（右键 → 导入）。',
  'Eşleşen snippet yok': '无匹配的代码片段',
  '{n} Snippet': ({ n }) => `${n} 个代码片段`,
  Genel: '通用',

  // Snippet düzenleyici
  'Değişiklikler Kaydedilmedi': '未保存的更改',
  'Bu snippetteki kaydedilmemiş değişiklikler silinsin mi?':
    '要放弃此代码片段未保存的更改吗？',
  'Değişiklikleri Sil': '放弃更改',
  'Düzenlemeye Dön': '继续编辑',
  'Snippet Silinsin Mi?': '删除代码片段？',
  '"{name}" kalıcı olarak silinir. Bağlanınca çalıştırma listelerinden de çıkar.':
    '“{name}”将被永久删除，也会从连接时运行列表中移除。',
  Sil: '删除',
  'Snippetler sağ panelde gruplarına göre listelenir; tıklayınca etkin terminalde çalışır.':
    '代码片段在右侧面板中按分组列出；点击即可在当前终端中运行。',
  'Snippet Ara': '搜索代码片段',
  'Yeni Snippet': '新建代码片段',
  'Henüz snippet yok': '暂无代码片段',
  Ad: '名称',
  'Ör. App Server 1 Log': '例如：App Server 1 Log',
  Grup: '分组',
  Komut: '命令',
  'Birden çok satır yazılabilir; her satır ayrı komut olarak gönderilir. Kaydetmek için Ctrl+Enter.':
    '可输入多行；每行将作为单独命令发送。按 Ctrl+Enter 保存。',
  Vazgeç: '取消',
  Kaydet: '保存',
  '{snippets} snippet · {groups} grup': ({ snippets, groups }) =>
    `${snippets} 个代码片段 · ${groups} 个分组`
}
