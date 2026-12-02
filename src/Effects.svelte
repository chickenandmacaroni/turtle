<script>
  // Floating seasonal particles for the home page (snow, leaves, fireworks…).
  // Pure CSS animations; pointer-events are off so nothing blocks clicks.
  let { effect } = $props();

  const COUNT = 28;
  const rand = (min, max) => min + Math.random() * (max - min);

  let particles = $derived(
    effect
      ? Array.from({ length: COUNT }, (_, i) => ({
          emoji: effect.emojis[i % effect.emojis.length],
          left: rand(0, 100),
          top: rand(5, 85),
          size: rand(14, 30),
          duration: effect.motion === "pop" ? rand(2.2, 4) : rand(9, 20),
          delay: -rand(0, 20),
          sway: rand(-60, 60),
          spin: rand(-360, 360),
        }))
      : [],
  );
</script>

{#if effect}
  <div class="effects" data-motion={effect.motion} aria-hidden="true">
    {#each particles as p}
      <span
        style:left="{p.left}%"
        style:top={effect.motion === "pop" ? `${p.top}%` : undefined}
        style:font-size="{p.size}px"
        style:animation-duration="{p.duration}s"
        style:animation-delay="{p.delay}s"
        style:--sway="{p.sway}px"
        style:--spin="{p.spin}deg"
      >{p.emoji}</span>
    {/each}
  </div>
{/if}

<style>
  .effects {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
    z-index: 0;
  }

  span {
    position: absolute;
    line-height: 1;
    opacity: 0.6;
    user-select: none;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
    will-change: transform;
  }

  [data-motion="fall"] span { top: -40px; animation-name: fall; }
  [data-motion="rise"] span { bottom: -40px; animation-name: rise; }
  [data-motion="pop"] span { animation-name: pop; animation-timing-function: ease-out; }

  @keyframes fall {
    from { transform: translate(0, 0) rotate(0deg); }
    50% { transform: translate(var(--sway), 55vh) rotate(calc(var(--spin) / 2)); }
    to { transform: translate(0, 115vh) rotate(var(--spin)); }
  }

  @keyframes rise {
    from { transform: translate(0, 0) scale(0.8); opacity: 0; }
    10% { opacity: 0.6; }
    50% { transform: translate(var(--sway), -55vh) scale(1); }
    90% { opacity: 0.5; }
    to { transform: translate(0, -115vh) scale(1.1); opacity: 0; }
  }

  @keyframes pop {
    0% { transform: scale(0); opacity: 0; }
    15% { transform: scale(1.25); opacity: 0.8; }
    60% { transform: scale(1); opacity: 0.6; }
    100% { transform: scale(1.4); opacity: 0; }
  }

  @media (prefers-reduced-motion: reduce) {
    span { animation: none !important; display: none; }
  }
</style>
