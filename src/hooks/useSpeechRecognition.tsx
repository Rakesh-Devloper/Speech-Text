import { useState, useEffect, useRef, useCallback } from 'react';
import { useApp } from '../context/AppContext';

export interface UseSpeechRecognitionReturn {
  isSupported: boolean;
  isListening: boolean;
  isPaused: boolean;
  transcript: string;
  interimTranscript: string;
  error: string | null;
  start: () => void;
  stop: () => void;
  pause: () => void;
  resume: () => void;
  clear: () => void;
  setTranscript: (text: string) => void;
}

export function useSpeechRecognition(): UseSpeechRecognitionReturn {
  const { settings, addToast } = useApp();
  const [isSupported, setIsSupported] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<string>('');
  const [interimTranscript, setInterimTranscript] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);
  const shouldBeListeningRef = useRef<boolean>(false);
  const accumulatedTranscriptRef = useRef<string>('');
  
  const isPausedRef = useRef<boolean>(false);
  const consecutiveNoSpeechCountRef = useRef<number>(0);

  // Keep isPausedRef synced to the latest isPaused state
  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  // Detect support
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    setIsSupported(!!SpeechRecognition);
  }, []);

  // Initialize Speech Recognition instance
  const initRecognition = useCallback(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return null;

    const rec = new SpeechRecognition();
    rec.continuous = settings.continuous;
    rec.interimResults = settings.interimResults;
    rec.lang = settings.defaultLanguage;

    rec.onstart = () => {
      setIsListening(true);
      setError(null);
    };

    rec.onresult = (event: any) => {
      if (isPausedRef.current) return;
      consecutiveNoSpeechCountRef.current = 0; // Reset consecutive silence count on successful text detection

      let currentInterim = '';
      let finalForNow = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const result = event.results[i];
        if (result.isFinal) {
          let text = result[0].transcript;
          if (settings.autoCapitalize && text) {
            text = text.trim();
            text = text.charAt(0).toUpperCase() + text.slice(1);
          }
          finalForNow += text + ' ';
        } else {
          currentInterim += result[0].transcript;
        }
      }

      if (finalForNow) {
        accumulatedTranscriptRef.current += finalForNow;
        setTranscript(accumulatedTranscriptRef.current.trim());
      }
      setInterimTranscript(currentInterim);
    };

    rec.onerror = (event: any) => {
      const errType = event.error;
      console.error('Speech Recognition Error:', errType, event);

      if (errType === 'not-allowed') {
        setError('Microphone permission denied. Please allow microphone access in your browser settings.');
        addToast('Microphone permission denied', 'error');
        shouldBeListeningRef.current = false;
        setIsListening(false);
      } else if (errType === 'no-speech') {
        consecutiveNoSpeechCountRef.current += 1;
        console.log(`No speech detected. Consecutive silence events: ${consecutiveNoSpeechCountRef.current}`);
        
        // Show guidance toast only on multiple consecutive silent endings
        if (consecutiveNoSpeechCountRef.current >= 3) {
          addToast("We're having trouble hearing you. Please verify your microphone is unmuted and speak clearly.", 'info');
          consecutiveNoSpeechCountRef.current = 0; // Reset count to prevent excessive toast alerts
        }
      } else if (errType === 'network') {
        setError('Internet connection lost or unavailable. Speech recognition requires an internet connection.');
        addToast('Network error in speech recognition', 'error');
        shouldBeListeningRef.current = false;
        setIsListening(false);
      } else if (errType === 'aborted') {
        console.log('Speech recognition aborted.');
      } else {
        setError(`Speech recognition error: ${errType}`);
        addToast(`Error: ${errType}`, 'error');
      }
    };

    rec.onend = () => {
      // If we are supposed to be listening (and not paused or stopped), restart.
      // This is crucial because browser Web Speech API often stops automatically after brief silence or no-speech.
      if (shouldBeListeningRef.current && !isPausedRef.current && settings.continuous) {
        // Apply backoff restart timeout to prevent immediate spamming if the browser is timing out on silence
        const restartDelay = consecutiveNoSpeechCountRef.current > 0 ? 1200 : 350;
        
        setTimeout(() => {
          if (shouldBeListeningRef.current && !isPausedRef.current && recognitionRef.current) {
            try {
              recognitionRef.current.start();
              console.log('Speech recognition successfully auto-restarted.');
            } catch (e) {
              // Ignore already-started warning logs
              console.log('Recognition was already active or handled:', e);
            }
          }
        }, restartDelay);
      } else if (!shouldBeListeningRef.current) {
        setIsListening(false);
      }
    };

    return rec;
  }, [settings.continuous, settings.interimResults, settings.defaultLanguage, settings.autoCapitalize, addToast]);

  // Handle re-initialization only when settings change
  useEffect(() => {
    if (!isSupported) return;

    // Save previous running state
    const wasRunning = shouldBeListeningRef.current;
    
    // Stop current instance
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onstart = null;
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      } catch (e) {
        console.error(e);
      }
    }

    // Create new instance with fresh language / parameters
    recognitionRef.current = initRecognition();

    // Restart if it was running and we're not paused
    if (wasRunning && !isPausedRef.current && recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error('Failed to restart after changing settings:', e);
      }
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.onstart = null;
          recognitionRef.current.onresult = null;
          recognitionRef.current.onerror = null;
          recognitionRef.current.onend = null;
          recognitionRef.current.stop();
        } catch (e) {
          console.error(e);
        }
      }
    };
  }, [initRecognition, isSupported]);

  const start = useCallback(() => {
    if (!isSupported) {
      addToast('Speech recognition is not supported in this browser.', 'error');
      return;
    }
    setError(null);
    setIsPaused(false);
    isPausedRef.current = false;
    shouldBeListeningRef.current = true;
    consecutiveNoSpeechCountRef.current = 0;
    
    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.warn('Recognition already started or error occurred:', e);
        // Try resetting and starting
        recognitionRef.current = initRecognition();
        if (recognitionRef.current) {
          try {
            recognitionRef.current.start();
          } catch (err) {
            setError('Could not start microphone. Check if another app is using it.');
          }
        }
      }
    }
  }, [isSupported, initRecognition, addToast]);

  const stop = useCallback(() => {
    shouldBeListeningRef.current = false;
    setIsListening(false);
    setIsPaused(false);
    isPausedRef.current = false;
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        console.error('Error stopping recognition:', e);
      }
    }
  }, []);

  const pause = useCallback(() => {
    if (!isListening) return;
    setIsPaused(true);
    isPausedRef.current = true;
    addToast('Recording paused', 'info');
  }, [isListening, addToast]);

  const resume = useCallback(() => {
    if (!isListening) return;
    setIsPaused(false);
    isPausedRef.current = false;
    addToast('Recording resumed', 'success');
  }, [isListening, addToast]);

  const clear = useCallback(() => {
    accumulatedTranscriptRef.current = '';
    setTranscript('');
    setInterimTranscript('');
  }, []);

  const handleSetTranscript = useCallback((text: string) => {
    accumulatedTranscriptRef.current = text;
    setTranscript(text);
  }, []);

  return {
    isSupported,
    isListening,
    isPaused,
    transcript,
    interimTranscript,
    error,
    start,
    stop,
    pause,
    resume,
    clear,
    setTranscript: handleSetTranscript,
  };
}
