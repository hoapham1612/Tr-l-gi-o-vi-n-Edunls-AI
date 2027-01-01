// Google Drive, Google Identity Services (GIS), and Google Picker API Integration
// Comprehensive diagnostics, error classification, and secure in-memory handling

declare global {
  interface Window {
    google?: any;
    gapi?: any;
  }
}

const STORAGE_KEY_CLIENT_ID = 'edunls_drive_client_id';
const STORAGE_KEY_API_KEY = 'edunls_drive_api_key';
const STORAGE_KEY_APP_ID = 'edunls_drive_app_id';

export interface GoogleDriveConfig {
  clientId: string;
  apiKey: string;
  appId?: string;
}

export interface GoogleDrivePickedFile {
  id: string;
  name: string;
  mimeType: string;
  sizeBytes?: number;
  url?: string;
  lastEditedUtc?: number;
}

export interface ApiKeyDiagnosticResult {
  isValid: boolean;
  status:
    | 'valid_gateway'
    | 'invalid_key'
    | 'referrer_blocked'
    | 'service_disabled'
    | 'service_restricted'
    | 'network_error'
    | 'unknown_error';
  message: string;
  suggestedAction: string;
  httpStatus?: number;
  rawReason?: string;
  rawDetails?: string;
}

export interface DiagnosticStep {
  id: string;
  name: string;
  status: 'pending' | 'running' | 'success' | 'warning' | 'error';
  summary: string;
  detail?: string;
  actionableHelp?: string;
}

// In-memory access token storage (NEVER persisted to localStorage or backend DB)
let inMemoryAccessToken: string | null = null;
let tokenExpiresAt: number = 0;

/**
 * Sanitize API Key by removing whitespace, linebreaks, and invisible characters
 */
export function sanitizeApiKey(key: string): string {
  if (!key) return '';
  return key.trim().replace(/[\s\r\n\t\u200B-\u200D\uFEFF]/g, '');
}

/**
 * Sanitize Client ID by removing whitespace and linebreaks
 */
export function sanitizeClientId(id: string): string {
  if (!id) return '';
  return id.trim().replace(/[\s\r\n\t\u200B-\u200D\uFEFF]/g, '');
}

/**
 * Extract numerical Google Cloud Project Number (App ID) from Client ID
 * e.g., "292777863353-xxxxx.apps.googleusercontent.com" -> "292777863353"
 */
export function extractProjectNumber(clientId: string): string {
  if (!clientId) return '';
  const match = clientId.trim().match(/^(\d+)-/);
  return match ? match[1] : '';
}

/**
 * Mask secret strings for secure UI display and logging (prevents credential exposure)
 */
export function maskSecret(secret: string): string {
  if (!secret) return '(chưa cấu hình)';
  const trimmed = secret.trim();
  if (trimmed.length <= 8) return '****';
  return `${trimmed.slice(0, 6)}...${trimmed.slice(-4)}`;
}

/**
 * Validate Client ID format
 */
export function validateClientIdFormat(clientId: string): {
  isValid: boolean;
  projectNumber: string;
  message: string;
} {
  const clean = sanitizeClientId(clientId);
  if (!clean) {
    return { isValid: false, projectNumber: '', message: 'Chưa nhập OAuth Client ID.' };
  }
  const projectNumber = extractProjectNumber(clean);
  const isGoogleClient = clean.includes('.apps.googleusercontent.com');

  if (!projectNumber || !isGoogleClient) {
    return {
      isValid: false,
      projectNumber: projectNumber || '',
      message:
        'Client ID không đúng định dạng chuẩn Web Application của Google (cần có dạng: [ProjectNumber]-[hash].apps.googleusercontent.com).',
    };
  }

  return {
    isValid: true,
    projectNumber,
    message: `Định dạng Client ID hợp lệ. Project Number: ${projectNumber}`,
  };
}

/**
 * Validate API Key format
 */
export function validateApiKeyFormat(apiKey: string): {
  isValid: boolean;
  masked: string;
  message: string;
} {
  const clean = sanitizeApiKey(apiKey);
  if (!clean) {
    return { isValid: false, masked: '', message: 'Chưa nhập Google API Key.' };
  }
  if (!clean.startsWith('AIza') || clean.length < 35) {
    return {
      isValid: false,
      masked: maskSecret(clean),
      message: 'API Key không đúng định dạng của Google Cloud (thường bắt đầu bằng "AIza" và dài khoảng 39 ký tự).',
    };
  }
  return {
    isValid: true,
    masked: maskSecret(clean),
    message: `Định dạng API Key hợp lệ (${maskSecret(clean)}).`,
  };
}

/**
 * Get saved Google Drive config (Client ID, API Key, App ID)
 */
export function getSavedDriveConfig(): GoogleDriveConfig {
  const clientId = sanitizeClientId(localStorage.getItem(STORAGE_KEY_CLIENT_ID) || '');
  const apiKey = sanitizeApiKey(localStorage.getItem(STORAGE_KEY_API_KEY) || '');
  let appId = (localStorage.getItem(STORAGE_KEY_APP_ID) || '').trim();
  if (!appId && clientId) {
    appId = extractProjectNumber(clientId);
  }
  return { clientId, apiKey, appId: appId || '343227589705' };
}

/**
 * Save Google Drive credentials locally in browser with strict sanitization
 */
export function saveDriveConfig(clientId: string, apiKey: string, appId?: string): void {
  const cleanClientId = sanitizeClientId(clientId);
  const cleanApiKey = sanitizeApiKey(apiKey);
  const inferredAppId =
    (appId || '').trim().replace(/\D/g, '') ||
    extractProjectNumber(cleanClientId) ||
    '343227589705';

  localStorage.setItem(STORAGE_KEY_CLIENT_ID, cleanClientId);
  localStorage.setItem(STORAGE_KEY_API_KEY, cleanApiKey);
  localStorage.setItem(STORAGE_KEY_APP_ID, inferredAppId);
}

/**
 * Clear saved credentials
 */
export function clearDriveConfig(): void {
  localStorage.removeItem(STORAGE_KEY_CLIENT_ID);
  localStorage.removeItem(STORAGE_KEY_API_KEY);
  localStorage.removeItem(STORAGE_KEY_APP_ID);
  inMemoryAccessToken = null;
  tokenExpiresAt = 0;
}

/**
 * Check if GIS (Google Identity Services) library is loaded in window
 */
export function isGisLoaded(): boolean {
  return typeof window !== 'undefined' && !!window.google?.accounts?.oauth2;
}

/**
 * Check if Google API (gapi) library is loaded in window
 */
export function isGapiLoaded(): boolean {
  return typeof window !== 'undefined' && !!window.gapi;
}

/**
 * Get current in-memory access token if still fresh
 */
export function getValidAccessToken(): string | null {
  if (inMemoryAccessToken && Date.now() < tokenExpiresAt - 60000) {
    return inMemoryAccessToken;
  }
  return null;
}

/**
 * Wait until Google Identity Services (GIS) library is loaded
 */
export async function waitForGis(timeoutMs: number = 8000): Promise<void> {
  if (isGisLoaded()) return;
  const start = Date.now();
  while (!window.google?.accounts?.oauth2) {
    if (Date.now() - start > timeoutMs) {
      throw new Error(
        'Không thể nạp thư viện Google Identity Services (GIS). Thầy Cô vui lòng kiểm tra kết nối mạng hoặc thử tải lại trang.'
      );
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
}

/**
 * Wait until Google API Client (GAPI) library is loaded and initialize Picker module
 */
export async function waitForGapiPicker(timeoutMs: number = 8000): Promise<void> {
  const start = Date.now();
  while (!window.gapi) {
    if (Date.now() - start > timeoutMs) {
      throw new Error(
        'Không thể tải thư viện Google API (gapi). Thầy Cô vui lòng kiểm tra kết nối mạng hoặc thử tải lại trang.'
      );
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }

  if (window.google?.picker) {
    return;
  }

  return new Promise((resolve, reject) => {
    window.gapi.load('picker', {
      callback: () => resolve(),
      onerror: () => reject(new Error('Lỗi nạp module Google Picker từ gapi.')),
      timeout: 6000,
      ontimeout: () => reject(new Error('Hết thời gian chờ nạp Google Picker module.')),
    });
  });
}

/**
 * Test Google API Key validity against Google's API Gateway directly from current origin.
 * Accurately diagnoses:
 * - API_KEY_INVALID (400)
 * - API_KEY_HTTP_REFERRER_BLOCKED (403)
 * - SERVICE_DISABLED (403)
 * - API_KEY_SERVICE_BLOCKED (403)
 * - Accepts 401 UNAUTHENTICATED as gateway acceptance for Drive API key
 */
export async function testApiKeyDiagnostics(apiKey: string): Promise<ApiKeyDiagnosticResult> {
  const sanitized = sanitizeApiKey(apiKey);
  if (!sanitized) {
    return {
      isValid: false,
      status: 'invalid_key',
      message: 'Chưa nhập API Key.',
      suggestedAction: 'Vui lòng dán Google API Key từ Google Cloud Console vào ô nhập.',
    };
  }

  try {
    const origin = window.location.origin;
    // We send a request to Google Drive API v3 about endpoint with the key
    const url = `https://www.googleapis.com/drive/v3/about?fields=kind&key=${encodeURIComponent(sanitized)}`;
    const res = await fetch(url, {
      method: 'GET',
    });

    // If 200 OK (unlikely without bearer, but if public endpoint succeeds)
    if (res.ok) {
      return {
        isValid: true,
        status: 'valid_gateway',
        httpStatus: res.status,
        message: 'API Key hoàn toàn hợp lệ và được Google API Gateway chấp nhận từ Origin hiện tại!',
        suggestedAction:
          'API Key đã thông suốt qua cổng kiểm soát HTTP Referrer. Bước tiếp theo cần đảm bảo OAuth Client ID và Google Picker được kích hoạt đúng.',
      };
    }

    const data = await res.json().catch(() => ({}));
    const errorObj = data.error || {};
    const reason =
      errorObj.errors?.[0]?.reason ||
      errorObj.details?.[0]?.reason ||
      errorObj.status ||
      '';
    const errorMsg = errorObj.message || `Lỗi HTTP ${res.status}`;

    // 400 Bad Request -> API Key syntax or character error
    if (
      res.status === 400 ||
      reason === 'API_KEY_INVALID' ||
      errorMsg.includes('API key not valid') ||
      errorMsg.includes('badRequest')
    ) {
      return {
        isValid: false,
        status: 'invalid_key',
        httpStatus: res.status,
        rawReason: reason || 'API_KEY_INVALID',
        rawDetails: errorMsg,
        message: 'Mã API Key không hợp lệ (sai ký tự, bị xóa hoặc copy thiếu).',
        suggestedAction:
          'Vào Google Cloud Console > APIs & Services > Credentials > sao chép lại chính xác API Key và dán lại.',
      };
    }

    // 403 Forbidden -> Restrictions check
    if (res.status === 403) {
      // 1. HTTP Referrer blocked
      if (
        reason === 'API_KEY_HTTP_REFERRER_BLOCKED' ||
        reason === 'ipRefererBlocked' ||
        errorMsg.toLowerCase().includes('referrer') ||
        errorMsg.toLowerCase().includes('referer')
      ) {
        return {
          isValid: false,
          status: 'referrer_blocked',
          httpStatus: res.status,
          rawReason: 'API_KEY_HTTP_REFERRER_BLOCKED',
          rawDetails: errorMsg,
          message: `API Key bị chặn bởi quy tắc giới hạn Website (HTTP Referrer)! Origin hiện tại: ${origin}`,
          suggestedAction: `Vào Google Cloud Console > Credentials > chọn API Key > Tại "Set application restrictions" (Websites), thêm dòng: ${origin}/* rồi nhấn Save (chờ 1-2 phút để Google cập nhật).`,
        };
      }

      // 2. Service Disabled (Google Drive API not enabled)
      if (
        reason === 'SERVICE_DISABLED' ||
        reason === 'accessNotConfigured' ||
        errorMsg.toLowerCase().includes('disabled') ||
        errorMsg.toLowerCase().includes('has not been used')
      ) {
        return {
          isValid: false,
          status: 'service_disabled',
          httpStatus: res.status,
          rawReason: reason || 'SERVICE_DISABLED',
          rawDetails: errorMsg,
          message: 'Google Drive API chưa được bật trong dự án edunls-ai.',
          suggestedAction:
            'Vào Google Cloud Console > APIs & Services > Library > Tìm "Google Drive API" và bấm nút ENABLE.',
        };
      }

      // 3. API Key service restriction mismatch
      if (
        reason === 'API_KEY_SERVICE_BLOCKED' ||
        errorMsg.toLowerCase().includes('restricted')
      ) {
        return {
          isValid: false,
          status: 'service_restricted',
          httpStatus: res.status,
          rawReason: reason || 'API_KEY_SERVICE_BLOCKED',
          rawDetails: errorMsg,
          message: 'API Key bị giới hạn API và không bao gồm Google Drive API.',
          suggestedAction:
            'Trong Google Cloud Console > Credentials > API Key > API restrictions: Thêm "Google Drive API" vào danh sách được phép.',
        };
      }
    }

    // 401 UNAUTHENTICATED or "Daily Limit for Unauthenticated Use"
    // CRITICAL: When Google returns 401 UNAUTHENTICATED for the /about endpoint,
    // it PROVES that the API Key passed the API Gateway (valid key and referrer allowed),
    // because invalid keys or blocked referrers are rejected with 400/403 BEFORE reaching authentication!
    if (
      res.status === 401 ||
      reason === 'UNAUTHENTICATED' ||
      errorMsg.includes('missing a valid authorization header') ||
      errorMsg.includes('Daily Limit for Unauthenticated Use')
    ) {
      return {
        isValid: true,
        status: 'valid_gateway',
        httpStatus: res.status,
        rawReason: 'GATEWAY_PASSED_AUTH_REQUIRED',
        message: 'API Key hợp lệ và cổng Google Gateway đã chấp nhận HTTP Referrer từ trang hiện tại!',
        suggestedAction:
          'Cổng kiểm tra đã thông suốt! Lưu ý: Google Picker yêu cầu cả OAuth Bearer Token và việc bật Google Drive API trong dự án edunls-ai.',
      };
    }

    // Other errors
    return {
      isValid: false,
      status: 'unknown_error',
      httpStatus: res.status,
      rawReason: reason || `HTTP_${res.status}`,
      rawDetails: errorMsg,
      message: `Google API trả về mã ${res.status}: ${errorMsg}`,
      suggestedAction:
        'Kiểm tra lại cấu hình API restrictions và Application restrictions của API Key trong Google Cloud Console.',
    };
  } catch (err: any) {
    return {
      isValid: false,
      status: 'network_error',
      message: `Lỗi kết nối kiểm tra: ${err.message || String(err)}`,
      suggestedAction:
        'Kiểm tra đường truyền internet hoặc tắt các tiện ích mở rộng chặn quảng cáo/tracker trên trình duyệt.',
    };
  }
}

/**
 * Request OAuth 2.0 access token via Google Identity Services Popup flow
 * Uses scope: https://www.googleapis.com/auth/drive.file
 */
export async function requestGoogleDriveAccessToken(clientIdOverride?: string): Promise<string> {
  const config = getSavedDriveConfig();
  const clientId = sanitizeClientId(clientIdOverride || config.clientId);

  if (!clientId) {
    throw new Error('Chưa cấu hình OAuth Client ID. Thầy Cô vui lòng nhập Client ID trong bảng Cấu hình.');
  }

  await waitForGis();

  // Return existing token if still fresh
  const existing = getValidAccessToken();
  if (existing) {
    return existing;
  }

  return new Promise((resolve, reject) => {
    try {
      const client = window.google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: 'https://www.googleapis.com/auth/drive.file',
        callback: (response: any) => {
          if (response.error) {
            console.error('[GIS OAuth] Error response:', response.error);
            if (response.error === 'access_denied') {
              reject(new Error('Người dùng đã từ chối cấp quyền truy cập Google Drive (access_denied).'));
            } else if (response.error === 'popup_closed_by_user') {
              reject(new Error('Cửa sổ đăng nhập Google đã bị đóng trước khi hoàn tất xác thực.'));
            } else if (
              response.error === 'origin_mismatch' ||
              (response.error_description && response.error_description.includes('origin'))
            ) {
              const currentOrigin = window.location.origin;
              reject(
                new Error(
                  `Lỗi Authorized JavaScript Origin (origin_mismatch)! Thầy Cô cần thêm chính xác "${currentOrigin}" (KHÔNG có /* ở đuôi) vào Authorized JavaScript origins của OAuth Client ID trong Google Cloud Console.`
                )
              );
            } else {
              reject(new Error(`Lỗi xác thực Google [${response.error}]: ${response.error_description || ''}`));
            }
            return;
          }

          if (response.access_token) {
            const expiresIn = Number(response.expires_in) || 3600;
            inMemoryAccessToken = response.access_token;
            tokenExpiresAt = Date.now() + expiresIn * 1000;
            resolve(response.access_token);
          } else {
            reject(new Error('Không nhận được access token từ Google Identity Services.'));
          }
        },
        error_callback: (err: any) => {
          console.error('[GIS OAuth] Token client error callback:', err);
          reject(new Error(err?.message || 'Lỗi khi mở cửa sổ xác thực Google Identity Services.'));
        },
      });

      // Request token via popup
      client.requestAccessToken({ prompt: '' });
    } catch (err: any) {
      reject(err);
    }
  });
}

/**
 * Open the Google Picker dialog to select PDF textbooks from user's Drive.
 * Simplified PickerBuilder with setDeveloperKey, setOAuthToken, setAppId, setOrigin, and DocsView.
 * Temporarily removes MULTISELECT_ENABLED and non-essential options.
 * Preserves PICKED and CANCEL callbacks, records real error without speculation.
 */
export async function openDrivePicker(options: {
  clientId?: string;
  apiKey?: string;
  appId?: string;
  accessToken: string;
  onPick: (file: GoogleDrivePickedFile) => void;
  onCancel?: () => void;
  onError?: (err: any) => void;
}): Promise<void> {
  const config = getSavedDriveConfig();
  const sanitizedApiKey = sanitizeApiKey(options.apiKey || config.apiKey);
  const sanitizedClientId = sanitizeClientId(options.clientId || config.clientId);

  // App ID must be pure numeric project number: Respect user-configured appId first, then clientId prefix, then config.appId
  const projectNumber =
    (options.appId || '').trim().replace(/\D/g, '') ||
    (config.appId || '').trim().replace(/\D/g, '') ||
    extractProjectNumber(sanitizedClientId) ||
    '343227589705';

  if (!sanitizedApiKey) {
    throw new Error('Chưa cấu hình Google API Key. Thầy Cô vui lòng nhập API Key trong bảng Cấu hình.');
  }

  await waitForGapiPicker();

  if (!window.google?.picker) {
    throw new Error('Google Picker API chưa sẵn sàng trên trình duyệt.');
  }

  const currentOrigin = window.location.origin;

  // Safe diagnostic log with masked key (no full secrets logged)
  console.log(
    `[GoogleDrivePicker] Launching simplified Picker with ProjectNumber=${projectNumber}, Origin=${currentOrigin}, Key=${maskSecret(
      sanitizedApiKey
    )}`
  );

  try {
    // 1. Simplified DocsView for PDF files
    const docsView = new window.google.picker.DocsView(window.google.picker.ViewId.DOCS)
      .setMimeTypes('application/pdf');

    // 2. Simplified PickerBuilder: setDeveloperKey, setOAuthToken, setAppId, setOrigin, addView, setCallback
    // Temporarily removed MULTISELECT_ENABLED, NAV_HIDDEN, setTitle, setLocale
    const pickerBuilder = new window.google.picker.PickerBuilder()
      .addView(docsView)
      .setOAuthToken(options.accessToken)
      .setDeveloperKey(sanitizedApiKey)
      .setAppId(projectNumber)
      .setOrigin(currentOrigin)
      .setCallback((data: any) => {
        const action = data[window.google.picker.Response.ACTION] || data.action;

        if (action === window.google.picker.Action.PICKED) {
          const docs = data[window.google.picker.Response.DOCUMENTS] || data.docs;
          if (docs && docs.length > 0) {
            const doc = docs[0];
            const picked: GoogleDrivePickedFile = {
              id: doc[window.google.picker.Document.ID] || doc.id,
              name: doc[window.google.picker.Document.NAME] || doc.name,
              mimeType: doc[window.google.picker.Document.MIME_TYPE] || doc.mimeType,
              sizeBytes: doc[window.google.picker.Document.SIZE_BYTES] || doc.sizeBytes,
              url: doc[window.google.picker.Document.URL] || doc.url,
              lastEditedUtc: doc[window.google.picker.Document.LAST_EDITED_UTC] || doc.lastEditedUtc,
            };
            options.onPick(picked);
          }
        } else if (action === window.google.picker.Action.CANCEL) {
          if (options.onCancel) options.onCancel();
        } else if (
          action === 'error' ||
          data.type === 'error' ||
          action === window.google.picker.Action?.ERROR ||
          data[window.google.picker.Response?.ERROR] ||
          data.error
        ) {
          const rawErr = data[window.google.picker.Response?.ERROR] || data.error || data;
          console.error('[GooglePicker] Real callback error event:', rawErr);
          if (options.onError) {
            const errStr = typeof rawErr === 'object' ? JSON.stringify(rawErr) : String(rawErr);
            options.onError(new Error(errStr));
          }
        }
      });

    const picker = pickerBuilder.build();
    picker.setVisible(true);
  } catch (err: any) {
    console.error('[GooglePicker] Builder error:', err);
    if (options.onError) options.onError(err);
    throw err;
  }
}

/**
 * Fetch PDF file binary directly from Google Drive API with OAuth Bearer token
 * Returns ArrayBuffer for direct client-side parsing with pdfjs-dist.
 * Bypasses backend preview disk completely!
 */
export async function downloadDriveFileBinary(
  fileId: string,
  accessToken: string,
  onProgress?: (loaded: number, total: number) => void
): Promise<ArrayBuffer> {
  const url = `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    if (response.status === 401) {
      inMemoryAccessToken = null;
      throw new Error('Phiên đăng nhập Google Drive đã hết hạn (401). Thầy Cô vui lòng nhấn kết nối lại.');
    }
    if (response.status === 403) {
      throw new Error(
        'Không có quyền truy cập tệp trên Google Drive (403). Hãy đảm bảo tệp thuộc tài khoản đã cấp quyền hoặc chia sẻ hợp lệ.'
      );
    }
    if (response.status === 404) {
      throw new Error('Tệp không tồn tại hoặc đã bị xóa khỏi Google Drive (404).');
    }
    const errText = await response.text();
    throw new Error(`Lỗi tải tệp từ Google Drive [${response.status}]: ${errText || response.statusText}`);
  }

  const contentLength = response.headers.get('content-length');
  const total = contentLength ? parseInt(contentLength, 10) : 0;

  if (!response.body || !total) {
    return await response.arrayBuffer();
  }

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let loaded = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      chunks.push(value);
      loaded += value.length;
      if (onProgress) {
        onProgress(loaded, total);
      }
    }
  }

  const merged = new Uint8Array(loaded);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.length;
  }

  return merged.buffer;
}

/**
 * Smart Auto-classifier based on textbook file name
 */
export function classifyTextbookFromName(fileName: string): {
  grade: 1 | 2 | 3 | 4 | 5;
  subject: string;
  bookType: 'student_book' | 'teacher_guide' | 'supplementary_book';
  textbookSeries: string;
  volume: 'tap_1' | 'tap_2' | 'single';
  suggestedTitle: string;
} {
  const lower = fileName.toLowerCase();

  // Grade detection
  let grade: 1 | 2 | 3 | 4 | 5 = 1;
  if (/l[oớ]p\s*5|[\s_-]5[\s_.-]/i.test(lower)) grade = 5;
  else if (/l[oớ]p\s*4|[\s_-]4[\s_.-]/i.test(lower)) grade = 4;
  else if (/l[oớ]p\s*3|[\s_-]3[\s_.-]/i.test(lower)) grade = 3;
  else if (/l[oớ]p\s*2|[\s_-]2[\s_.-]/i.test(lower)) grade = 2;
  else if (/l[oớ]p\s*1|[\s_-]1[\s_.-]/i.test(lower)) grade = 1;

  // Subject detection
  let subject = 'Tiếng Việt';
  if (/ti[eế]ng\s*vi[eệ]t/i.test(lower)) subject = 'Tiếng Việt';
  else if (/to[aá]n/i.test(lower)) subject = 'Toán';
  else if (/t[uự]\s*nhi[eê]n|tnxh/i.test(lower)) subject = 'Tự nhiên và Xã hội';
  else if (/khoa\s*h[oọ]c/i.test(lower)) subject = 'Khoa học';
  else if (/l[iị]ch\s*s[uử]|[\s_]ls[\s_]/i.test(lower)) subject = 'Lịch sử và Địa lí';
  else if (/tin\s*h[oọ]c/i.test(lower)) subject = 'Tin học';
  else if (/c[oô]ng\s*ngh[eệ]/i.test(lower)) subject = 'Công nghệ';
  else if (/[aâ]m\s*nh[aạ]c/i.test(lower)) subject = 'Âm nhạc';
  else if (/m[iĩ]\s*thu[aậ]t/i.test(lower)) subject = 'Mĩ thuật';
  else if (/tr[aả]i\s*nghi[eệ]m|hdtn/i.test(lower)) subject = 'Hoạt động trải nghiệm';
  else if (/th[eể]\s*ch[aấ]t|gdtc/i.test(lower)) subject = 'Giáo dục thể chất';
  else if (/[dđ][aạ]o\s*[dđ][uứ]c/i.test(lower)) subject = 'Đạo đức';

  // Book Type
  let bookType: 'student_book' | 'teacher_guide' | 'supplementary_book' = 'student_book';
  if (/sgv|gi[aá]o\s*vi[eê]n|h[uư][oớ]ng\s*d[aẫ]n\s*gv/i.test(lower)) {
    bookType = 'teacher_guide';
  } else if (/vbt|b[oổ]\s*tr[oợ]|b[aà]i\s*t[aậ]p/i.test(lower)) {
    bookType = 'supplementary_book';
  }

  // Series
  let textbookSeries = 'Kết nối tri thức với cuộc sống';
  if (/ch[aâ]n\s*tr[oờ]i/i.test(lower)) textbookSeries = 'Chân trời sáng tạo';
  else if (/c[aá]nh\s*di[eề]u/i.test(lower)) textbookSeries = 'Cánh Diều';
  else if (/k[eế]t\s*n[oố]i/i.test(lower)) textbookSeries = 'Kết nối tri thức với cuộc sống';

  // Volume
  let volume: 'tap_1' | 'tap_2' | 'single' = 'tap_1';
  if (/t[aậ]p\s*2|[\s_-]t2[\s_.-]/i.test(lower)) volume = 'tap_2';
  else if (/t[aậ]p\s*1|[\s_-]t1[\s_.-]/i.test(lower)) volume = 'tap_1';
  else volume = 'single';

  const cleanTitle = fileName.replace(/\.[^/.]+$/, '');

  return {
    grade,
    subject,
    bookType,
    textbookSeries,
    volume,
    suggestedTitle: cleanTitle,
  };
}
