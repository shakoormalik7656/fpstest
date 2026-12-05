# FPS Test (fpstest.pro)

Free browser tools to test your FPS, monitor refresh rate and input lag. No download, no signup, no ads.

**Live site: [https://fpstest.pro](https://fpstest.pro)**

Everything runs in your browser with `requestAnimationFrame`, so you can check your setup in a few seconds on any PC, laptop or phone.

## The tools

1. [FPS Test](https://fpstest.pro/tools/fps-test): live frame rate with average FPS, 1% low, frame time and jitter.
2. [UFO Motion Test](https://fpstest.pro/tools/ufo-test): moving UFOs at 30, 60, 120 and 144 FPS side by side, plus a live readout of your detected refresh rate.
3. [Frame Rate Comparison](https://fpstest.pro/tools/frame-comparison): compare any two frame rates next to each other.
4. [Monitor Hz Detector](https://fpstest.pro/tools/hz-detector): find the refresh rate your display is actually running at.
5. [Input Lag Test](https://fpstest.pro/tools/input-lag-test): measure the delay between your click and what you see.
6. [FPS Reaction Test](https://fpstest.pro/tools/fps-reaction-test): test your reaction time in milliseconds.

Guides and explainers live on the [blog](https://fpstest.pro/blog).

Made by Abdul Shakoor. Feedback: hello@fpstest.pro

---

## Development

Built with Next.js (App Router), TypeScript and Tailwind CSS, deployed on Vercel.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # run before every push
```
