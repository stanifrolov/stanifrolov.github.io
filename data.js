// ============================================================
// Single source of content for the whole site.
// Every page (index, publications, cv, talks, teaching) renders
// from this file. To add a paper or a news item, edit HERE only.
//
// NOTE: news months are sourced from primary references (TMLR OpenReview /
// JMLR listings; official conference author-notification dates); see the
// trailing comments. The author supplied the talk and SuRE workshop months.
// Papers not online yet are intentionally omitted.
// ============================================================

const SITE = {
  name: "Stanislav Frolov",
  role: "Senior Researcher",
  affiliation: { short: "DFKI", name: "German Research Center for Artificial Intelligence (DFKI)", url: "https://www.dfki.de/en/web/" },
  location: "Kaiserslautern, Germany",
  email: "stani.frolov@gmail.com",
  photo: "images/profile.jpg",

  links: [
    { label: "Email",          key: "email",    url: "mailto:stani.frolov@gmail.com" },
    { label: "Google Scholar", key: "scholar",  url: "https://scholar.google.com/citations?hl=en&user=ZQbmL4wAAAAJ" },
    { label: "GitHub",         key: "github",   url: "https://github.com/stanifrolov/" },
    { label: "LinkedIn",       key: "linkedin", url: "https://www.linkedin.com/in/stanislav-frolov-379090105/" },
    { label: "Twitter",        key: "twitter",  url: "https://twitter.com/stfrolov" },
  ],

  bio: [
    `I am a Senior Researcher at <a href="https://www.dfki.de/en/web/">DFKI</a> in Kaiserslautern, working on generative visual intelligence. My research centers on multimodal generative models, efficient vision and generation, and world models. I received my Ph.D. in Computer Science from <a href="https://rptu.de/en/">RPTU Kaiserslautern-Landau</a>, advised by <a href="https://www.dfki.uni-kl.de/~dengel/indexEng.php">Prof. Andreas Dengel</a>, with a thesis on <a href="https://kluedo.ub.rptu.de/frontdoor/index/index/docId/9292">Controllable Deep Image Synthesis</a>. During my Ph.D. I interned at <a href="https://ai.meta.com/research/">Meta AI</a> in Paris and at <a href="https://research.adobe.com/">Adobe Research</a>. Before that, I worked as a big data engineer at <a href="https://www.inovex.de/en/">inovex</a> and completed my B.Sc. and M.Sc. in Electrical Engineering at the <a href="https://www.kit.edu/english/">Karlsruhe Institute of Technology (KIT)</a>. Feel free to <a href="mailto:stani.frolov@gmail.com">reach out</a> if you'd like to chat or collaborate.`,
  ],

  interests: [
    "Multimodal Generative Models", "Efficient Vision & Generation", "World Models",
  ],

  // ---------------- News, grouped by year (newest first) ----------------
  // date = short month label shown in the gutter ("" = none).
  newsExpandYears: 1, // show only the current year before "show earlier"
  newsByYear: [
    {
      year: "2026",
      items: [
        { date: "Dec", html: `Presented <a href="https://www.local-vocal.de/de">ANDI - Trusted Local Agents für Lokalzeitungen</a> at Media Made in RLP in Berlin.` },
        { date: "Nov", html: `Gave a talk on <a href="https://www.42kaiserslautern.de/event/ki-im-handwerk-was-heute-schon-funktioniert/">KI im Handwerk</a> at the Handwerkskammer der Pfalz in Kaiserslautern.` },
        { date: "Oct", html: `Presented <a href="https://www.dwih-tokyo.org/en/event/ai5/">Efficient AI - Technical Foundations</a> at the Japanese-French-German AI Symposium in Tokyo.` },
        { date: "Sep", html: `Joined the <a href="https://www.dcon.de/">AI Fishbowl</a> panel at DCON Servity Days in Kaiserslautern.` },
        { date: "Aug", html: `Helped organizing the <a href="https://sure-wshop.github.io/">1st SuRE Workshop</a> at <b>IJCAI 2026</b>.` }, // month supplied by the author
        { date: "Jun", html: `Talked about synthetic images against bias on the <a href="https://kiupdate.podigee.io/631-23-06-2026">Heise AI-Update podcast</a>.` }, // podcast dated 23 Jun 2026
        { date: "May", html: `<a href="https://arxiv.org/abs/2605.22098">TextTeacher</a> accepted at <b>TMLR</b>.` }, // TMLR papers index: May 2026 (OpenReview Xwb0aEUwKh)
        { date: "May", html: `<a href="https://arxiv.org/abs/2606.04820">OA-CutMix</a> and <a href="https://arxiv.org/abs/2411.12073">Just Leaf It</a> accepted at <b>ICANN 2026</b>.` }, // ICANN 2026 notification 29 May 2026
        { date: "Mar", html: `<a href="https://arxiv.org/abs/2509.21746">HyperCore</a>, <a href="https://arxiv.org/abs/2502.03656">dataset distillation for SR</a> and <a href="https://arxiv.org/abs/2411.10231">TaylorIR</a> accepted at <b>ICPR 2026</b>.` }, // ICPR 2026 notification 31 Mar 2026
        { date: "Mar", html: `<a href="https://arxiv.org/abs/2603.24086">LGTM</a> accepted at <b>IJCNN 2026</b>.` }, // IJCNN/WCCI 2026 notification 16-22 Mar 2026
        { date: "Feb", html: `<a href="https://arxiv.org/abs/2602.19946">When Pretty Isn't Useful</a> accepted at <b>CVPR 2026</b> as a <b>Highlight</b>!` }, // CVPR 2026 final decisions 20 Feb 2026
        { date: "Jan", html: `<a href="https://arxiv.org/abs/2511.09905">PRISM</a> and <a href="https://arxiv.org/abs/2506.15408">Unifying VXAI</a> accepted at <b>TMLR</b>.` }, // TMLR: both 01/2026
      ],
    },
    {
      year: "2025",
      items: [
        { date: "Oct", html: `Defended my Ph.D. thesis, <a href="https://kluedo.ub.rptu.de/frontdoor/index/index/docId/9292">Controllable Deep Image Synthesis</a>, at RPTU Kaiserslautern-Landau.` },
        { date: "Sep", html: `<a href="https://arxiv.org/abs/2403.03881">Unlocking Dataset Distillation with Diffusion Models</a> accepted at <b>NeurIPS 2025</b>.` }, // NeurIPS 2025 notification 18 Sep 2025
        { date: "May", html: `New survey on <a href="https://arxiv.org/abs/2505.17799">coreset selection</a> online.` },
        { date: "Mar", html: `New paper: <a href="https://arxiv.org/abs/2503.09399">ForAug</a> improves ViT training and mitigates bias (<a href="https://github.com/tobna/ForAug/">code</a>).` },
        { date: "Mar", html: `<a href="https://arxiv.org/abs/2503.09436">PromptMap</a> accepted at <b>ACM IUI 2025</b> (<a href="https://github.com/Bill2462/prompt-map">code</a>).` },
        { date: "Mar", html: `<a href="https://arxiv.org/abs/2411.15580">TKG-DM</a> accepted at <b>CVPR 2025</b> (<a href="https://github.com/ryugo417/TKG-DM">code</a>).` },
        { date: "Feb", html: `New paper: <a href="https://arxiv.org/abs/2502.12691">SDT2I</a>, controllable spherical text-to-image synthesis (<a href="https://github.com/sdt2i/spherical-dense-text-to-image">code</a>).` },
      ],
    },
    {
      year: "2024",
      items: [
        { date: "Nov", html: `Five new arXiv papers: <a href="https://arxiv.org/abs/2411.15580">TKG-DM</a>, <a href="https://arxiv.org/abs/2411.12073">Just Leaf It</a>, <a href="https://arxiv.org/abs/2411.12115">Distill the Best</a>, <a href="https://arxiv.org/abs/2411.12072">ZIDO</a>, and <a href="https://arxiv.org/abs/2411.10231">TaylorIR</a>.` },
        { date: "Oct", html: `Started as <b>Senior Researcher</b> at DFKI.` },
        { date: "Jul", html: `<a href="https://arxiv.org/abs/2407.15507">SpotDiffusion</a> (fast seamless panoramas over time) accepted to <b>WACV 2025</b> in the first round.` },
        { date: "Jul", html: `<a href="https://arxiv.org/abs/2404.07564">ObjBlur</a> accepted to <b>ACM Multimedia 2024</b>.` },
        { date: "Apr", html: `New papers online: <a href="https://arxiv.org/abs/2404.17670">Federated Super-Resolution</a> and <a href="https://arxiv.org/abs/2404.07564">ObjBlur</a>.` },
        { date: "Mar", html: `New paper: <a href="https://arxiv.org/abs/2403.03881">LD3M</a>, latent dataset distillation with diffusion models.` },
        { date: "Jan", html: `New <a href="https://arxiv.org/abs/2401.00736">survey on diffusion models for super-resolution</a> online.` },
      ],
    },
    {
      year: "2023",
      items: [
        { date: "Aug", html: `New paper: <a href="https://arxiv.org/abs/2308.07977">YODA</a> uses dynamic attention-guided diffusion for super-resolution.` },
        { date: "Jul", html: `<a href="https://arxiv.org/abs/2307.04593">Differential Wavelet Amplifier</a> was accepted to <b>ICANN 2023</b>.` },
        { date: "Jun", html: `Our <a href="https://arxiv.org/abs/2304.04518">image compression</a> study was accepted at the <b>ICML 2023</b> workshop on neural compression.` },
        { date: "Apr", html: `New paper: <a href="https://arxiv.org/abs/2304.01994">DiWa</a> uses wavelets to improve diffusion-based super-resolution.` },
        { date: "Feb", html: `Our <a href="https://arxiv.org/abs/2209.13131">Super-Resolution survey</a> was accepted to <b>TPAMI</b>.` },
      ],
    },
    {
      year: "2022",
      items: [
        { date: "Aug", html: `Started a research internship at <a href="https://ai.meta.com/research/">Meta AI</a> in Paris, working on 360&deg; image generation.` },
        { date: "Jul", html: `Our <a href="https://arxiv.org/abs/2204.02035">DT2I</a> paper was accepted to <b>ICANN 2022</b>.` },
      ],
    },
  ],

  // ---------------- Complete publications, grouped, newest first ----------------
  // selected: N marks a paper for the "Selected Publications" block on the home
  // page (N = display order there). thumb = optional image for that block.
  publications: [
    {
      group: "Preprints",
      items: [
        { title: "MotionEVA: Real-Time Streaming Text-to-Motion Synthesis with Empirical Variational Autoencoders",
          authors: "R. Takahashi, R. Morita, S. Frolov, B. Moser, K. Watanabe, A. Dengel, J. Zhou, K. Shiohara",
          venue: "arXiv", year: "2026", url: "https://arxiv.org/abs/2612.07664" },
        { title: "Where Did the Light Come From? Diagnosing Cast-Shadow Reasoning in VLMs and Borrowing the Missing Shadow Prior from Image Generation Models",
          authors: "R. Morita, S. Kitada, S. Frolov, B. Moser, K. Watanabe, R. Takahashi, J. Zhou, A. Dengel",
          venue: "arXiv", year: "2026", url: "https://arxiv.org/abs/2610.30740" },
        { title: "The Self-Improvement Problem",
          authors: "B. Moser, S. Frolov, T. Nauen, F. Raue, A. Dengel",
          venue: "arXiv", year: "2026", url: "https://arxiv.org/abs/2610.21646" },
        { title: "Walking the Score Manifold: Continuous-time Generative Dynamics on Learned Data Manifolds",
          authors: "J. Tauberschmidt, B. Moser, S. Frolov, A. Dengel, A. Duncan, S. Vollmer",
          venue: "arXiv", year: "2026", url: "https://arxiv.org/abs/2609.17901" },
        { title: "Layers Matter: Why Continual Learning Regularization Should Be Layer-Adaptive",
          authors: "B. Moser, A. Anwar, T. Nauen, S. Muralidhara, F. Raue, R. Schuster, S. Frolov, A. Dengel",
          venue: "arXiv", year: "2026", url: "https://arxiv.org/abs/2608.15901" },
        { title: "LUMA: Benchmarking Segmentation via a Lightweight Universal Mask Adapter",
          authors: "T. Nauen, A. Billimoria, F. Raue, S. Frolov, B. Moser, A. Dengel",
          venue: "arXiv", year: "2026", url: "https://arxiv.org/abs/2607.00687" },
        { title: "LimeCross: Context-Conditioned Layered Image Editing with Structural Consistency",
          authors: "R. Morita, S. Frolov, B. Moser, K. Watanabe, R. Takahashi, I. Sukeda, A. Dengel",
          venue: "arXiv", year: "2026", url: "https://arxiv.org/abs/2605.10319" },
        { title: "Hyperspherical Forward-Forward with Prototypical Representations",
          authors: "S. Sarode, B. Moser, J. Folz, F. Raue, T. Nauen, S. Frolov, A. Dengel",
          venue: "arXiv", year: "2026", url: "https://arxiv.org/abs/2605.00082" },
        { title: "SubZeroCore: A Submodular Approach with Zero Training for Coreset Selection",
          authors: "B. Moser, T. Nauen, A. Shanbhag, F. Raue, S. Frolov, J. Folz, A. Dengel",
          venue: "arXiv", year: "2025", url: "https://arxiv.org/abs/2509.21748" },
        { title: "ForAug: Recombining Foregrounds and Backgrounds to Improve Vision Transformer Training with Bias Mitigation",
          authors: "T. Nauen, B. Moser, F. Raue, S. Frolov, A. Dengel",
          venue: "arXiv", year: "2025", url: "https://arxiv.org/abs/2503.09399",
          extra: [{ label: "code", url: "https://github.com/tobna/ForAug/" }] },
      ],
    },
    {
      group: "2026",
      items: [
        { title: "PASTA: Prompt-Aware Shared-Latent Training-Free Annealed Diffusion Sampling",
          authors: "R. Ajiki, R. Morita, S. Frolov, B. Moser, K. Watanabe, R. Takahashi, A. Dengel, J. Zhou",
          venue: "ICONIP", year: "2026", url: "https://doi.org/10.1007/978-981-92-8134-3_11",
          extra: [{ label: "arXiv", url: "https://arxiv.org/abs/2610.32390" }] },
        { title: "When Pretty Isn't Useful: Investigating Why Modern Text-to-Image Models Fail as Reliable Training Data Generators",
          authors: "K. Adamkiewicz, B. Moser, S. Frolov, T. Nauen, F. Raue, A. Dengel",
          venue: "CVPR", year: "2026", note: "Highlight", url: "https://arxiv.org/abs/2602.19946",
          extra: [{ label: "project page", url: "https://bill2462.github.io/When-Pretty-Isn-t-Useful-page/" }, { label: "code", url: "https://github.com/Bill2462/When-Pretty-Isn-t-Useful-codebase" }],
          selected: 1, star: true, thumb: "images/whenpretty.png" },
        { title: "Unifying VXAI: A Systematic Review and Framework for the Evaluation of Explainable AI",
          authors: "D. Dembinsky, A. Lucieri, S. Frolov, H. Najjar, K. Watanabe, A. Dengel",
          venue: "TMLR", year: "2026", url: "https://arxiv.org/abs/2506.15408",
          extra: [{ label: "project page", url: "https://vxai.dfki.de/" }],
          selected: 2, thumb: "images/vxai.png" },
        { title: "PRISM: Diversifying Dataset Distillation by Decoupling Architectural Priors",
          authors: "B. Moser, S. Sarode, F. Raue, S. Frolov, K. Adamkiewicz, A. Shanbhag, J. Folz, T. Nauen, A. Dengel",
          venue: "TMLR", year: "2026", url: "https://arxiv.org/abs/2511.09905" },
        { title: "TextTeacher: What Can Language Teach About Images?",
          authors: "T. Nauen, S. Frolov, B. Moser, F. Raue, A. Anwar, A. Dengel",
          venue: "TMLR", year: "2026", url: "https://arxiv.org/abs/2605.22098" },
        { title: "OA-CutMix: Correcting the Label Bias of CutMix",
          authors: "T. Nauen, S. Frolov, F. Raue, B. Moser, A. Dengel",
          venue: "ICANN", year: "2026", url: "https://doi.org/10.1007/978-3-032-38401-0_32",
          extra: [{ label: "arXiv", url: "https://arxiv.org/abs/2606.04820" }] },
        { title: "Just Leaf It: Accelerating Diffusion Classifiers with Hierarchical Class Pruning",
          authors: "A. Shanbhag, B. Moser, T. Nauen, S. Frolov, F. Raue, A. Dengel",
          venue: "ICANN", year: "2026", url: "https://doi.org/10.1007/978-3-032-38404-1_24",
          extra: [{ label: "arXiv", url: "https://arxiv.org/abs/2411.12073" }] },
        { title: "LGTM: Training-Free Light-Guided Text-to-Image Diffusion Model via Initial Noise Manipulation",
          authors: "R. Morita, S. Frolov, B. Moser, K. Watanabe, R. Takahashi, A. Dengel",
          venue: "IJCNN", year: "2026", url: "https://arxiv.org/abs/2603.24086" },
        { title: "HyperCore: Coreset Selection under Noise via Hypersphere Models",
          authors: "B. Moser, A. Shanbhag, T. Nauen, S. Frolov, F. Raue, J. Folz, A. Dengel",
          venue: "ICPR", year: "2026", url: "https://arxiv.org/abs/2509.21746" },
        { title: "A Study in Dataset Distillation for Image Super-Resolution",
          authors: "T. Dietz, B. Moser, T. Nauen, F. Raue, S. Frolov, A. Dengel",
          venue: "ICPR", year: "2026", url: "https://arxiv.org/abs/2502.03656" },
        { title: "A Low-Resolution Image is Worth 1x1 Words: Enabling Fine Image Super-Resolution with Transformers and TaylorShift",
          authors: "S. Nagaraju, B. Moser, T. Nauen, S. Frolov, F. Raue, A. Dengel",
          venue: "ICPR", year: "2026", url: "https://arxiv.org/abs/2411.10231" },
        { title: "Towards Facilitated Fairness Assessment of AI-based Skin Lesion Classifiers Through GenAI-based Image Synthesis",
          authors: "S. Frolov, K. Watanabe, A. Lucieri, A. Dengel",
          venue: "WACV Workshops", year: "2026", url: "https://arxiv.org/abs/2507.17860" },
      ],
    },
    {
      group: "2025",
      items: [
        { title: "PromptMap: An Alternative Interaction Style for AI-Based Image Generation",
          authors: "K. Adamkiewicz, P. W. Woźniak, J. Dominiak, A. Romanowski, J. Karolus, S. Frolov",
          venue: "ACM IUI", year: "2025", url: "https://arxiv.org/abs/2503.09436",
          extra: [{ label: "code", url: "https://github.com/Bill2462/prompt-map" }],
          selected: 3, thumb: "images/promptmap.png" },
        { title: "Unlocking Dataset Distillation with Diffusion Models",
          authors: "B. Moser, F. Raue, S. Palacio, S. Frolov, A. Dengel",
          venue: "NeurIPS", year: "2025", url: "https://arxiv.org/abs/2403.03881",
          selected: 4, thumb: "images/ld3m.png" },
        { title: "TKG-DM: Training-free Chroma Key Content Generation Diffusion Model",
          authors: "R. Morita, S. Frolov, B. Moser, T. Shirakawa, K. Watanabe, A. Dengel, J. Zhou",
          venue: "CVPR", year: "2025", url: "https://arxiv.org/abs/2411.15580",
          extra: [{ label: "code", url: "https://github.com/ryugo417/TKG-DM" }],
          selected: 5, thumb: "images/tkg_dm.png" },
        { title: "SpotDiffusion: A Fast Approach For Seamless Panorama Generation Over Time",
          authors: "S. Frolov, B. Moser, A. Dengel",
          venue: "WACV", year: "2025", url: "https://arxiv.org/abs/2407.15507",
          extra: [{ label: "project page", url: "https://spotdiffusion.github.io/" }, { label: "code", url: "https://github.com/stanifrolov/spotdiffusion" }],
          selected: 6, thumb: "images/spotdiff.png" },
        { title: "Dynamic Attention-Guided Diffusion for Image Super-Resolution",
          authors: "S. Frolov, B. Moser, F. Raue, S. Palacio, A. Dengel",
          venue: "WACV", year: "2025", url: "https://arxiv.org/abs/2308.07977",
          selected: 7, thumb: "images/yoda.png" },
        { title: "Multi-Label Scene Classification in Remote Sensing Benefits from Image Super-Resolution",
          authors: "A. Mudraje, B. Moser, S. Frolov, A. Dengel",
          venue: "IGARSS", year: "2025", url: "https://arxiv.org/abs/2501.06720" },
        { title: "Distill the Best, Ignore the Rest: Improving Dataset Distillation with Loss-Value-Based Pruning",
          authors: "B. Moser, F. Raue, T. Nauen, S. Frolov, A. Dengel",
          venue: "IJCNN", year: "2025", url: "https://arxiv.org/abs/2411.12115" },
        { title: "When 512x512 is Not Enough: Local Degradation-Aware Multi-Diffusion for Extreme Image Super-Resolution",
          authors: "B. Moser, S. Frolov, T. Nauen, F. Raue, A. Dengel",
          venue: "ICIP", year: "2025", url: "https://arxiv.org/abs/2411.12072" },
        { title: "Spherical Dense Text-to-Image Synthesis",
          authors: "T. Winter, S. Frolov, B. Moser, A. Dengel",
          venue: "Technical Report", year: "2025", url: "https://arxiv.org/abs/2502.12691",
          extra: [{ label: "project page", url: "https://sdt2i.github.io/" }, { label: "code", url: "https://github.com/sdt2i/spherical-dense-text-to-image" }] },
      ],
    },
    {
      group: "2024",
      items: [
        { title: "ObjBlur: A Curriculum Learning Approach With Progressive Object-Level Blurring for Improved Layout-to-Image Generation",
          authors: "S. Frolov, B. Moser, S. Palacio, A. Dengel",
          venue: "ACM Multimedia", year: "2024", url: "https://arxiv.org/abs/2404.07564" },
        { title: "Diffusion Models, Image Super-Resolution, and Everything: A Survey",
          authors: "B. Moser, A. Shanbhag, F. Raue, S. Frolov, S. Palacio, A. Dengel",
          venue: "TNNLS", year: "2024", url: "https://ieeexplore.ieee.org/abstract/document/10737883" },
        { title: "Federated Learning for Blind Image Super-Resolution",
          authors: "B. Moser, A. Shanbhag, F. Raue, S. Frolov, S. Palacio, A. Dengel",
          venue: "ICONIP", year: "2024", url: "https://arxiv.org/abs/2404.17670" },
      ],
    },
    {
      group: "2023",
      items: [
        { title: "Are Visual Recognition Models Robust to Image Compression?",
          authors: "J. M. Janeiro, S. Frolov, A. El-Nouby, J. Verbeek",
          venue: "ICML Workshops", year: "2023", url: "https://arxiv.org/abs/2304.04518" },
        { title: "Hitchhiker's Guide to Super-Resolution: Introduction and Recent Advances",
          authors: "B. Moser, F. Raue, S. Frolov, S. Palacio, J. Hees, A. Dengel",
          venue: "TPAMI", year: "2023", url: "https://ieeexplore.ieee.org/abstract/document/10041995",
          extra: [{ label: "project page", url: "https://brian-moser.github.io/hitchhikers-guide-to-sr/" }] },
        { title: "Waving Goodbye to Low-Res: A Diffusion-Wavelet Approach for Image Super-Resolution",
          authors: "B. Moser, S. Frolov, F. Raue, S. Palacio, A. Dengel",
          venue: "IJCNN", year: "2023", url: "https://ieeexplore.ieee.org/abstract/document/10651227" },
        { title: "DWA: Differential Wavelet Amplifier for Image Super-Resolution",
          authors: "B. Moser, S. Frolov, F. Raue, S. Palacio, A. Dengel",
          venue: "ICANN", year: "2023", url: "https://link.springer.com/chapter/10.1007/978-3-031-44210-0_19" },
      ],
    },
    {
      group: "2022",
      items: [
        { title: "DT2I: Dense Text-to-Image Generation from Region Descriptions",
          authors: "S. Frolov, P. Bansal, J. Hees, A. Dengel",
          venue: "ICANN", year: "2022", url: "https://arxiv.org/abs/2204.02035" },
      ],
    },
    {
      group: "2021",
      items: [
        { title: "Adversarial Text-to-Image Synthesis: A Review",
          authors: "S. Frolov, T. Hinz, F. Raue, J. Hees, A. Dengel",
          venue: "Neural Networks", year: "2021", url: "https://www.sciencedirect.com/science/article/pii/S0893608021002823",
          selected: 8, thumb: "images/t2i_review.png" },
        { title: "Hybrid-S2S: Video Object Segmentation with Recurrent Networks and Correspondence Matching",
          authors: "F. Azimi, S. Frolov, F. Raue, J. Hees, A. Dengel",
          venue: "VISIGRAPP", year: "2021", url: "https://arxiv.org/abs/2010.05069",
          extra: [{ label: "code", url: "https://github.com/fatemehazimi990/HS2S" }] },
        { title: "AttrLostGAN: Attribute Controlled Image Synthesis from Reconfigurable Layout and Style",
          authors: "S. Frolov, A. Sharma, T. Karayil, J. Hees, A. Dengel",
          venue: "GCPR", year: "2021", url: "https://arxiv.org/abs/2103.13722",
          extra: [{ label: "code", url: "https://github.com/stanifrolov/AttrLostGAN" }] },
        { title: "Combining Transformer Generators with Convolutional Discriminators",
          authors: "S. Frolov, R. Durall, J. Hees, F. Raue, F.-J. Pfreundt, A. Dengel, J. Keuper",
          venue: "GCAI", year: "2021", url: "https://arxiv.org/abs/2105.10189" },
      ],
    },
    {
      group: "2020",
      items: [
        { title: "Leveraging Visual Question Answering to Improve Text-to-Image Synthesis",
          authors: "S. Frolov, S. Jolly, J. Hees, A. Dengel",
          venue: "LANTERN Workshop at COLING", year: "2020", url: "https://aclanthology.org/2020.lantern-1.2/" },
      ],
    },
  ],

  // ---------------- CV summary ----------------
  summary: `Researcher with 6+ years of experience in foundational research on generative visual intelligence. At DFKI since 2019, focusing on multimodal generative models, efficient vision and generation, and world models. Experienced in student supervision, research project acquisition and teaching.`,

  employment: [
    { role: "Senior Researcher", org: "DFKI", orgUrl: "https://www.dfki.de/en/web/", place: "Kaiserslautern, Germany", dates: "Oct 2024 – present" },
    { role: "Research Scientist Intern", org: "Meta AI", orgUrl: "https://ai.meta.com/research/", place: "Paris, France", dates: "Aug 2022 – Feb 2023" },
    { role: "Research Scientist Intern", org: "Adobe Research", orgUrl: "https://research.adobe.com/", place: "Remote, USA", dates: "May 2021 – Aug 2021" },
    { role: "Research Associate", org: "DFKI", orgUrl: "https://www.dfki.de/en/web/", place: "Kaiserslautern, Germany", dates: "Aug 2019 – Sep 2024" },
    { role: "Big Data Engineer", org: "inovex GmbH", orgUrl: "https://www.inovex.de/en/", place: "Karlsruhe, Germany", dates: "Jan 2018 – Jul 2019" },
  ],

  education: [
    { degree: "Ph.D. in Computer Science", school: "RPTU Kaiserslautern-Landau, Germany", dates: "2019 – 2025",
      thesis: `Thesis: <a href="https://kluedo.ub.rptu.de/frontdoor/index/index/docId/9292">Controllable Deep Image Synthesis</a>`,
      advisor: `Advisor: Prof. Andreas Dengel` },
    { degree: "M.Sc. in Electrical Engineering & IT", school: "Karlsruhe Institute of Technology (KIT), Germany", dates: "2015 – 2017",
      thesis: `Thesis: Deep Recurrent Neural Networks for Multiple Object Tracking`,
      advisor: `Advisor: Prof. Christoph Stiller` },
    { degree: "B.Sc. in Electrical Engineering & IT", school: "Karlsruhe Institute of Technology (KIT), Germany", dates: "2011 – 2015",
      thesis: `Thesis: Setup of Optical SNR Measurement and System Characterization`,
      advisor: `Advisor: Prof. Christian Koos` },
  ],

  honors: [
    { when: "2019 – 2024", html: `<b>Doctoral Scholarship</b>, Technical University of Kaiserslautern.` },
    { when: "2022", html: `<b>Otto A. Wipprecht Scholarship</b>, supporting internships abroad.` },
    { when: "2016", html: `<b>Hackathon Award, 1st place</b>, Hack Stuttgart.` },
  ],

  languages: [
    { lang: "German", level: "native" },
    { lang: "English", level: "fluent" },
    { lang: "Russian", level: "proficient" },
    { lang: "Finnish", level: "basic" },
  ],

  // ---------------- Talks & Press ----------------
  talks: [
    { year: "2026", month: "Dec", venue: "Media Made in RLP", place: "Berlin, Germany", title: "ANDI - Trusted Local Agents für Lokalzeitungen", url: "https://www.local-vocal.de/de" },
    { year: "2026", month: "Nov", venue: "Handwerkskammer der Pfalz", place: "Kaiserslautern, Germany", title: "KI im Handwerk", url: "https://www.42kaiserslautern.de/event/ki-im-handwerk-was-heute-schon-funktioniert/" },
    { year: "2026", month: "Oct", venue: "Japanese-French-German AI Symposium", place: "Tokyo, Japan", title: "Efficient AI - Technical Foundations", url: "https://www.dwih-tokyo.org/en/event/ai5/" },
    { year: "2026", month: "Sep", venue: "DCON Servity Days", place: "Kaiserslautern, Germany", title: "Panel Discussion - AI Fishbowl", url: "https://www.dcon.de/" },
    { year: "2026", venue: "Bosch", place: "", title: "Efficient Generative Models &amp; Trends" },   // July 2026
    { year: "2026", venue: "NVIDIA", place: "", title: "Generative Models: New Advances" },          // 17 March 2026
    { year: "2025", venue: "DFKI", place: "Kaiserslautern", title: "Creating Pixels: Image Generation with AI" },
    { year: "2024", venue: "Meta", place: "Online", title: "Effective and Efficient Deep Image Synthesis" },
    { year: "2021", venue: "IAV", place: "Kaiserslautern", title: "Controllable Image Generation with Natural Language" },
    { year: "2020", venue: "Fraunhofer ITWM", place: "Kaiserslautern", title: "High-Resolution Fashion Image Synthesis with StyleGANv2" },
    { year: "2018", venue: "inovex", place: "Munich", title: "Computer Vision – From Traditional Approaches to Deep Neural Networks" },
  ],

  press: [
    { year: "2026", outlet: "Podcast, Heise", title: "AI-Update Deep-Dive: Synthetic Images Against Bias", url: "https://kiupdate.podigee.io/631-23-06-2026" },
    { year: "2026", outlet: "Article, Heise", title: "Fair AI in Dermatology: When the Computer Invents Cancer", url: "https://www.heise.de/hintergrund/Faire-KI-in-der-Hautmedizin-Wenn-der-Rechner-Krebs-erfindet-11327176.html" },
    { year: "2026", outlet: "DIN SPEC 92007", title: "General Requirements for Test Data Sets", url: "https://www.dinmedia.de/en/technical-rule/din-spec-92007/401804562" },
    { year: "2026", outlet: "Article, Heise", title: "DFKI Project: AI-Generated Skin Cancer", url: "https://www.heise.de/news/DFKI-Projekt-KI-generierter-Hautkrebs-11265962.html" },
    { year: "2018", outlet: "Podcast, Techtiefen", title: "Computer Vision – From Classical Methods to AI", url: "https://podcast365.de/folgen/techtiefen/6-computer-vision-ktqmBl7R89" },
  ],

  // ---------------- Teaching, Supervision, Service ----------------
  // what = role + course; org = institution, rendered on its own line below.
  teaching: [
    { when: "SS 2026",    what: `Co-Instructor, Image Generation &amp; Enhancement`, org: `RPTU Kaiserslautern-Landau` },
    { when: "WS 2025/26", what: `Co-Instructor, Image Synthesis, Diffusion Models and Text-to-Image`, org: `RPTU Kaiserslautern-Landau` },
    { when: "SS 2025",    what: `Co-Instructor, Image Generation &amp; Enhancement`, org: `RPTU Kaiserslautern-Landau` },
    { when: "WS 2024/25", what: `Co-Instructor, Image Synthesis, Diffusion Models and Text-to-Image`, org: `RPTU Kaiserslautern-Landau` },
    { when: "WS 2018/19", what: `Co-Instructor, AI &amp; Computer Vision Lab`, org: `Hochschule Karlsruhe` },
    { when: "WS 2014/15", what: `Teaching Assistant, Programming Lab`, org: `Karlsruhe Institute of Technology` },
  ],

  supervision: {
    msc: [
      "Adversarial Flow Matching Networks, A. Lonkar (2026)",
      "Image Inpainting with Flow Matching Models, R. Fernandes (2026)",
      "Vision-Language Dataset Distillation with LDMs, A. Saxena (2025)",
      "Alternative Interaction for AI-Based Image Generation, K. Adamkiewicz (2024)",
      "Fine-grained Text-to-Image Synthesis, P. Bansal (2021)",
      "Attribute-Controlled Image Generation from Layout, A. Sharma (2020)",
      "Neural Networks for Detection of Pedestrian Crossing Intentions, J. Bender (2018)",
    ],
    bsc: [
      "Spherical Dense Text-to-Image Synthesis, T. Winter (2024)",
      "Analyzing Layout-to-Image Generation, C. Grzonkowski (2021)",
    ],
  },

  service: [
    { html: `Reviewer for major conferences incl. NeurIPS, CVPR, ICLR, ICML, ICCV, ECCV, AAAI, TMLR, TPAMI.` },
  ],
};

// ---- shared helpers ----
function boldFrolov(authors) {
  return authors.replace(/S\. Frolov/g, "<strong>S. Frolov</strong>");
}
function selectedPubs() {
  var out = [];
  SITE.publications.forEach(function (g) {
    g.items.forEach(function (p) { if (p.selected) out.push(p); });
  });
  out.sort(function (a, b) { return a.selected - b.selected; });
  return out;
}
