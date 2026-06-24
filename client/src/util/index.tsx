import { IHttpMethod } from '../types';
import { getAuthHeader } from './auth';

declare var __API_SERVER_URL__;
const BACKEND_URL = (typeof __API_SERVER_URL__ === 'undefined' ? 'http://localhost:9966/petclinic' : __API_SERVER_URL__);

/**
 * Build absolute API URL. Strips leading slashes from `path` so we never produce
 * `.../petclinic//api/...` (double slash), which hits the wrong route, returns 400
 * without CORS headers, and the browser surfaces "Failed to fetch".
 */
export const url = (path: string): string => {
  const trimmed = path.replace(/^\/+/, '');
  return `${BACKEND_URL}/${trimmed}`;
};

/**
 * Build headers object with optional Authorization header
 */
const buildHeaders = (includeContentType: boolean = true): HeadersInit => {
  const headers: any = {
    'Accept': 'application/json'
  };

  if (includeContentType) {
    headers['Content-Type'] = 'application/json';
  }

  const authHeader = getAuthHeader();
  if (authHeader) {
    headers['Authorization'] = authHeader;
  }

  return headers;
};

/**
 * Fetch with authentication - use this for GET requests
 * Automatically includes Authorization header if user is logged in
 */
export const fetchWithAuth = (requestUrl: string): Promise<Response> => {
  console.log('Fetching ' + requestUrl);
  return fetch(requestUrl, {
    method: 'GET',
    headers: buildHeaders(false)
  });
};

/**
 * Read JSON from a fetch Response. Prefer this over response.json() so empty
 * error bodies (common on 4xx) do not throw SyntaxError.
 */
export const parseJsonResponse = (response: Response): Promise<any> => {
  return response.text().then(text => {
    if (!response.ok) {
      const detail = text || response.statusText || `HTTP ${response.status}`;
      throw new Error(detail);
    }
    if (!text) {
      throw new Error('Empty response body');
    }
    return JSON.parse(text);
  });
};

/**
 * GET /api/owners?lastName=… returns 404 with an empty body when no owners match.
 * The UI should show zero results, not throw on response.json().
 */
export const parseJsonOwnerSearchResponse = (response: Response): Promise<any[]> => {
  return response.text().then(text => {
    if (response.status === 404) {
      return [];
    }
    if (!response.ok) {
      const detail = text || response.statusText || `HTTP ${response.status}`;
      throw new Error(detail);
    }
    const trimmed = text == null ? '' : text.trim();
    if (!trimmed) {
      return [];
    }
    return JSON.parse(trimmed);
  });
};

/**
 * path: relative PATH without host and port (i.e. '/api/123')
 * data: object that will be passed as request body
 * onSuccess: callback handler if request succeeded. Succeeded means it could technically be handled (i.e. valid json is returned)
 * regardless of the HTTP status code.
 */
export const submitForm = (method: IHttpMethod, path: string, data: any, onSuccess: (status: number, response: any) => void) => {
  const requestUrl = url(path);

  const fetchParams = {
    method: method,
    headers: buildHeaders(true),
    body: JSON.stringify(data)
  };

  console.log('Submitting to ' + method + ' ' + requestUrl);
  return fetch(requestUrl, fetchParams).then(response =>
    response.text().then(text => {
      const status = response.status;
      let result: any = {};
      const trimmed = text == null ? '' : text.trim();
      if (trimmed) {
        try {
          result = JSON.parse(trimmed);
        } catch {
          // Non-JSON body (e.g. HTML error page); avoid crashing the UI.
          result = { _nonJsonBody: trimmed.slice(0, 500) };
        }
      }
      onSuccess(status, result);
    })
  );
};
