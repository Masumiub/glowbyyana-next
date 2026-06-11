// lib/api/woocommerce.js
const BASE_TIMEOUT = 45000;

function buildUrl(endpoint, params = {}) {
  const baseUrl = process.env.WOOCOMMERCE_URL;
  const consumerKey = process.env.WC_CONSUMER_KEY;
  const consumerSecret = process.env.WC_CONSUMER_SECRET;

  const url = new URL(`/wp-json/wc/v3/${endpoint}`, baseUrl);
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value));
    }
  });

  query.set('consumer_key', consumerKey || '');
  query.set('consumer_secret', consumerSecret || '');
  url.search = query.toString();
  return url;
}

function toHeadersObject(headers) {
  const result = {};
  headers.forEach((value, key) => {
    result[key.toLowerCase()] = value;
  });
  return result;
}

function toError(message, { status, data, headers, code }) {
  const error = new Error(message);
  error.name = 'AxiosError';
  error.code = code || (status ? 'ERR_BAD_RESPONSE' : 'ERR_NETWORK');
  error.response = status
    ? {
        status,
        data,
        headers
      }
    : undefined;
  error.status = status;
  return error;
}

const api = {
  async get(endpoint, params = {}) {
    const timeout = Number(params.timeout) || BASE_TIMEOUT;
    const revalidate = Number(params.revalidate ?? 300);
    const cacheMode = params.cache || 'force-cache';
    const requestParams = { ...params };
    delete requestParams.timeout;
    delete requestParams.revalidate;
    delete requestParams.cache;

    const url = buildUrl(endpoint, requestParams);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, {
        method: 'GET',
        signal: controller.signal,
        cache: cacheMode,
        next: { revalidate }
      });

      const rawText = await response.text();
      let data = null;
      try {
        data = rawText ? JSON.parse(rawText) : null;
      } catch {
        data = rawText;
      }

      const headers = toHeadersObject(response.headers);

      if (!response.ok) {
        throw toError(`Request failed with status code ${response.status}`, {
          status: response.status,
          data,
          headers,
          code: 'ERR_BAD_RESPONSE'
        });
      }

      return { data, headers, status: response.status };
    } catch (error) {
      if (error?.name === 'AbortError') {
        throw toError(`timeout of ${timeout}ms exceeded`, {
          code: 'ECONNABORTED'
        });
      }

      if (error?.name === 'AxiosError') {
        throw error;
      }

      throw toError(error?.message || 'Network request failed', {
        code: error?.code || 'ERR_NETWORK'
      });
    } finally {
      clearTimeout(timer);
    }
  },

  async post(endpoint, data = {}, params = {}) {
    const timeout = Number(params.timeout) || BASE_TIMEOUT;
    const requestParams = { ...params };
    delete requestParams.timeout;
    delete requestParams.revalidate;
    delete requestParams.cache;

    const url = buildUrl(endpoint, requestParams);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      const rawText = await response.text();
      let responseData = null;
      try {
        responseData = rawText ? JSON.parse(rawText) : null;
      } catch {
        responseData = rawText;
      }

      const headers = toHeadersObject(response.headers);

      if (!response.ok) {
        throw toError(`Request failed with status code ${response.status}`, {
          status: response.status,
          data: responseData,
          headers,
          code: 'ERR_BAD_RESPONSE'
        });
      }

      return { data: responseData, headers, status: response.status };
    } catch (error) {
      if (error?.name === 'AbortError') {
        throw toError(`timeout of ${timeout}ms exceeded`, {
          code: 'ECONNABORTED'
        });
      }

      if (error?.name === 'AxiosError') {
        throw error;
      }

      throw toError(error?.message || 'Network request failed', {
        code: error?.code || 'ERR_NETWORK'
      });
    } finally {
      clearTimeout(timer);
    }
  }
};

export default api;
