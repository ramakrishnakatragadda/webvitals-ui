import axios from 'axios';
import { API_BASE_URL } from '../config/api';

// Lighthouse runs take 10-60s, plus a possible server cold start.
const REQUEST_TIMEOUT_MS = 180_000;
const STORAGE_PREFIX = 'webvitals:report:';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ReportData = Record<string, any> & { reportId: string; url: string };

const saveReport = (report: ReportData) => {
  try {
    sessionStorage.setItem(STORAGE_PREFIX + report.reportId, JSON.stringify(report));
  } catch {
    // storage full or unavailable - the report still shows, it just won't survive a refresh
  }
};

export const getStoredReport = (reportId: string | undefined): ReportData | null => {
  if (!reportId) return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_PREFIX + reportId);
    return raw ? (JSON.parse(raw) as ReportData) : null;
  } catch {
    return null;
  }
};

const toErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return 'The analysis took too long. Please try again.';
    }
    if (!error.response) {
      return 'Could not reach the analysis server. It may be starting up - please try again in a minute.';
    }
    const data = error.response.data as { details?: string; error?: string } | undefined;
    if (data?.details || data?.error) return (data.details || data.error) as string;
  }
  return 'Failed to analyze the URL. Please try again later.';
};

export const runAnalysis = async (url: string, fresh = false): Promise<ReportData> => {
  try {
    const response = await axios.get<ReportData>(
      `${API_BASE_URL}/api/lighthouse/${encodeURIComponent(url)}`,
      { timeout: REQUEST_TIMEOUT_MS, params: fresh ? { fresh: 1 } : undefined },
    );
    saveReport(response.data);
    return response.data;
  } catch (error) {
    throw new Error(toErrorMessage(error));
  }
};
