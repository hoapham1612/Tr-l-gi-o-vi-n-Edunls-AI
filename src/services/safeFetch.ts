/**
 * EDUNLS AI - Safe API Fetch Client Layer
 * 
 * Tuân thủ nghiêm ngặt quy định:
 * 1. Kiểm tra HTTP Status & Content-Type trước khi đọc/phân tích dữ liệu.
 * 2. Tuyệt đối không gọi response.json() khi phản hồi là HTML (<!doctype...).
 * 3. Tự động phục hồi (retry tối đa 2 lần với exponential backoff) cho lỗi mạng/máy chủ tạm thời (502, 503, 504, Timeout).
 * 4. Không thử lại vô hạn; không tự động thử lại với lỗi xác thực (401, 403) hoặc cấu hình sai.
 * 5. Chống gửi trùng yêu cầu khi yêu cầu trước vẫn đang được xử lý.
 * 6. Thông báo lỗi sư phạm, thân thiện cho giáo viên:
 *    "Không nhận được phản hồi dữ liệu hợp lệ từ dịch vụ AI. Vui lòng thử lại. Nếu lỗi tiếp diễn, hãy kiểm tra kết nối hoặc cấu hình API."
 * 7. Bảo mật: Không in lộ API key, token hoặc dữ liệu nhạy cảm trong console log.
 */

export interface SafeFetchOptions extends RequestInit {
  retries?: number;
  retryDelayMs?: number;
  timeoutMs?: number;
}

// Bộ khóa chống gửi trùng lặp yêu cầu đang xử lý (In-flight Request Deduplication)
const inFlightRequests = new Set<string>();

export async function safeApiFetch<T = any>(
  url: string,
  options: SafeFetchOptions = {}
): Promise<T> {
  const {
    retries = 2,
    retryDelayMs = 1500,
    timeoutMs = 65000,
    ...fetchOptions
  } = options;

  // Khóa chống gửi trùng yêu cầu
  const requestKey = `${fetchOptions.method || 'GET'}:${url}:${typeof fetchOptions.body === 'string' ? fetchOptions.body.slice(0, 100) : ''}`;
  if (inFlightRequests.has(requestKey)) {
    throw new Error('Yêu cầu trước đó vẫn đang được xử lý. Vui lòng đợi trong giây lát...');
  }

  inFlightRequests.add(requestKey);

  // Chuẩn hóa URL tương đối cho cả môi trường Trình duyệt và Node.js / SSR
  let targetUrl = url;
  if (url.startsWith('/')) {
    if (typeof window !== 'undefined' && window.location && window.location.origin) {
      targetUrl = `${window.location.origin}${url}`;
    } else {
      targetUrl = `http://127.0.0.1:3000${url}`;
    }
  }

  let lastError: Error | null = null;
  const maxAttempts = 1 + Math.max(0, retries);

  try {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

      try {
        const response = await fetch(targetUrl, {
          ...fetchOptions,
          signal: controller.signal,
          headers: {
            Accept: 'application/json, text/plain, */*',
            ...(fetchOptions.headers || {}),
          },
        });

        clearTimeout(timeoutId);

        const status = response.status;
        const contentType = (response.headers.get('content-type') || '').toLowerCase();
        const isHtml = contentType.includes('text/html') || contentType.includes('application/xhtml+xml');

        // BƯỚC 1 & 2: Nếu phản hồi là HTML (ví dụ trang SPA index.html hoặc trang lỗi 502/504)
        if (isHtml) {
          const rawHtml = await response.text();
          const cleanSnippet = rawHtml.slice(0, 150).replace(/\s+/g, ' ').trim();
          console.warn(`[SafeFetch] Nhận HTML thay vì JSON từ ${url} (HTTP ${status}):`, cleanSnippet);

          // Nếu lỗi xác thực hoặc 404
          if (status === 401 || status === 403) {
            throw new Error(`Lỗi xác thực API (${status}). Vui lòng kiểm tra quyền truy cập hoặc cấu hình API.`);
          }
          if (status === 404) {
            throw new Error(`Dịch vụ API tại '${url}' chưa sẵn sàng (404). Vui lòng thử lại sau giây lát.`);
          }

          // Lỗi HTML chung từ server/proxy
          throw new Error(
            'Không nhận được phản hồi dữ liệu hợp lệ từ dịch vụ AI. Vui lòng thử lại. Nếu lỗi tiếp diễn, hãy kiểm tra kết nối hoặc cấu hình API.'
          );
        }

        // BƯỚC 3: Đọc nội dung phản hồi dạng chuỗi an toàn
        const rawText = await response.text();

        // Kiểm tra xem chuỗi có bắt đầu bằng thẻ HTML '<!doctype' hoặc '<html' không (kể cả khi header không ghi rõ)
        const trimmed = (rawText || '').trim();
        if (trimmed.startsWith('<') || trimmed.toLowerCase().startsWith('<!doctype')) {
          console.warn(`[SafeFetch] Nội dung phản hồi bắt đầu bằng HTML tag từ ${url}:`, trimmed.slice(0, 100));
          throw new Error(
            'Không nhận được phản hồi dữ liệu hợp lệ từ dịch vụ AI. Vui lòng thử lại. Nếu lỗi tiếp diễn, hãy kiểm tra kết nối hoặc cấu hình API.'
          );
        }

        // BƯỚC 4: Phân tích JSON an toàn
        let parsedData: any = null;
        if (trimmed) {
          try {
            // Tự động gỡ bỏ markdown codeblock nếu có (```json ... ```)
            let jsonString = trimmed;
            if (jsonString.startsWith('```json')) {
              jsonString = jsonString.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
            } else if (jsonString.startsWith('```')) {
              jsonString = jsonString.replace(/^```\s*/, '').replace(/```\s*$/, '').trim();
            }
            parsedData = JSON.parse(jsonString);
          } catch (jsonErr: any) {
            console.warn(`[SafeFetch] Lỗi phân tích cú pháp JSON từ ${url}:`, trimmed.slice(0, 150));
            throw new Error(
              'Không nhận được phản hồi dữ liệu hợp lệ từ dịch vụ AI. Vui lòng thử lại. Nếu lỗi tiếp diễn, hãy kiểm tra kết nối hoặc cấu hình API.'
            );
          }
        }

        // BƯỚC 5: Xử lý HTTP status lỗi
        if (!response.ok) {
          const serverError =
            parsedData?.error ||
            parsedData?.message ||
            `Lỗi dịch vụ máy chủ (HTTP ${status})`;

          // Lỗi xác thực -> Không thử lại
          if (status === 401 || status === 403) {
            throw new Error(`Lỗi xác thực API (${status}): ${serverError}`);
          }

          throw new Error(serverError);
        }

        if (parsedData === null || parsedData === undefined) {
          throw new Error('Máy chủ phản hồi rỗng, không có dữ liệu trả về.');
        }

        // Thành công!
        return parsedData as T;
      } catch (err: any) {
        clearTimeout(timeoutId);
        lastError = err;

        const isAbort = err.name === 'AbortError' || err.message?.includes('aborted');
        const isAuthError =
          err.message?.includes('xác thực') ||
          err.message?.includes('401') ||
          err.message?.includes('403') ||
          err.message?.includes('Chưa cấu hình GEMINI_API_KEY');

        // TUYỆT ĐỐI KHÔNG thử lại với lỗi xác thực hoặc lỗi cấu hình sai
        if (isAuthError) {
          throw err;
        }

        // Nếu còn lượt thử lại và là lỗi mạng/máy chủ tạm thời
        if (attempt < maxAttempts) {
          const backoff = retryDelayMs * attempt;
          console.warn(`[SafeFetch] Lần thử ${attempt} thất bại (${err.message}). Đang tự động thử lại sau ${backoff}ms...`);
          await new Promise((resolve) => setTimeout(resolve, backoff));
          continue;
        }

        if (isAbort) {
          throw new Error('Thời gian chờ phản hồi từ máy chủ AI quá hạn (timeout). Vui lòng thử lại.');
        }

        throw err;
      }
    }
  } finally {
    inFlightRequests.delete(requestKey);
  }

  throw (
    lastError ||
    new Error('Không nhận được phản hồi dữ liệu hợp lệ từ dịch vụ AI. Vui lòng thử lại. Nếu lỗi tiếp diễn, hãy kiểm tra kết nối hoặc cấu hình API.')
  );
}
