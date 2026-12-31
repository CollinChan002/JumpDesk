import type { Dictionary } from '@/lib/i18n'

const plural = (n: unknown, one: string, many: string): string =>
  `${n} ${Number(n) === 1 ? one : many}`

export const serverStatus: Dictionary = {
  // Şerit ve ayrıntı kartı
  CPU: 'CPU',
  RAM: '内存',
  Disk: '磁盘',
  Load: '负载',
  '{n} gün': ({ n }) => plural(n, '天', '天'),
  '{n} sa': '{n} 小时',
  '{n} dk': '{n} 分钟',
  '{n} çekirdek': ({ n }) => plural(n, '核', '核'),
  Bellek: '内存',
  'Swap {used} / {total} GB': '交换空间 {used} / {total} GB',
  Diskler: '磁盘',
  'Yük (1 / 5 / 15 dk)': '负载（1 / 5 / 15 分钟）',
  'Açık Kalma Süresi': '运行时间',
  'Son güncelleme: {n} sn önce': '{n} 秒前更新',
  'Ayrıntıları Göster': '显示详情',
  'Geçmiş birikiyor…': '正在收集历史数据…',
  'Ortalama {value}': '平均 {value}',
  'En yüksek {value}': '峰值 {value}',
  'CPU Geçmişi': 'CPU 历史',
  'Bellek Geçmişi': '内存历史',
  Swap: '交换空间',
  Yük: '负载',
  'Çekirdek başına kullanım': '每核使用率',
  'cpu{n} Geçmişi': 'cpu{n} 历史',
  'En çok CPU kullananlar': 'CPU 占用最高的进程',
  'En çok bellek kullananlar': '内存占用最高的进程',
  'Durumu Göster': '显示状态',
  'Sunucu durumu alınamadı: kabuk entegrasyonu kurulamadı (bash ya da zsh, base64 ve gzip gerekir).':
    '无法获取服务器状态：Shell 集成未能建立（需要 bash 或 zsh、base64 和 gzip）。',
  'Oturumu Yeniden Bağlayıp Sunucu Durumunu Başlat':
    '重新连接会话并启动服务器状态',
  'Yeniden Bağlantı Gerekiyor': '需要重新连接',
  'Sunucu durumu yeni bağlantıyla başlar. Oturum yeniden bağlanınca terminaldeki çıktı silinir ve sunucuda çalışan komutlar sonlanır. Yeniden bağlanılsın mı?':
    '服务器状态将随新连接启动。重新连接会话将清除终端输出，并终止服务器上正在运行的命令。现在重新连接吗？',
  Evet: '是',
  Hayır: '否',

  // Ayarlar → Sunucu Durumu
  'Sunucu Durumu': '服务器状态',
  'Bağlı sunucuların CPU, bellek, disk ve yük bilgisi.':
    '已连接服务器的 CPU、内存、磁盘和负载信息。',
  'Sunucu Durum Şeridi': '服务器状态栏',
  'Linux sunucularda CPU, bellek, disk ve yük bilgisi başlığın altındaki şeritte gösterilir; çipe tıklayınca ayrıntılar açılır.':
    '在标题下方的状态栏中显示 Linux 服务器的 CPU、内存、磁盘和负载；点击标签可查看详情。',
  'Yenileme Aralığı': '刷新间隔',
  'Yeni bağlantılarda geçerlidir.': '适用于新连接。',
  '{n} sn': '{n} 秒',
  'Ölçümü, bağlanınca sunucuda arka planda çalışan küçük bir döngü yapar; sunucuya hiçbir şey kurulmaz ve bilgiler yalnız bu uygulamada gösterilir. Tam ekran programlar (vim, less, top) açıkken ölçüm durur. Ayarı açmadan önce bağlanılan oturumlarda şeritteki "Durumu Göster" oturumu yeniden bağlayarak başlatır; ayar kapatılınca açık oturumlardaki ölçüm oturum bitene kadar sürer.':
    '连接时在服务器后台启动的一个小循环负责测量；不会在服务器上安装任何东西，数据仅在本应用中显示。全屏程序（vim、less、top）打开时测量暂停。对于开启此设置之前建立的会话，点击状态栏中的“显示状态”将重新连接会话以启动测量；关闭此设置后，已打开会话中的测量将持续到会话结束。'
}
