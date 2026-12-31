import type { Dictionary } from '@/lib/i18n'

export const ai: Dictionary = {
  // Sağlayıcılar ve alanlar (src/shared/ai.ts)
  'Anthropic (Claude)': 'Anthropic (Claude)',
  OpenAI: 'OpenAI',
  'Google Gemini': 'Google Gemini',
  'Azure OpenAI': 'Azure OpenAI',
  'Yerel Model Sunucusu': '本地模型服务器',
  'Claude modelleri; anahtar console.anthropic.com adresinden alınır.':
    'Claude 模型；密钥可在 console.anthropic.com 获取。',
  'OpenAI modelleri; anahtar platform.openai.com adresinden alınır.':
    'OpenAI 模型；密钥可在 platform.openai.com 获取。',
  'Gemini modelleri; anahtar aistudio.google.com adresinden alınır.':
    'Gemini 模型；密钥可在 aistudio.google.com 获取。',
  'Kurumunuzun Azure OpenAI kaynağı.': '您所在机构的 Azure OpenAI 资源。',
  'Ollama, LM Studio, vLLM gibi kendi bilgisayarınızda ya da kurum içinde çalışan, OpenAI API biçimini konuşan bir sunucu.':
    '在您的电脑或机构内部运行、兼容 OpenAI API 格式的服务器，如 Ollama、LM Studio 或 vLLM。',
  'API Anahtarı': 'API 密钥',
  'API Anahtarı (İsteğe Bağlı)': 'API 密钥（可选）',
  'Çalışma Alanı Kimliği (İsteğe Bağlı)': '工作区 ID（可选）',
  'wrkspc_…': 'wrkspc_…',
  'Bir çalışma alanına bağlı olmayan kuruluş anahtarlarında gerekir: console.anthropic.com → Settings → Workspaces.':
    '未绑定工作区的机构密钥需要填写：console.anthropic.com → Settings → Workspaces。',
  Model: '模型',
  'Kaynak Adı': '资源名称',
  'sirket-openai': 'company-openai',
  'Azure portalındaki Azure OpenAI kaynağınızın adı; istekler https://<kaynak adı>.openai.azure.com adresine gider. Tam adres de yazılabilir.':
    '您在 Azure 门户中的 Azure OpenAI 资源名称；请求将发送至 https://<资源名称>.openai.azure.com。也可以填写完整地址。',
  'Dağıtım Adı': '部署名称',
  "Azure AI Foundry'de modele verdiğiniz dağıtım adı.":
    '您在 Azure AI Foundry 中为模型设置的部署名称。',
  Adres: '地址',
  'sk-ant-…': 'sk-ant-…',
  'sk-…': 'sk-…',
  'AIza…': 'AIza…',
  'https://<kaynak>.openai.azure.com': 'https://<resource>.openai.azure.com',
  'http://localhost:11434/v1': 'http://localhost:11434/v1',
  'llama3.1': 'llama3.1',

  // Ayarlar → Yapay Zeka
  'Yapay Zeka': 'AI',
  'Yapay zeka sağlayıcısı ve yapay zeka ile çalışan özellikler.':
    'AI 服务商及 AI 驱动的功能。',
  Sağlayıcı: '服务商',
  Kullanma: '不使用',
  'Yapay zeka özellikleri kapalı.': 'AI 功能已关闭。',
  'Kayıtlı (gizli)': '已保存（已隐藏）',
  Değiştir: '更改',
  Kaldır: '移除',
  'Bağlantıyı Dene': '测试连接',
  'Model Listesini Yenile': '刷新模型列表',
  '{n} model': ({ n }) => `${n} 个模型`,
  'Model seçin': '选择模型',
  'Model listesi için önce adresi girin.': '请先输入地址，再加载模型列表。',
  'Model listesi için önce API anahtarını kaydedin.':
    '请先保存 API 密钥，再加载模型列表。',
  'Bağlantı çalışıyor: {n} komut önerisi alındı.': ({ n }) =>
    `连接正常：已收到 ${n} 条命令建议。`,
  'Bu sistemde işletim sisteminin anahtar deposu bulunamadı; API anahtarı yalnız zayıf şifrelemeyle saklanır.':
    '未找到操作系统的密钥库；API 密钥只能以弱加密方式保存。',
  'Yapay Zeka Özellikleri': 'AI 功能',
  'Yapay Zeka ile Autocomplete': 'AI 自动补全',
  'Terminalde Ctrl+Space ile açılan önerilerde yapay zekaya sorabilirsiniz (iki kez Ctrl+Space). Yanıt, seçip komut satırına yazabileceğiniz komut seçenekleri olarak gelir; komut siz Enter’a basmadan çalışmaz.':
    '可在终端中通过 Ctrl+Space 打开的建议里向 AI 提问（连按两次 Ctrl+Space）。回答会以命令选项的形式返回，您可选择并写入命令行；在您按 Enter 之前，命令不会运行。',
  'Bu bölümdeki bilgiler dışa aktarılmaz. API anahtarı işletim sisteminin anahtar deposuyla şifrelenip yalnız sizin kullanıcınıza kaydedilir ve ekrana geri getirilmez. Yapay zekaya sunucudan hiçbir veri gönderilmez; yalnız sorunuz, bu oturumdaki önceki sorularınız ve sunucunun türü (ör. Linux) gider.':
    '本节内容不会被导出。API 密钥使用操作系统的密钥库加密，仅为您的用户保存，且不会再显示。服务器上的任何数据都不会发送给 AI；仅发送您的问题、本会话中此前的问题以及服务器类型（如 Linux）。',

  // Terminal: yapay zekaya sorma
  'Yapay zekaya sor…': '向 AI 提问…',
  'Yapay Zekaya Sor': '向 AI 提问',
  'Ne yapmak istiyorsunuz? (ör. kalan disk alanını göster)':
    '您想做什么？（如：显示剩余磁盘空间）',
  'Yapay Zekaya Sorulacak Metin': '向 AI 提出的问题',
  'Yapay zeka düşünüyor…': 'AI 正在思考…',
  'Ayarları Aç': '打开设置',
  Riskli: '高风险',
  Dikkat: '注意',
  'Bu soru için komut önerisi yok.': '此问题没有命令建议。',
  'Sorunuzu yazıp Enter’a basın; yanıt komut seçenekleri olarak gelir.':
    '输入问题并按 Enter；回答将以命令选项的形式返回。',
  'Enter sor · ↑↓ seç · Enter / Tab yaz · Esc kapat · Sunucudan veri gönderilmez':
    'Enter 提问 · ↑↓ 选择 · Enter / Tab 写入 · Esc 关闭 · 不发送服务器数据',
  'Devam sorusu yazın ya da ↑↓ ile seçip Enter’a basın':
    '输入追问，或用 ↑↓ 选择并按 Enter',
  '+{n} önceki soru bağlamda': ({ n }) =>
    `上下文中另有 ${n} 个此前的问题`,
  'Sohbeti Temizle': '清除对话',
  'Riskli Komut': '高风险命令',
  'Bu komut sunucuda geri alınamaz değişiklikler yapabilir ya da güvenliği etkileyebilir: {command}. Komut yalnız komut satırına yazılır; çalıştırmak için ayrıca Enter gerekir.':
    '此命令可能在服务器上造成不可撤销的更改，或影响其安全性：{command}。它仅会写入命令行；如需运行，仍须按 Enter。',
  'Yine de Yaz': '仍要写入',
  'Model listesi yükleniyor…': '正在加载模型列表…',
  'Sağlayıcı kullanılabilir model döndürmedi.': '服务商未返回可用模型。',
  'Kullanmak için önce aşağıda bir sağlayıcı seçip alanlarını doldurun.':
    '如需使用，请先在下方选择服务商并填写其字段。',
  'Yapay Zeka Sağlayıcısı': 'AI 服务商',
  açıkla: '解释',
  Açıkla: '解释',
  'Alarmı Yapay Zekaya Sor': '向 AI 询问此告警',
  'Aşağıdaki metin {provider} sağlayıcısına gönderilecek. Göndermeden önce parola, anahtar gibi gizli bilgi içermediğinden emin olun.':
    '以下文本将发送至 {provider}。发送前请确认其中不包含密码、密钥等敏感信息。',
  'Bu bölümdeki bilgiler dışa aktarılmaz. API anahtarı işletim sisteminin anahtar deposuyla şifrelenip yalnız sizin kullanıcınıza kaydedilir ve ekrana geri getirilmez. Yapay zekaya sunucudan kendiliğinden hiçbir veri gönderilmez: yazdıklarınız ve sunucunun türü (ör. Linux) gider; terminal metni yalnız açıklama özelliklerinde, gönderilecek metni görüp onayladığınızda gider.':
    '本节内容不会被导出。API 密钥使用操作系统的密钥库加密，仅为您的用户保存，且不会再显示。服务器数据绝不会自动发送给 AI：仅发送您输入的内容和服务器类型（如 Linux）；终端文本仅在解释功能中、且经您查看并确认待发送文本后才会发送。',
  'Bu metin için açıklama gelmedi.': '未收到此文本的解释。',
  'Bu tarif için kural önerisi yok.': '此描述没有规则建议。',
  'Bu tarif için snippet önerisi yok.': '此描述没有代码片段建议。',
  'Ek Soru': '附加问题',
  'Ek soru (isteğe bağlı), ör. Bu hatayı nasıl düzeltirim?':
    '附加问题（可选），如：如何修复此错误？',
  Gönder: '发送',
  'Gönderilecek Metin': '待发送文本',
  'Komut Satırına Yaz': '写入命令行',
  'Komut Satırına Yaz (Çalıştırmaz)': '写入命令行（不运行）',
  'Komutu Yapay Zekaya Açıklat': '让 AI 解释此命令',
  Kullan: '使用',
  'Kural Öner': '建议规则',
  '{lines} satır · {chars} karakter': '{lines} 行 · {chars} 个字符',
  'Neyi yakalamak istiyorsunuz? ör. Java bellek hataları ve bağlantı reddi':
    '您想捕获什么？如：Java 内存错误和连接被拒绝',
  'Onayla Çıktı Gönderir': '确认后发送输出',
  Öner: '建议',
  'Önerilen Komutlar': '建议的命令',
  'Önerilen Kurallar': '建议的规则',
  'Önerilen Snippetler': '建议的代码片段',
  'Örnek Satır': '示例行',
  'Örnek satırda eşleşiyor': '与示例行匹配',
  'Örnek satırda eşleşmiyor': '与示例行不匹配',
  'Örnek satır (isteğe bağlı)': '示例行（可选）',
  'Seçili metnin açıklaması.': '所选文本的解释。',
  'Seçimi Yapay Zekaya Sor': '向 AI 询问所选内容',
  'Snippet Tarifi': '代码片段描述',
  '{source} oturumundaki metnin açıklaması.': '来自 {source} 会话的文本解释。',
  'Yakalanacak Şeyin Tarifi': '待捕获内容的描述',
  'Yalnız ilk {n} karakter gönderilir.': '仅发送前 {n} 个字符。',
  'Yapay zekaya tarif edin: ör. nginx hata logunu canlı izle':
    '向 AI 描述：如实时跟踪 nginx 错误日志',
  'Yapay Zekayla Kural Oluştur': '用 AI 创建规则',
  'Yeniden Sor': '重新提问',
  'Snippet Üretme Ve Açıklama': '代码片段生成与解释',
  'Snippet düzenleyicide ne yapmasını istediğinizi yazın; yapay zeka ad ve komut önerir. Yazdığınız komutu açıklatabilirsiniz.':
    '在代码片段编辑器中描述代码片段应实现的功能；AI 会建议名称和命令。您也可以让 AI 解释您已编写的命令。',
  'Alarm Ve Vurgu Kuralı Üretme': '告警与高亮规则生成',
  'Neyi yakalamak istediğinizi tarif edin; yapay zeka kelime ya da düzenli ifade önerir. Örnek satır verirseniz o da gönderilir ve öneriler onunla denenir.':
    '描述您想捕获的内容；AI 会建议关键词或正则表达式。如果您提供示例行，它也会被发送，并用于测试这些建议。',
  'Seçili Çıktıyı Açıklama': '所选输出解释',
  'Terminalde metin seçince çıkan “Açıkla” düğmesiyle seçili metin, siz gönderilecek metni görüp onayladıktan sonra yapay zekaya gider; açıklama ve inceleme komutları gelir.':
    '在终端中选择文本后，点击出现的“解释”按钮，所选文本将在您查看并确认后发送给 AI；随后会返回解释和排查命令。',
  'Alarm Olayını Açıklama': '告警解释',
  'Alarmlar panelindeki olayda “Yapay Zekaya Sor” ile alarm satırı ve öncesindeki birkaç satır, onayınızdan sonra yapay zekaya gider.':
    '在告警面板的事件上点击“向 AI 提问”，告警行及其前几行将在您确认后发送给 AI。',
  'Yeniden Dene': '重试'
}
