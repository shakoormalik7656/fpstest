import type { BlogPost } from './types'

const post: BlogPost = {
  slug: 'ufo-fps-test',
  title: 'Why Is My UFO Test Stuck at 60 FPS? Results Explained',
  metaTitle: 'UFO Test Stuck at 60 FPS? Fixes and Results',
  metaDescription:
    'Is your UFO test stuck at 60 FPS on a faster monitor? Learn the common causes, the step by step fixes, and how to read your UFO test results the right way.',
  publishedAt: '2025-05-25',
  lastModified: '2026-12-02',
  heroImage: '/images/blog/ufo-fps-test.webp',
  heroAlt: 'UFO FPS test showing motion blur difference at 30, 60, 120 and 144 FPS',
  showInlineTool: false,
  toolId: 'ufo-test',
  quickAnswer:
    'If your UFO test is stuck at 60 FPS on a faster monitor, your refresh rate is set to 60Hz somewhere. Fix it in Windows Advanced Display settings, switch to a DisplayPort cable, plug in your laptop, and update your GPU drivers. Then retest and the higher tracks will unlock.',
  excerpt:
    'Stuck at 60 FPS on a monitor you know is faster? Here is why the UFO test caps out, how to fix it, and how to read your results once it runs right.',
  sections: [
    {
      heading: 'Why Is My UFO Test Stuck at 60 FPS?',
      content:
        'If your UFO FPS test is stuck at 60 FPS on a monitor you know is faster, you are not alone, and it is almost always a settings problem rather than a broken screen. This guide walks through the fixes in order of likelihood, then shows you how to read your results once the test runs correctly. Run the [UFO FPS test](/tools/ufo-test) first, note the number it reports, then work down this list. The most common causes of a 60 FPS cap are Windows display settings, the wrong cable, battery or browser throttling, and outdated GPU drivers.',
      subSections: [
        {
          heading: 'Windows Display Settings',
          content:
            'Right click your desktop and select Display Settings. Scroll to Advanced Display. Check the refresh rate shown. Windows often defaults to 60Hz even on high refresh monitors. Change it to your monitor maximum and retest. Microsoft explains the steps on its own display settings support page if you cannot find the option.',
        },
        {
          heading: 'Wrong Cable Type',
          content:
            'HDMI 2.0 can cap you at 120Hz at 1080p. For 144Hz and above use DisplayPort 1.4 or HDMI 2.1. If you are using an older cable that came in the box, this is likely your problem. Swap to DisplayPort for best results.',
        },
        {
          heading: 'Browser or Battery Mode',
          content:
            'Browsers throttle animations when your laptop is on battery saver mode or unplugged. Plug in your laptop and retest. Chrome and Edge tend to score best for high refresh rate browser tests.',
        },
        {
          heading: 'Outdated GPU Drivers',
          content:
            'Old GPU drivers can cause incorrect refresh rate output. Update your Nvidia or AMD drivers to the latest version and check your GPU control panel to confirm the refresh rate matches your monitor spec.',
        },
      ],
    },
    {
      heading: 'What the UFO Test Results Actually Mean',
      content:
        'Once the test runs at your real refresh rate, look at each track carefully. The spacing between UFO positions tells you the frame rate. Identical spacing across all tracks means your monitor is capped at one refresh rate. You should see clearly different spacing and blur amounts on each track. Here is how to read the common patterns.',
      subSections: [
        {
          heading: 'Bright Halos Around the UFO',
          content:
            'If you see bright white or light colored halos appearing just ahead of the UFO, your monitor overdrive setting is too aggressive. Reduce the overdrive level in your monitor OSD menu.',
        },
        {
          heading: 'Dark Shadows Behind the UFO',
          content:
            'Dark ghosting trails behind the UFO mean your panel response time is too slow. The pixel has not finished transitioning before the next frame arrives. This is common on IPS panels at very high refresh rates.',
        },
        {
          heading: 'All Tracks Look Identical',
          content:
            'If 60, 120, and 144 FPS tracks all look the same, your monitor is almost certainly capped at 60Hz. Check your Windows display settings first. This is the most common fix. You can confirm your real refresh rate with the [monitor Hz detector](/tools/hz-detector).',
        },
      ],
    },
    {
      heading: 'What Is the UFO FPS Test?',
      content:
        'A UFO FPS test is a motion test that animates objects across the screen at several frame rates at once, so you can see with your own eyes how much smoother high FPS looks. The format was popularized by Blur Busters, whose TestUFO site made it the internet standard for display motion testing (see [testufo.com](https://www.testufo.com)). Our free UFO motion test uses the same idea: four tracks running at 30, 60, 120, and 144 FPS, plus live detection of your real refresh rate. Unlike software FPS counters that tell you what your GPU produces, a UFO test shows you what your eyes actually see. You can have a GPU pushing 200 FPS, but if your monitor is set to 60Hz, every track will look identical because your screen physically cannot show more than 60 unique frames per second.',
    },
    {
      heading: 'FPS vs Hz: Why Your Monitor Is the Bottleneck',
      content:
        'FPS measures how many frames your GPU generates per second. Hz measures how many times your monitor physically refreshes per second. Your monitor is the final gatekeeper. A 60Hz monitor can only show 60 unique frames per second no matter how powerful your GPU is. This is why the UFO test caps at 60 on a 60Hz monitor even if your PC is producing 300 FPS. The GPU frames queue up but the monitor can only display 60 of them each second. The other 240 are wasted.',
      table: {
        headers: ['Refresh Rate', 'Max Visible FPS', 'Frame Time', 'Perceived Motion'],
        rows: [
          ['60Hz', '60 FPS', '16.7ms', 'Noticeable blur and stepping'],
          ['120Hz', '120 FPS', '8.3ms', 'Much sharper'],
          ['144Hz', '144 FPS', '6.9ms', 'Very sharp'],
          ['240Hz', '240 FPS', '4.2ms', 'Near-perfect clarity'],
          ['360Hz', '360 FPS', '2.8ms', 'Elite clarity'],
        ],
      },
    },
    {
      heading: 'The Science Behind the Test',
      content:
        'On our UFO test the objects move at the same on-screen speed on every track (720 pixels per second by default, adjustable from 240 to 1920), while each track commits position updates at its own frame rate. At 30 FPS each update is visible for 33 milliseconds, which creates clearly visible steps and blur as your eyes track the object. At 144 FPS updates arrive every 6.9 milliseconds and the motion looks far cleaner. The science involves three concepts working together.',
      subSections: [
        {
          heading: 'Sample and Hold',
          content:
            'Modern LCD and OLED displays hold each frame stationary until the next refresh cycle. Your eyes move continuously but the image stays frozen. This mismatch between continuous eye movement and discrete frame updates is what creates retinal blur at lower frame rates.',
        },
        {
          heading: 'Persistence of Vision',
          content:
            'Your visual system blends images together when they appear in rapid sequence. At 30 FPS the gap between frames is long enough that your brain perceives the motion as choppy. At 144 FPS the gaps are so short the motion appears fluid and continuous.',
        },
        {
          heading: 'Motion Picture Response Time',
          content:
            'MPRT, a measurement pioneered by Blur Busters ([blurbusters.com](https://blurbusters.com)), describes how much blur a human eye perceives during motion. This is different from the GtG (Gray-to-Gray) response time you see on monitor spec sheets. MPRT is what actually matters for gaming feel, and watching a moving object on a UFO-style test is the easiest way to see the effect it describes, even though a browser test cannot measure MPRT numerically.',
        },
      ],
    },
    {
      heading: 'Mouse Polling Rate and FPS Drops',
      content:
        'Some users notice FPS dropping on the UFO test when moving their mouse. This is a real and documented issue. High polling rate mice (1000Hz and above) generate many interrupt requests to the CPU per second. On some systems this overhead disrupts the browser rendering thread, causing frame drops during mouse movement. Microsoft released Windows 11 updates to address high frequency mouse input handling. If you experience this, try lowering your mouse polling rate to 500Hz during the test, or test without moving the mouse.',
    },
    {
      heading: 'How to Get the Most Accurate UFO Test Results',
      content:
        'Follow these steps before running the test for the most reliable results.',
      subSections: [
        {
          heading: 'Disable Variable Refresh Rate',
          content:
            'Turn off G-Sync or FreeSync before testing. Variable refresh rate technology adjusts your monitor refresh dynamically which can cause uneven spacing between UFO positions, making results harder to read.',
        },
        {
          heading: 'Close Background Tabs and Apps',
          content:
            'Close all other browser tabs and background applications. Discord, Spotify, and other apps consuming CPU or GPU resources can affect frame pacing and give inaccurate results.',
        },
        {
          heading: 'Plug In Your Laptop',
          content:
            'Always test with your laptop plugged into power. Battery saver mode throttles both CPU and GPU performance, which directly caps your browser frame rate.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Why does my UFO test show only 60 FPS on a 144Hz monitor?',
      answer:
        'The most common cause is Windows display settings being set to 60Hz. Right click your desktop, go to Display Settings, then Advanced Display, and change your refresh rate to 144Hz. Also check your cable type as older HDMI cables can cap refresh rates.',
    },
    {
      question: 'What is the UFO FPS test?',
      answer:
        'A UFO FPS test shows animated objects moving at different frame rates simultaneously, so you can visually compare how smooth 30, 60, 120, and 144 FPS look on your actual monitor. The format was popularized by Blur Busters, and our free browser version adds live refresh rate detection.',
    },
    {
      question: 'What is the difference between the UFO test and a regular FPS counter?',
      answer:
        'A software FPS counter like MSI Afterburner shows what your GPU produces. The UFO test shows what your monitor actually displays and what your eyes perceive. You can have 300 FPS from your GPU but only see 60 FPS on a 60Hz monitor.',
    },
    {
      question: 'Why does my FPS drop when I move my mouse during the UFO test?',
      answer:
        'High polling rate mice (1000Hz and above) can overwhelm the CPU with interrupt requests, disrupting the browser rendering thread. Try lowering your mouse polling rate to 500Hz during the test, or test without moving the mouse.',
    },
    {
      question: 'Can I see the difference between 60 and 144 FPS on the UFO test?',
      answer:
        'Yes. Most people can clearly see the difference. The 144 FPS track has noticeably less motion blur and the UFO appears sharper during movement. The difference between 60 and 144 is much more obvious than between 144 and 240.',
    },
    {
      question: 'Does the UFO test work on mobile?',
      answer:
        'Yes but mobile browsers are typically capped at 60Hz unless your phone has a high refresh rate display (90Hz or 120Hz). Most modern flagship phones support 120Hz which will show a visible difference on the test.',
    },
    {
      question: 'What does a good UFO FPS test result look like?',
      answer:
        'A good result shows clearly different motion blur levels on each track, with 144 FPS appearing noticeably sharper than 30 FPS. If all tracks look identical your monitor may be capped at 60Hz.',
    },
  ],
  relatedToolIds: ['fps-test', 'hz-detector', 'fps-reaction-test'],
}

export default post
