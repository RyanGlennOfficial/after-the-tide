/** Bounded substep simulation clock for local test speed controls. */
export const SIMULATION_RATES = Object.freeze([0, 0.25, 0.5, 1, 2, 5, 10]);

export function createSimulationClock({ stepSeconds = 0.025, maxRealDeltaSeconds = 0.05, maxSubsteps = 24 } = {}) {
  if (!Number.isFinite(stepSeconds) || stepSeconds <= 0) throw new TypeError('Simulation step must be positive');
  if (!Number.isFinite(maxRealDeltaSeconds) || maxRealDeltaSeconds <= 0) throw new TypeError('Real-time frame clamp must be positive');
  if (!Number.isInteger(maxSubsteps) || maxSubsteps < 1) throw new TypeError('Maximum substeps must be a positive integer');

  let rate = 1;
  let queuedSteps = 0;
  let totalSeconds = 0;

  return Object.freeze({
    setRate(value) {
      if (!SIMULATION_RATES.includes(value)) return false;
      if (rate !== value) {
        rate = value;
        queuedSteps = 0;
      }
      return true;
    },
    getRate() { return rate; },
    requestStep() {
      if (rate !== 0) return false;
      queuedSteps = Math.min(queuedSteps + 1, maxSubsteps);
      return true;
    },
    advance(realDeltaSeconds) {
      if (!Number.isFinite(realDeltaSeconds) || realDeltaSeconds <= 0) return { steps: [], rate, totalSeconds, droppedSeconds: 0 };
      const realDelta = Math.min(realDeltaSeconds, maxRealDeltaSeconds);
      const steps = [];
      if (rate === 0) {
        if (queuedSteps > 0) {
          steps.push(stepSeconds);
          queuedSteps--;
        }
      } else {
        let remaining = realDelta * rate;
        while (remaining > 1e-9 && steps.length < maxSubsteps) {
          const step = Math.min(stepSeconds, remaining);
          steps.push(step);
          remaining -= step;
        }
        const droppedSeconds = (realDeltaSeconds - realDelta) * rate + (remaining > 1e-9 ? remaining : 0);
        totalSeconds += steps.reduce((sum, step) => sum + step, 0);
        return { steps, rate, totalSeconds, droppedSeconds };
      }
      totalSeconds += steps.reduce((sum, step) => sum + step, 0);
      return { steps, rate, totalSeconds, droppedSeconds: 0 };
    },
    getState() { return { rate, stepSeconds, queuedSteps, totalSeconds }; }
  });
}
