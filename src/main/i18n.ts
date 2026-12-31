import { store } from './store'

type Language = 'zh' | 'en' | 'tr'
type Params = Record<string, string | number>

/**
 * Ana sürecin kullanıcıya görünen iletileri (giriş hataları, dosya pencereleri). Kaynak metin Türkçedir ve anahtar
 * olarak kullanılır; dil, arayüzde son seçilen dildir (hiç seçilmediyse İngilizce).
 */
const EN: Record<string, string> = {
  '{url} bir JumpServer sunucusu gibi yanıt vermedi (HTTP {status}).':
    '{url} did not respond like a JumpServer server (HTTP {status}).',
  'zaman aşımı': 'timed out',
  bağlanılamadı: 'connection failed',
  '{url} adresine ulaşılamadı ({reason}).': 'Could not reach {url} ({reason}).',
  'Oturum süresi doldu, yeniden giriş yapın.': 'Your session has expired. Please sign in again.',
  'Geçerli bir sunucu adresi girin.': 'Enter a valid server address.',
  'Sunucu adresi girin.': 'Enter a server address.',
  'Giriş sayfası açılamadı ({description}): {url}':
    'Could not open the sign-in page ({description}): {url}',
  'Sunucu adresi girilmedi.': 'No server address has been entered.',
  'Sunucuya ulaşılamadı: {message}': 'Could not reach the server: {message}',
  'Oturum süresi doldu': 'Session expired',
  'İndirme bulunamadı': 'Download not found',
  'indirilen-dosya': 'downloaded-file',
  'JumpDesk Dışa Aktarım Dosyası': 'JumpDesk Export File',
  'Dışa Aktar': 'Export',
  'İçe Aktar': 'Import',
  Pencere: 'Window',
  'Güncelleme denetlenemedi: {message}': 'Could not check for updates: {message}',
  'Güncelleme indirilemedi: {message}': 'Could not download the update: {message}',
  'Kurulum başlatılamadı: {message}': 'Could not start the installation: {message}',
  'Parola penceresi kapatıldı; güncelleme kurulmadı.':
    'The password window was closed; the update was not installed.',
  'JumpDesk bu oturumda yönetici yetkisi isteyemiyor. Tepsi simgesinden "Çıkış" ile kapatıp yeniden açın, sonra tekrar deneyin.':
    'JumpDesk cannot ask for administrator rights in this session. Quit it from the tray icon, open it again and retry.',
  'Yönetici yetkisi alınamadı; güncelleme kurulmadı.':
    'Administrator rights could not be obtained; the update was not installed.',
  'Güncelleme kurulamadı (çıkış kodu {code}).':
    'The update could not be installed (exit code {code}).',
  'Yapay zeka yanıt vermedi (zaman aşımı).': 'The AI provider did not respond (timed out).',
  'Yapay zeka sağlayıcısına ulaşılamadı: {message}': 'Could not reach the AI provider: {message}',
  'API anahtarı geçersiz ya da bu işlem için yetkisi yok.':
    'The API key is invalid or not authorized for this request.',
  'Model ya da adres bulunamadı.': 'Model or address not found.',
  'Sağlayıcının istek sınırına ulaşıldı; biraz sonra yeniden deneyin.':
    'The provider rate limit was reached; try again shortly.',
  'Yapay zeka isteği başarısız oldu (HTTP {status}): {detail}':
    'The AI request failed (HTTP {status}): {detail}',
  'Yapay zeka yanıtı okunamadı.': 'Could not read the AI response.',
  'Adres http:// ya da https:// ile başlamalı.': 'The address must start with http:// or https://.',
  'Bu sistemde şifreleme kullanılamıyor; API anahtarı kaydedilmedi.':
    'Encryption is not available on this system; the API key was not saved.',
  'Kayıtlı API anahtarı çözülemedi; anahtarı yeniden girin.':
    'The saved API key could not be decrypted; enter it again.',
  'Bir soru yazın.': 'Type a question.',
  'Yapay zeka ile autocomplete kapalı.': 'AI autocomplete is turned off.',
  'Yapay zeka ile snippet üretme kapalı.': 'AI snippet writing is turned off.',
  'Yapay zeka ile kural üretme kapalı.': 'AI rule writing is turned off.',
  'Yapay zeka ile seçili çıktıyı açıklama kapalı.':
    'AI explanation of selected output is turned off.',
  'Yapay zeka ile alarm açıklama kapalı.': 'AI alarm explanation is turned off.',
  'Snippet’in ne yapacağını yazın.': 'Describe what the snippet should do.',
  'Neyin yakalanacağını yazın.': 'Describe what should be caught.',
  'Açıklanacak metin boş.': 'There is no text to explain.',
  'Yapay zeka ayarları eksik. Ayarlar → Yapay Zeka bölümünü doldurun.':
    'AI settings are incomplete. Fill in Settings → AI.',
  'Yapay zeka isteği başarısız oldu.': 'The AI request failed.',
  'Bu kuruluş anahtarı bir çalışma alanına bağlı değil. "Çalışma Alanı Kimliği" alanına kullanılacak çalışma alanının kimliğini (wrkspc_…) girin ya da bir çalışma alanına ait anahtar kullanın.':
    'This organization key is not scoped to a workspace. Enter the ID of the workspace to use (wrkspc_…) in "Workspace ID", or use a key that belongs to a workspace.',
  '{field} geçerli değil.': '{field} is not valid.',
  'Model listesi alınamadı.': 'Could not get the model list.',
  'Geçersiz sağlayıcı': 'Invalid provider',
  'Geçersiz alan': 'Invalid field',
  'Çalışma Alanı Kimliği (İsteğe Bağlı)': 'Workspace ID (Optional)',
  Adres: 'Address',
  'Kaynak Adı': 'Resource Name',
  Model: 'Model',
  'Dağıtım Adı': 'Deployment Name',
  'Kayıtlı Düzenler': 'Saved Layouts',
  'Kayıtlı düzen yok': 'No saved layouts',
  'Klasörde düzen yok': 'No layouts in this folder',
  "JumpDesk'i Göster": 'Show JumpDesk',
  Çıkış: 'Quit',
  'Yetkisiz gönderici': 'Unauthorized sender',
  'Geçersiz parametre: {name}': 'Invalid parameter: {name}',
  'Geçersiz tema': 'Invalid theme'
}


/** 简体中文词典：键为土耳其语源文案，值为中文。 */
const ZH: Record<string, string> = {
  '{url} bir JumpServer sunucusu gibi yanıt vermedi (HTTP {status}).':
    '{url} 的响应不像 JumpServer 服务器（HTTP {status}）。',
  'zaman aşımı': '连接超时',
  bağlanılamadı: '连接失败',
  '{url} adresine ulaşılamadı ({reason}).': '无法访问 {url}（{reason}）。',
  'Oturum süresi doldu, yeniden giriş yapın.': '会话已过期，请重新登录。',
  'Geçerli bir sunucu adresi girin.': '请输入有效的服务器地址。',
  'Sunucu adresi girin.': '请输入服务器地址。',
  'Giriş sayfası açılamadı ({description}): {url}': '无法打开登录页（{description}）：{url}',
  'Sunucu adresi girilmedi.': '尚未输入服务器地址。',
  'Sunucuya ulaşılamadı: {message}': '无法连接服务器：{message}',
  'Oturum süresi doldu': '会话已过期',
  'İndirme bulunamadı': '未找到下载',
  'indirilen-dosya': '已下载文件',
  'JumpDesk Dışa Aktarım Dosyası': 'JumpDesk 导出文件',
  'Dışa Aktar': '导出',
  'İçe Aktar': '导入',
  Pencere: '窗口',
  'Güncelleme denetlenemedi: {message}': '检查更新失败：{message}',
  'Güncelleme indirilemedi: {message}': '下载更新失败：{message}',
  'Kurulum başlatılamadı: {message}': '无法启动安装：{message}',
  'Parola penceresi kapatıldı; güncelleme kurulmadı.': '密码窗口已关闭，未安装更新。',
  'JumpDesk bu oturumda yönetici yetkisi isteyemiyor. Tepsi simgesinden "Çıkış" ile kapatıp yeniden açın, sonra tekrar deneyin.':
    'JumpDesk 在此会话中无法请求管理员权限。请从托盘图标退出后重新打开，再重试。',
  'Yönetici yetkisi alınamadı; güncelleme kurulmadı.': '无法获取管理员权限，未安装更新。',
  'Güncelleme kurulamadı (çıkış kodu {code}).': '更新安装失败（退出代码 {code}）。',
  'Yapay zeka yanıt vermedi (zaman aşımı).': 'AI 服务无响应（超时）。',
  'Yapay zeka sağlayıcısına ulaşılamadı: {message}': '无法连接 AI 服务商：{message}',
  'API anahtarı geçersiz ya da bu işlem için yetkisi yok.': 'API 密钥无效，或无权执行此操作。',
  'Model ya da adres bulunamadı.': '未找到模型或地址。',
  'Sağlayıcının istek sınırına ulaşıldı; biraz sonra yeniden deneyin.':
    '已达到服务商的请求上限，请稍后重试。',
  'Yapay zeka isteği başarısız oldu (HTTP {status}): {detail}':
    'AI 请求失败（HTTP {status}）：{detail}',
  'Yapay zeka yanıtı okunamadı.': '无法读取 AI 响应。',
  'Adres http:// ya da https:// ile başlamalı.': '地址必须以 http:// 或 https:// 开头。',
  'Bu sistemde şifreleme kullanılamıyor; API anahtarı kaydedilmedi.':
    '此系统无法使用加密，API 密钥未保存。',
  'Kayıtlı API anahtarı çözülemedi; anahtarı yeniden girin.':
    '已保存的 API 密钥无法解密，请重新输入。',
  'Bir soru yazın.': '请输入问题。',
  'Yapay zeka ile autocomplete kapalı.': 'AI 自动补全已关闭。',
  'Yapay zeka ile snippet üretme kapalı.': 'AI 生成代码片段已关闭。',
  'Yapay zeka ile kural üretme kapalı.': 'AI 生成规则已关闭。',
  'Yapay zeka ile seçili çıktıyı açıklama kapalı.': 'AI 解释选中输出已关闭。',
  'Yapay zeka ile alarm açıklama kapalı.': 'AI 告警解释已关闭。',
  'Snippet’in ne yapacağını yazın.': '请描述代码片段要做什么。',
  'Neyin yakalanacağını yazın.': '请描述要捕获什么。',
  'Açıklanacak metin boş.': '要解释的文本为空。',
  'Yapay zeka ayarları eksik. Ayarlar → Yapay Zeka bölümünü doldurun.':
    'AI 设置不完整，请填写「设置 → AI」。',
  'Yapay zeka isteği başarısız oldu.': 'AI 请求失败。',
  'Bu kuruluş anahtarı bir çalışma alanına bağlı değil. "Çalışma Alanı Kimliği" alanına kullanılacak çalışma alanının kimliğini (wrkspc_…) girin ya da bir çalışma alanına ait anahtar kullanın.':
    '此组织密钥未绑定工作区。请在「工作区 ID」中填入要使用的工作区 ID（wrkspc_…），或改用属于某个工作区的密钥。',
  '{field} geçerli değil.': '{field} 无效。',
  'Model listesi alınamadı.': '无法获取模型列表。',
  'Geçersiz sağlayıcı': '无效的服务商',
  'Geçersiz alan': '无效字段',
  'Çalışma Alanı Kimliği (İsteğe Bağlı)': '工作区 ID（可选）',
  Adres: '地址',
  'Kaynak Adı': '资源名称',
  Model: '模型',
  'Dağıtım Adı': '部署名称',
  'Kayıtlı Düzenler': '已保存的布局',
  'Kayıtlı düzen yok': '没有已保存的布局',
  'Klasörde düzen yok': '此文件夹中没有布局',
  "JumpDesk'i Göster": '显示 JumpDesk',
  Çıkış: '退出',
  'Yetkisiz gönderici': '未授权的发送方',
  'Geçersiz parametre: {name}': '无效参数：{name}',
  'Geçersiz tema': '无效主题'
}

/** Ortam değişkeniyle sabitlenen dil (testler). */
function forcedLanguage(): Language | null {
  const value = process.env['JUMPDESK_LANGUAGE']
  return value === 'zh' || value === 'en' || value === 'tr' ? value : null
}

export function languageForced(): boolean {
  return forcedLanguage() !== null
}

export function currentLanguage(): Language {
  return forcedLanguage() ?? store.settings.language ?? 'zh'
}

export function mt(source: string, params?: Params): string {
  const language = currentLanguage()
  const text = language === 'tr' ? source : ((language === 'zh' ? ZH : EN)[source] ?? source)
  return params
    ? text.replace(/\{(\w+)\}/g, (m, k: string) => (k in params ? String(params[k]) : m))
    : text
}
