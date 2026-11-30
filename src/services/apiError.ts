import axios from 'axios'
export function apiError(error: unknown): string {
  if (!axios.isAxiosError(error)) return 'İşlem tamamlanamadı.'
  if (!error.response) return 'Sunucuya ulaşılamadı. Bağlantınızı kontrol edin.'
  switch (error.response.status) {
    case 400: return 'Girdiğiniz bilgileri kontrol edin.'
    case 409: return 'Bu bilgilerle işlem yapılamıyor. E-posta zaten kayıtlı olabilir.'
    case 401: return 'Kimlik doğrulaması başarısız veya oturum sona erdi.'
    case 403: return 'Bu işlem için yetkiniz bulunmuyor.'
    case 429: return 'Çok fazla istek gönderdiniz. Bir süre sonra tekrar deneyin.'
    default: return 'İşlem tamamlanamadı. Lütfen tekrar deneyin.'
  }
}
