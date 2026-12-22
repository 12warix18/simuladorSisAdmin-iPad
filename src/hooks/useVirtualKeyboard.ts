import { useEffect, useState } from 'react';

export interface VirtualKeyboardState {
  isKeyboardOpen: boolean;
  viewportHeight: number | null;
}

export function useVirtualKeyboard(): VirtualKeyboardState {
  const [state, setState] = useState<VirtualKeyboardState>({
    isKeyboardOpen: false,
    viewportHeight: null,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const vv = window.visualViewport;
    if (!vv) return;

    const update = () => {
      const fullHeight = window.innerHeight;
      const visibleHeight = Math.round(vv.height);
      const diff = fullHeight - visibleHeight;
      const open = diff > 120;

      if (open && vv.offsetTop > 0) {
        window.scrollTo(0, 0);
      }

      setState({
        isKeyboardOpen: open,
        viewportHeight: open ? visibleHeight : null,
      });
    };

    update();
    vv.addEventListener('resize', update);
    vv.addEventListener('scroll', update);
    window.addEventListener('resize', update);

    return () => {
      vv.removeEventListener('resize', update);
      vv.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return state;
}
