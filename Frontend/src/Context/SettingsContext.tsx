import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
  useCallback,
  useRef,
} from 'react';
import { Settings, initialSettings } from '../Models/types';
import { useWebSocketContext } from './WebSocketContext';
import { sendMessageToBackend } from '../Utils/MessageUtils';
import { setLocale } from '../i18n';

export const SETTINGS_STORAGE_KEY = 'segra.settings.v1';

type SettingsContextType = Settings;
type SettingsUpdateContextType = (newSettings: Partial<Settings>, fromBackend?: boolean) => void;

const SettingsContext = createContext<SettingsContextType>(initialSettings);
const SettingsUpdateContext = createContext<SettingsUpdateContextType>(() => {});

export function useSettings(): SettingsContextType {
  return useContext(SettingsContext);
}

export function useSettingsUpdater(): SettingsUpdateContextType {
  return useContext(SettingsUpdateContext);
}

interface SettingsProviderProps {
  children: ReactNode;
}

export function SettingsProvider({ children }: SettingsProviderProps) {
  const loadCachedSettings = (): Settings | null => {
    try {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (!raw) return null;
      const cached = JSON.parse(raw);
      return {
        ...initialSettings,
        ...cached,
        gameIntegrations: { ...initialSettings.gameIntegrations, ...cached.gameIntegrations },
      };
    } catch {
      return null;
    }
  };

  const saveCachedSettings = (value: Settings) => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(value));
    } catch {
      // ignore caching errors
    }
  };

  const [settings, setSettings] = useState<Settings>(() => {
    const initial = loadCachedSettings() ?? initialSettings;
    // 首帧渲染前先应用缓存设置里的语言，避免启动时先闪一下默认英文/中文
    setLocale(initial.language);
    return initial;
  });
  useWebSocketContext();

  // settings.language 是界面语言的唯一来源：缓存初始化、用户切换与后端广播的 Settings 都会同步到这里。
  // setLocale 会通知订阅的组件（App 根组件）重新渲染，界面文案即时切换，无需重启。
  useEffect(() => {
    setLocale(settings.language);
  }, [settings.language]);

  const pendingBackendUpdateRef = useRef<Settings | null>(null);

  const updateSettings = useCallback<SettingsUpdateContextType>(
    (newSettings, fromBackend = false) => {
      setSettings((prev) => {
        const updatedSettings: Settings = { ...prev, ...newSettings };
        saveCachedSettings(updatedSettings);
        if (!fromBackend) {
          pendingBackendUpdateRef.current = updatedSettings;
        }
        return updatedSettings;
      });
    },
    [],
  );

  useEffect(() => {
    if (pendingBackendUpdateRef.current !== null) {
      const settingsToSend = pendingBackendUpdateRef.current;
      pendingBackendUpdateRef.current = null;
      queueMicrotask(() => {
        sendMessageToBackend('UpdateSettings', settingsToSend);
      });
    }
  }, [settings]);

  useEffect(() => {
    const handleWebSocketMessage = (event: CustomEvent<any>) => {
      const data = event.detail;
      if (data.method === 'Settings') {
        updateSettings(data.content, true);
      }
    };

    window.addEventListener('websocket-message', handleWebSocketMessage as EventListener);
    return () => {
      window.removeEventListener('websocket-message', handleWebSocketMessage as EventListener);
    };
  }, [updateSettings]);

  return (
    <SettingsContext.Provider value={settings}>
      <SettingsUpdateContext.Provider value={updateSettings}>
        {children}
      </SettingsUpdateContext.Provider>
    </SettingsContext.Provider>
  );
}
