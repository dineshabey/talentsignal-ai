import { useEffect, useRef } from 'react';

export const useScrollToBottom = (dependencies: any[]) => {
  const endRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, dependencies);

  return endRef;
};