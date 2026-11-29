// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Selected research publications by Md Sakib Hossain Shovon.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-news",
          title: "News",
          description: "Research updates and milestones.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "nav-gallery",
          title: "Gallery",
          description: "Research moments, visual work, and media highlights.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/gallery/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "A downloadable CV will be available here soon.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-worked-as-a-trainee-ml-engineer-on-the-government-edge-project",
          title: 'Worked as a Trainee ML Engineer on the Government EDGE Project.',
          description: "",
          section: "News",},{id: "news-conducted-projects-as-a-research-assistant-associated-with-qatar-university-qatar",
          title: 'Conducted projects as a Research Assistant associated with Qatar University, Qatar.',
          description: "",
          section: "News",},{id: "news-began-a-research-collaboration-as-a-researcher-with-the-university-of-queensland-australia",
          title: 'Began a research collaboration as a Researcher with The University of Queensland, Australia....',
          description: "",
          section: "News",},{id: "news-co-founded-neurontreeai-a-nonprofit-initiative-for-ai-education-research-mentorship-collaboration-and-accessible-advanced-research-knowledge",
          title: 'Co-founded NeuronTreeAI, a nonprofit initiative for AI education, research mentorship, collaboration, and accessible...',
          description: "",
          section: "News",},{id: "news-started-my-m-s-in-artificial-intelligence-at-the-kim-jaechul-graduate-school-of-ai-kaist",
          title: 'Started my M.S. in Artificial Intelligence at the Kim Jaechul Graduate School of...',
          description: "",
          section: "News",},{id: "news-joined-the-statistical-artificial-intelligence-lab-sail-as-a-graduate-researcher-at-kaist",
          title: 'Joined the Statistical Artificial Intelligence Lab (SAIL) as a graduate researcher at KAIST....',
          description: "",
          section: "News",},{id: "news-started-the-project-titled-sdm-manufacturing-foundation-model-project-in-collaboration-with-kaist-snu-postech-and-keti",
          title: 'Started the project titled “SDM Manufacturing Foundation Model Project” in collaboration with KAIST,...',
          description: "",
          section: "News",},{id: "news-our-research-work-orthogonal-polynomial-approximation-for-matrix-log-normalization-in-global-covariance-pooling-was-accepted-at-bmvc-2026-in-collaboration-with-the-university-of-cambridge-uk-under-prof-pietro-liò-and-neurontreeai",
          title: 'Our research work, “Orthogonal Polynomial Approximation for Matrix Log Normalization in Global Covariance...',
          description: "",
          section: "News",},{id: "news-submitted-a-research-work-to-aaai-2027-in-collaboration-with-sailab-kaist-ai-kaist-visual-ai-group-and-neurontreeai",
          title: 'Submitted a research work to AAAI 2027 in collaboration with SAILab (KAIST AI),...',
          description: "",
          section: "News",},{id: "news-submitted-a-research-work-to-wacv-2027-in-collaboration-with-sailab-kaist-ai-and-neurontreeai",
          title: 'Submitted a research work to WACV 2027 in collaboration with SAILab (KAIST AI)...',
          description: "",
          section: "News",},{id: "news-submitted-my-m-s-thesis-work-to-iclr-2027-from-sail-kaist-ai",
          title: 'Submitted my M.S. thesis work to ICLR 2027 from SAIL, KAIST AI.',
          description: "",
          section: "News",},{id: "projects-automatic-bangla-number-plate-recognition-for-smart-toll-collection",
          title: 'Automatic Bangla Number Plate Recognition for Smart Toll Collection',
          description: "An AI project for automatic Bangla vehicle number plate recognition in intelligent toll collection infrastructure.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/bangla-number-plate-recognition/";
            },},{id: "projects-non-linear-motion-from-two-frames-cubic-hermite-trajectories-for-video-frame-interpolation",
          title: 'Non-Linear Motion from Two Frames: Cubic Hermite Trajectories for Video Frame Interpolation',
          description: "Continuous cubic Hermite trajectories for video frame interpolation.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/cubic-hermite-video-interpolation/";
            },},{id: "projects-i-splineflow-learning-monotone-spline-stochastic-interpolant-schedulers-for-few-step-generation",
          title: 'I-SplineFlow: Learning Monotone Spline Stochastic Interpolant Schedulers for Few-Step Generation',
          description: "Monotone I-spline schedulers for few-step diffusion and flow generation.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/isplineflow/";
            },},{id: "projects-orthogonal-polynomial-approximation-for-matrix-log-normalization-in-global-covariance-pooling",
          title: 'Orthogonal Polynomial Approximation for Matrix Log Normalization in Global Covariance Pooling',
          description: "Orthogonal polynomial approximations for efficient matrix logarithm normalization in global covariance pooling.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/orthogonal-polynomial-matrix-log-normalization/";
            },},{id: "projects-sdm-manufacturing-foundation-model-project",
          title: 'SDM Manufacturing Foundation Model Project',
          description: "An ongoing, large-scale manufacturing foundation model initiative involving leading Korean research institutions.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/sdm-manufacturing-foundation-model/";
            },},{id: "projects-spectra-source-preserving-editing-with-cross-scale-transform-and-representation-adaptation",
          title: 'SPECTRA: Source-Preserving Editing with Cross-Scale Transform and Representation Adaptation',
          description: "Source-preserving text-guided image editing across transform scales and directions.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/spectra/";
            },},{id: "projects-target-consistent-action-guidance-via-semi-unbalanced-optimal-transport-for-drifting-world-models",
          title: 'Target-Consistent Action Guidance via Semi-Unbalanced Optimal Transport for Drifting World Models',
          description: "Target-consistent action guidance for drifting world models.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/target-consistent-action-guidance/";
            },},{id: "projects-from-image-to-language-a-critical-analysis-of-visual-question-answering-approaches-challenges-and-opportunities",
          title: 'From Image to Language: A Critical Analysis of Visual Question Answering Approaches, Challenges,...',
          description: "A review of visual question answering approaches and challenges.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/visual-question-answering-review/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%73%61%6B%69%62@%6B%61%69%73%74.%61%63.%6B%72", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Sakib-Hossain-Shovon", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/md-sakib-hossain-shovon-601738178", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=9VM2SHYAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
