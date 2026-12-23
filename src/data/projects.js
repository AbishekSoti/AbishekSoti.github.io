import { embeddedPaper, generalisationPaper } from "./publications.js";

export const projectCategories = [
  { label: "All", value: "all" },
  { label: "Audio ML", value: "audio-ml" },
  { label: "Computer Vision", value: "computer-vision" },
  { label: "Neuromorphic", value: "neuromorphic" },
  { label: "Edge AI", value: "edge-ai" },
  { label: "Software", value: "software" },
];

export const projects = [
  {
    slug: "underwater-acoustic-vessel-classification",
    title: "Underwater Acoustic Vessel Classification",
    category: "Audio ML",
    visual: {
      variant: "benchmark",
      benchmark: {
        title: "DeepShip test macro-F1",
        note: "Evaluation on unseen recordings",
        scores: [
          { label: "Mel spectrogram", value: 72.26 },
          { label: "STFT", value: 71.29 },
          { label: "MFCC", value: 67.35 },
          { label: "CQT", value: 64.02 },
        ],
      },
      credits: [
        {
          name: "Selected CNN results from Table 3, Towards Deployable Underwater Vessel Classification",
          href: "https://arxiv.org/html/2609.29179v1#S3.T3",
        },
      ],
    },
    categories: ["audio-ml", "edge-ai", "software"],
    displayOrder: 2,
    highlight:
      "Reached 72.26% test macro-F1 with a 157K-parameter CNN on DeepShip clips from unseen recordings.",
    problem:
      "Underwater acoustic classification needs reliable models that distinguish vessel signatures while remaining efficient enough for realistic deployment constraints.",
    built:
      "Built a Python training and evaluation pipeline with recording-overlap checks, reproducible splits and comparisons across six signal representations.",
    contribution:
      "Audited ShipsEar for possible recording overlap and designed a recording-held-out DeepShip evaluation. Compared compact CNNs, Transformers and classical baselines.",
    outcome:
      "A 157K-parameter CNN reached 72.26% test macro-F1 on DeepShip. An 11.17M-parameter ResNet-18 showed no validation improvement in the matched comparison.",
    tags: ["Python", "PyTorch", "ShipsEar", "DeepShip", "Signal Processing", "Grouped Evaluation"],
    links: {
      demo: null,
      code: null,
      publication: generalisationPaper.href,
    },
    caseStudy: {
      overview:
        "How well does an underwater acoustic classifier work on recordings it has never seen? This study compares compact and larger models under a recording-held-out protocol.",
      approach: [
        "Split 47.2 hours of DeepShip audio by recording before segmentation.",
        "Compared six signal representations across CNNs, Transformers and classical models.",
      ],
      architecture:
        "Recording-level partitioning, followed by clip extraction, feature computation, training and held-out evaluation.",
      results:
        "The 157K-parameter CNN reached 72.26% test macro-F1 on DeepShip. The 11.17M-parameter ResNet-18 showed no validation improvement under matched conditions.",
      decisions: [
        "Used grouped evaluation to keep clips from the same recording together.",
      ],
      limitations: [
        "The two-layer CNN averaged 99.14% macro-F1 across five seeds on the supplied ShipsEar split. Possible recording overlap limits what that figure says about unseen recordings.",
      ],
    },
  },
  {
    slug: "event-based-vision-neuromorphic-sensing",
    title: "Event-Based Vision and Neuromorphic Sensing",
    category: "Neuromorphic",
    image: "/assets/project-images/event-stream-faces.png",
    imageAlt: "Faces represented as sparse asynchronous event-camera streams",
    visual: {
      variant: "event-stream",
      images: [
        {
          src: "/assets/project-images/event-stream-faces.png",
          alt: "Neuromorphic camera event streams showing faces, predictions and facial landmarks",
        },
      ],
      credits: [
        {
          name: "Faces in Event Streams, Ulzhanbis",
          href: "https://commons.wikimedia.org/wiki/File:Faces_in_Event_Streams.png",
          license: "CC BY 4.0",
          licenseHref: "https://creativecommons.org/licenses/by/4.0/",
        },
      ],
    },
    categories: ["neuromorphic", "computer-vision", "edge-ai", "software"],
    displayOrder: 5,
    highlight: "Built an automated test rig to characterise individual event-camera pixels under controlled lighting.",
    problem:
      "Event cameras produce asynchronous data that needs specialised tooling for sensor characterisation, event processing and deployment-aware analysis.",
    built:
      "Built a Prophesee test rig with Arduino-controlled lighting and a Python workflow for live acquisition and offline playback.",
    contribution:
      "Analysed event timing, pixel position and polarity to identify pixels with excessive activity or weak responses to changing illumination.",
    outcome:
      "Enabled repeatable pixel-level characterisation under controlled changes in lighting.",
    tags: ["Event Cameras", "Prophesee", "Faery", "Python", "Arduino", "Compression", "Raspberry Pi"],
    links: {
      demo: null,
      code: null,
      publication: null,
    },
    caseStudy: {
      overview:
        "A research-engineering project around event-based vision workflows and neuromorphic sensing infrastructure.",
      approach: [
        "Processed asynchronous event streams with Python tooling.",
        "Used Faery and live/offline workflows where appropriate.",
        "Connected sensor experiments with Arduino-controlled stimulus or calibration workflows.",
        "Considered compression and embedded constraints for practical deployment contexts.",
      ],
      architecture:
        "Event camera -> acquisition workflow -> event processing pipeline -> characterisation/compression analysis -> embedded feasibility review.",
      results:
        "Improved research workflow reliability and supported neuromorphic sensing analysis across acquisition, processing and characterisation.",
      decisions: [
        "Matched the workflow to asynchronous event data instead of forcing frame-based assumptions.",
        "Connected acquisition, characterisation and compression work in a repeatable pipeline.",
      ],
      limitations: [
        "Detailed sensor settings remain part of ongoing research.",
      ],
    },
  },
  {
    slug: "foodvision-mini-deployed-computer-vision",
    title: "FoodVision Mini - Deployed Computer Vision",
    category: "Computer Vision",
    image: "/assets/project-images/foodvision-pizza.jpg",
    imageAlt: "Pizza, steak and sushi photographs representing visual food classification",
    visual: {
      variant: "triptych",
      images: [
        {
          src: "/assets/project-images/foodvision-pizza.jpg",
          alt: "Pizza photographed from above",
          label: "Pizza",
        },
        {
          src: "/assets/project-images/foodvision-steak.jpg",
          alt: "Cooked steak served on a plate",
          label: "Steak",
        },
        {
          src: "/assets/project-images/foodvision-sushi.jpg",
          alt: "Sushi rolls arranged on a plate",
          label: "Sushi",
        },
      ],
      credits: [
        {
          name: "Pizza: Pinar Kucuk",
          href: "https://unsplash.com/photos/pizza-on-plate-Ae7jQFDTPk4",
          license: "Unsplash License",
          licenseHref: "https://unsplash.com/license",
        },
        {
          name: "Steak: UY VO",
          href: "https://unsplash.com/photos/steak-on-plate-M6dFjjpoqfU",
          license: "Unsplash License",
          licenseHref: "https://unsplash.com/license",
        },
        {
          name: "Sushi: Israel Albornoz",
          href: "https://unsplash.com/photos/a-platter-of-sushi-with-various-toppings-kNH31Q7MDUY",
          license: "Unsplash License",
          licenseHref: "https://unsplash.com/license",
        },
      ],
    },
    categories: ["computer-vision", "software"],
    displayOrder: 3,
    highlight: "Built a Vision Transformer from scratch, then benchmarked and shipped the smaller classifier as an interactive web demo.",
    problem:
      "Image-classification projects should show more than notebook accuracy: they should compare models, support reproducible inference and provide a usable demo.",
    built:
      "Implemented a Vision Transformer from scratch in PyTorch, benchmarked it against EfficientNet-B2 and deployed the smaller model to Hugging Face Spaces.",
    contribution:
      "Built the model training, evaluation and deployment workflow as a user-facing computer vision portfolio project.",
    outcome:
      "Demonstrates computer vision, transfer learning, model evaluation, reproducible inference and public ML deployment experience.",
    tags: ["PyTorch", "Computer Vision", "EfficientNetB2", "Vision Transformer", "Hugging Face", "Deployment"],
    links: {
      demo: null,
      code: null,
      notebook: "https://colab.research.google.com/drive/1LbqhOxNBCYqbtpta0beVU3dticSxIOUj?usp=sharing",
      publication: null,
    },
    caseStudy: {
      overview:
        "A deployed computer vision project designed to demonstrate model comparison and accessible inference, not just training code.",
      approach: [
        "Trained and compared EfficientNetB2 and Vision Transformer approaches.",
        "Prepared inference code suitable for an interactive Hugging Face Spaces demo.",
        "Kept the project focused on reproducibility, evaluation and user-facing deployment.",
      ],
      architecture:
        "Image input -> preprocessing -> selected PyTorch model -> inference output -> Hugging Face Spaces interface.",
      results:
        "The deployed classifier accepts images for interactive inference. The linked notebook documents the model comparison.",
      decisions: [
        "Presented both transfer learning and transformer-based model comparison.",
        "Used deployment as evidence of end-to-end ML workflow capability.",
      ],

    },
  },
  {
    slug: "raspberry-pi-inference-deployment",
    title: "Raspberry Pi Inference Deployment",
    category: "Edge AI",
    visual: {
      variant: "hardware",
      images: [
        {
          src: "/assets/project-images/raspberry-pi-zero-2w.jpg",
          alt: "Front of a Raspberry Pi Zero 2 W single-board computer",
        },
      ],
      credits: [
        {
          name: "Raspberry Pi Zero 2 W reference photo by SparkFun Electronics",
          href: "https://commons.wikimedia.org/wiki/File:18713-Raspberry_Pi_Zero_2_W-02.jpg",
          license: "CC BY 2.0",
          licenseHref: "https://creativecommons.org/licenses/by/2.0/",
        },
      ],
    },
    categories: ["edge-ai", "software"],
    displayOrder: 1,
    highlight:
      "Processed five-second audio clips in 349 ms median on a Raspberry Pi Zero 2 W, drawing 1.17 W on average during inference.",
    problem:
      "A low-power device must process incoming audio on time. Model selection depends on preprocessing cost, inference latency and power draw.",
    built:
      "Built a shared audio-to-prediction pipeline for six classifiers on Raspberry Pi 5 and ported the selected SVM pipeline to Raspberry Pi Zero 2 W.",
    contribution:
      "Profiled end-to-end latency and resource use, then measured inference and idle power on the smaller board.",
    outcome:
      "On Pi 5, the SVM reduced median latency from 120.7 to 28.1 ms (76.7%) with a 0.31 percentage-point drop in ShipsEar macro-F1 on the supplied split. On Pi Zero 2 W, median latency was 349 ms per five-second clip at 1.17 W during inference and 0.55 W at idle.",
    tags: ["Raspberry Pi 5", "Pi Zero 2 W", "Python", "Linux", "Latency Profiling", "Power Measurement"],
    links: { demo: null, code: null, publication: embeddedPaper.href },
    caseStudy: {
      overview:
        "A first-author study of end-to-end acoustic inference on two Raspberry Pi boards, accepted for presentation at IEEE ISCAS 2027.",
      decisions: [
        "Measured from raw audio to prediction so feature extraction counted in each model's latency.",
        "Selected the SVM for its latency and macro-F1 trade-off on the target hardware.",
      ],
      limitations: [
        "Classification metrics use the supplied ShipsEar split. The device benchmark measures processing of five-second clips.",
      ],
    },
  },
  {
    slug: "document-retrieval-service",
    title: "Document Retrieval Service",
    category: "Software",
    categories: ["software"],
    displayOrder: 4,
    highlight: "Shipped an API for semantic search and structured answers, with retrieval and tool execution as separate components.",
    problem:
      "Document search and structured responses need a service that can keep retrieval and tool calls separate from the API layer.",
    built:
      "Built a retrieval-augmented generation service with FastAPI for semantic search and structured responses.",
    contribution:
      "Separated retrieval and tool calls from the API and deployed the services together with Docker Compose.",
    outcome:
      "Packaged an end-to-end retrieval workflow as a containerised service.",
    tags: ["Python", "FastAPI", "Docker Compose", "Semantic Search", "RAG"],
    links: { demo: null, code: null, publication: null },
  },
  {
    slug: "raspberry-pi-resource-monitoring-gui",
    title: "Raspberry Pi Resource-Monitoring GUI",
    category: "Software",
    image: "/assets/project-images/raspberry-pi.png",
    imageAlt: "Raspberry Pi single-board computer",
    categories: ["software", "edge-ai"],
    displayOrder: 8,
    highlight: "Tracked compute and memory use during inference on Raspberry Pi.",
    problem:
      "Embedded inference needs visibility into resource use so model behaviour can be interpreted alongside system constraints.",
    built:
      "Built a resource-monitoring workflow for Raspberry Pi experiments to observe compute, memory and system behaviour during ML inference work.",
    contribution:
      "Connected embedded AI experimentation with practical monitoring and operational thinking.",
    outcome:
      "Supports evaluation beyond model accuracy by making device behaviour visible.",
    tags: ["Python", "Monitoring", "Raspberry Pi", "Linux", "Edge AI"],
    links: { demo: null, code: null, publication: null },
  },
  {
    slug: "event-camera-data-compression",
    title: "Event-Camera Data Compression",
    category: "Neuromorphic",
    image: "/assets/project-images/cnn-layers.png",
    imageAlt: "Sparse feature-processing diagram used as a neuromorphic systems visual",
    categories: ["neuromorphic", "software", "edge-ai"],
    displayOrder: 6,
    highlight: "Reached 5.4× lossless compression while benchmarking four codecs on event-camera data.",
    problem:
      "Event-based sensors can generate data streams that require efficient representation for analysis and embedded feasibility.",
    built:
      "Benchmarked LZ4, zlib, bzip2 and LZMA on roughly 400 MB of event-camera data.",
    contribution:
      "Measured compression ratio and throughput to compare storage and transmission trade-offs.",
    outcome:
      "Reached up to 5.4× lossless compression in the benchmark.",
    tags: ["Event Cameras", "Compression", "Neuromorphic", "Python"],
    links: { demo: null, code: null, publication: null },
  },
  {
    slug: "transformer-based-vision-experiments",
    title: "Transformer-Based Vision Experiments",
    category: "Computer Vision",
    image: "/assets/project-images/cnn-layers.png",
    imageAlt: "Neural-network feature extraction visual",
    categories: ["computer-vision"],
    displayOrder: 10,
    highlight: "Trained Vision Transformers and patch-based models for architecture comparison.",
    problem:
      "Different vision architectures need to be compared to understand trade-offs in training, evaluation and deployment readiness.",
    built:
      "Built and trained Vision Transformer and Patch Transformer style models as part of broader deep-learning experimentation.",
    contribution:
      "Developed PyTorch model-building intuition across CNN and transformer architectures.",
    outcome:
      "Expanded architecture-comparison experience across convolutional and transformer-based vision models.",
    tags: ["Vision Transformer", "Patch Transformer", "PyTorch", "Model Training"],
    links: { demo: null, code: null, publication: null },
  },
  {
    slug: "nlp-job-description-classifier",
    title: "NLP Job Description Classifier",
    category: "Software",
    image: "/assets/project-images/cnn-layers.png",
    imageAlt: "Neural-network feature extraction visual",
    categories: ["software"],
    displayOrder: 7,
    highlight: "Compared conventional classifiers and language models on accuracy, latency and cost.",
    problem:
      "Job descriptions can be classified with both classical NLP and modern embedding-based approaches, each with trade-offs.",
    built:
      "Built an NLP classification pipeline using TF-IDF, sentence-transformer embeddings, scikit-learn classifiers and LLM-assisted zero/few-shot methods.",
    contribution:
      "Compared model quality, latency and cost trade-offs across classical and LLM-assisted approaches.",
    outcome:
      "Demonstrates applied ML evaluation and pragmatic model-selection thinking.",
    tags: ["NLP", "TF-IDF", "Sentence Transformers", "scikit-learn", "LLMs"],
    links: { demo: null, code: null, publication: null },
  },

  {
    slug: "high-altitude-payload-separation-system",
    title: "High-Altitude Payload Separation System",
    category: "Edge AI",
    image: "/assets/project-images/bme280-breakout.jpg",
    imageAlt: "BME280 atmospheric sensor breakout board",
    categories: ["edge-ai", "software"],
    displayOrder: 9,
    highlight: "Built an Arduino release controller and tested its recovery after power interruptions.",
    problem:
      "High-altitude payload systems need reliable sensing and control logic under practical embedded constraints.",
    built:
      "Built an Arduino and BME280-based payload separation system using sensor readings and embedded control logic.",
    contribution:
      "Stored controller state in non-volatile memory and tested recovery from power interruptions during the release sequence.",
    outcome:
      "Shows practical embedded systems experience that supports later edge AI deployment work.",
    tags: ["Arduino", "BME280", "Embedded Systems", "Sensors", "Control Logic"],
    links: { demo: null, code: null, publication: null },
  },
  {
    slug: "biomedical-ppg-pulse-sensor",
    title: "Biomedical PPG Pulse Sensor",
    category: "Engineering",
    image: "/assets/project-images/pulse-oximetry.png",
    imageAlt: "Pulse oximetry sensing principle diagram",
    categories: ["software"],
    displayOrder: 12,
    highlight: "Built a sensor workflow to capture and interpret pulse signals.",
    problem:
      "Biomedical sensing projects require careful signal capture, conditioning and interpretation.",
    built:
      "Built a biomedical electronics workflow using a PPG pulse sensor to capture and interpret physiological signal data.",
    contribution:
      "Applied biomedical signal analysis concepts to electronics, sensing and signal interpretation.",
    outcome:
      "Adds signal-processing and hardware context to the broader ML engineering portfolio.",
    tags: ["Biomedical", "PPG", "Electronics", "Signal Processing"],
    links: { demo: null, code: null, publication: null },
  },
  {
    slug: "bidirectional-dc-dc-converter",
    title: "Bidirectional DC-DC Converter",
    category: "Engineering",
    image: "/assets/project-images/dc-dc-converter.png",
    imageAlt: "DC-DC converter circuit diagram",
    categories: ["software"],
    displayOrder: 11,
    highlight: "Modelled and validated bidirectional power conversion for a final-year engineering project.",
    problem:
      "Power electronics systems require careful circuit design, control thinking and validation.",
    built:
      "Final year engineering project focused on bidirectional power conversion, circuit behaviour, control considerations and system validation.",
    contribution:
      "Connected electrical engineering analysis with practical system validation.",
    outcome:
      "Shows hardware-oriented engineering foundations behind later embedded AI work.",
    tags: ["Power Electronics", "MATLAB", "Control", "Hardware"],
    links: { demo: null, code: null, publication: null },
  },
];

export const currentWork = [
  {
    id: "underwater-sound-source-classification",
    status: "Research in progress",
    title: "Learning from unlabelled underwater recordings",
    statement:
      "Training masked autoencoders to learn acoustic features from unlabelled audio.",
    update:
      "Testing whether better spectrogram reconstruction leads to better classification on new recordings.",
    areas: ["Self-supervised learning", "Acoustic ML"],
    href: "/projects/underwater-acoustic-vessel-classification",
    linkLabel: "Read the recording-held-out study",
  },
  {
    id: "knowledge-distillation",
    status: "Active model research",
    title: "Knowledge Distillation for Efficient Inference",
    statement:
      "Testing whether predictions from an audio Transformer can improve smaller CNNs.",
    update:
      "Checking how well the teacher generalises to unseen recordings before using its predictions for training.",
    areas: ["Knowledge distillation", "Model evaluation"],
    href: null,
    linkLabel: null,
  },
  {
    id: "distance-aware-detection",
    status: "Research in progress",
    title: "Vessel detection at different distances",
    statement:
      "Studying how vessel distance affects underwater acoustic detection and classification.",
    update:
      "Evaluating how performance changes across distance ranges and on vessels held out of training.",
    areas: ["Acoustic detection", "Vessel-held-out evaluation"],
  },
];

export function getProjectGroups() {
  const ordered = [...projects].sort((a, b) => a.displayOrder - b.displayOrder);
  return {
    research: ordered.filter((project) => isRealUrl(project.links.publication)),
    other: ordered.filter((project) => !isRealUrl(project.links.publication)),
  };
}

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

export function isRealUrl(url) {
  return Boolean(url && url !== "#");
}
