import { useEffect, useRef, useCallback } from 'react';

export const useGamepad = (onAction: (action: string) => void) => {
  const previousState = useRef<Record<string, boolean>>({});

  const handleGamepadInput = useCallback(() => {
    const gamepads = navigator.getGamepads();
    for (const gamepad of gamepads) {
      if (!gamepad) continue;

      const newState: Record<string, boolean> = {
        LEFT: gamepad.axes[0] < -0.5 || gamepad.buttons[14].pressed,
        RIGHT: gamepad.axes[0] > 0.5 || gamepad.buttons[15].pressed,
        UP: gamepad.axes[1] < -0.5 || gamepad.buttons[12].pressed,
        DOWN: gamepad.axes[1] > 0.5 || gamepad.buttons[13].pressed,
        SELECT: gamepad.buttons[0].pressed,
        BACK: gamepad.buttons[1].pressed,
        PASS: gamepad.buttons[2].pressed,
      };

      for (const action in newState) {
        if (newState[action] && !previousState.current[action]) {
          onAction(action);
        }
      }
      previousState.current = newState;
    }
  }, [onAction]);

  useEffect(() => {
    let rafId: number;
    const poll = () => {
      handleGamepadInput();
      rafId = requestAnimationFrame(poll);
    };
    rafId = requestAnimationFrame(poll);
    return () => cancelAnimationFrame(rafId);
  }, [handleGamepadInput]);
};
