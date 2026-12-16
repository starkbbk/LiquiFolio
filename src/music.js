// A quiet, generative electric piano loop. No audio or timers until the visitor opts in.
export function createMusic() {
  const context = new AudioContext()
  const output = context.createGain()
  output.gain.value = 0
  output.connect(context.destination)
  const chords = [[50,57,61,66], [45,52,59,64], [47,54,57,62], [43,50,57,59]]
  let cursor = 0
  let next = 0
  let clock

  function play(key, time, duration, strength) {
    const note = context.createOscillator()
    const envelope = context.createGain()
    note.frequency.value = 440 * 2 ** ((key - 69) / 12)
    envelope.gain.setValueAtTime(0, time)
    envelope.gain.linearRampToValueAtTime(strength, time + 0.09)
    envelope.gain.exponentialRampToValueAtTime(0.00001, time + duration)
    note.connect(envelope).connect(output)
    note.start(time)
    note.stop(time + duration)
    note.onended = () => { note.disconnect(); envelope.disconnect() }
  }

  function schedule() {
    if (next < context.currentTime) next = context.currentTime + 0.06
    while (next < context.currentTime + 1) {
      const chord = chords[Math.floor(cursor / 8) % 4]
      const step = cursor % 8
      if (!step) chord.forEach((key, i) => play(key, next + i * 0.09, 7, 0.077))
      if ([1, 3, 4, 7].includes(step)) {
        play(chord[[0, 1, 0, 3, 2, 0, 0, 1][step]] + 12, next, 3.1, 0.049)
      }
      next += 0.58
      cursor++
    }
  }

  function pause() {
    clearInterval(clock)
    output.gain.setTargetAtTime(0, context.currentTime, 0.04)
  }

  return {
    async start() {
      await context.resume()
      output.gain.setTargetAtTime(0.83, context.currentTime, 0.24)
      schedule()
      clearInterval(clock)
      clock = setInterval(schedule, 350)
    },
    pause,
    destroy() { pause(); context.close() },
  }
}
