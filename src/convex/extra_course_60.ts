import type { CourseModule } from "./schema";

type ExtraCourse = {
  category: string;
  title: string;
  description: string;
  priceCents: number;
  durationMinutes: number;
  order: number;
  instructor: string;
  instructorTitle: string;
  modules: CourseModule[];
};

export const extraCourse60: ExtraCourse = {
  title: "Computer Vision for Pest & Disease Detection",
  description: "Learn to build AI systems that identify crop pests and diseases from images using deep learning, enabling early detection and targeted treatment.",
  category: "AgTech & AI",
  priceCents: 0,
  durationMinutes: 39,
  instructor: "Dr. James Okafor",
  instructorTitle: "Computer Vision Researcher",
  order: 60,
  modules: [
    {
      title: "Introduction to Plant Disease & Pest Identification",
      objectives: [
        "Remember — describe the identification problem and its stakes.",
        "Understand — explain how visual patterns distinguish diseases and pests.",
        "Apply — describe the symptoms a detection system must recognise.",
        "Evaluate — judge the limits of visual-only identification.",
      ],
      content: [
        { type: "paragraph", text: "Crop diseases and pests cause 20-40% of global crop losses annually—approximately $220 billion in destroyed produce. The FAO estimates that if farmers could detect diseases one week earlier, 30-50% of those losses would be preventable. AI-powered identification systems can now achieve this early-detection window by analyzing images from smartphones, drones, or fixed cameras." },
        { type: "paragraph", text: "The Pathogen Landscape: Four categories of crop threats dominate globally. Fungal pathogens account for 70-80% of all plant diseases (late blight caused the Irish Potato Famine of 1845 and still destroys $6 billion of potatoes annually). Bacterial diseases (15-20%) produce water-soaked lesions and systemic wilts. Viral infections (5-10%) cause mosaic patterns and stunting with no chemical cure—only vector management. Physiological disorders (nutrient deficiencies, salt stress, water stress) mimic disease symptoms but require fundamentally different management." },
        { type: "paragraph", text: "Diagnostic Visual Signatures: Each pathogen category leaves characteristic marks. Fungal diseases produce circular lesions often with concentric rings (target pattern in Alternaria), powdery white growth on leaf surfaces (powdery mildew), or fuzzy gray Botrytis molds. Bacterial infections create angular lesions bounded by leaf veins (bacterial leaf spot), ooze droplets on stems, or V-shaped chlorosis in vascular wilt. Viral diseases cause mosaic patterns (alternating light/dark green), leaf curling, vein clearing, and stunting. Nutrient deficiencies follow predictable patterns: nitrogen is uniform yellowing of older leaves, iron is interveinal chlorosis of young leaves, potassium shows leaf margin scorch." },
        { type: "paragraph", text: "Major Pest Categories and Damage Signatures: Sap-sucking insects (aphids, whiteflies, spider mites) cause stippling, yellowing, and sooty mold from honeydew excretion. Chewing insects (caterpillars, beetles, grasshoppers) create holes, skeletonized leaves, and frass. Stem borers leave entry holes with frass plugs and dead hearts in cereals. Thrips cause silvering and black fecal specks. Each pest-damage combination creates a visual pattern that CV models can learn to distinguish." },
        { type: "paragraph", text: "Why Computer Vision Excels: A trained plant pathologist can identify 200-300 disease-pest combinations with 95% accuracy, but the global ratio is roughly 1 pathologist per 50,000 hectares of farmland. Computer vision systems can run on a $200 smartphone, analyze an image in 50-500ms, and achieve 93-99% accuracy on the 38 most common crop disease classes. PlantVillage's Penn State research demonstrated 99.35% accuracy on clean laboratory images and 80-92% on real-world field images—showing the gap between controlled and field conditions that drives current research." },
        { type: "note", tone: "info", text: "Real-world accuracy is always lower than lab accuracy. Field conditions introduce dirt, insects, mixed infections, unusual angles, and poor lighting that reduce model performance by 10-20%. Always test on field images, not just clean dataset images." },
        { type: "code", text: "DISEASE CATEGORIES & VISUAL SIGNATURES\n═══════════════════════════════════════════\n\nCategory     │ Prevalence │ Key Visual Signs              │ Chemical Control\n─────────────┼────────────┼───────────────────────────────┼──────────────────\nFungal       │ 70-80%     │ Concentric rings, powdery     │ Fungicides\n             │            │ growth, fuzzy mold, spots     │ (preventive)\n─────────────┼────────────┼───────────────────────────────┼──────────────────\nBacterial    │ 15-20%     │ Angular spots (vein-bounded), │ Copper-based\n             │            │ ooze, V-shaped wilt           │ (limited efficacy)\n─────────────┼────────────┼───────────────────────────────┼──────────────────\nViral        │ 5-10%      │ Mosaic, leaf curl, vein       │ NO cure—manage\n             │            │ clearing, stunting            │ vectors only\n─────────────┼────────────┼───────────────────────────────┼──────────────────\nPhysiological│ 5-10%      │ Uniform patterns matching     │ Correct nutrient\n             │            │ nutrient/ water deficiency    │ deficiency/stress\n═══════════════════════════════════════════\n\nEARLY DETECTION IMPACT\n─────────────────────\nDetection Week │ Crop Saved │ Treatment Efficacy │ Cost of Delay\nWeek 1         │ 80-90%     │ High               │ Baseline\nWeek 2         │ 60-70%     │ Moderate           │ +$15-25/hectare\nWeek 3         │ 30-40%     │ Low                │ +$40-60/hectare\nWeek 4+        │ <20%       │ Minimal            │ Often unviable" },
        { type: "video", caption: "Plant disease and nutrient deficiency identification — a beginner's introduction to the basics.", url: "https://www.youtube.com/watch?v=VtdAY1VO1N8", summary: "A beginner's introduction to plant disease and nutrient deficiency identification. It shows how to tell disease from nutrient problems." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "GitHub Topics: plant-disease-detection",
              url: "https://github.com/topics/plant-disease-detection",
              note: "Curated open-source repos for CNN-based disease classification.",
            },
            {
              label: "GitHub Topics: crop-disease-detection",
              url: "https://github.com/topics/crop-disease-detection",
              note: "AgriGuard (38+ diseases, 95% accuracy) and community projects.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What percentage of global crop losses are caused by diseases and pests annually?", options: ["5-10%", "20-40%", "50-60%", "70-80%"], answerIndex: 1 },
          { question: "Which disease type typically produces circular lesions with concentric rings?", options: ["Bacterial", "Viral", "Fungal", "Physiological"], answerIndex: 2 },
          { question: "Why is early detection the most valuable contribution of AI to crop protection?", options: ["It replaces all field scouting", "It works without any images", "It eliminates all pesticide use", "Catching disease in week 1 saves 80-90% of the crop vs. <20% if detected in week 4+"], answerIndex: 3 },
          { question: "What is the primary reason real-world field accuracy (80-92%) is lower than laboratory accuracy (99%+)?", options: ["Field conditions introduce dirt, poor lighting, mixed infections, and unusual angles", "Smartphone cameras are too low quality", "Farmers use the app incorrectly", "Models are poorly trained"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Image Data Collection & Dataset Building",
      objectives: [
        "Remember — list the steps of building an image dataset.",
        "Understand — explain how diversity and labelling quality set model performance.",
        "Apply — collect and label field images for a disease class.",
        "Analyze — spot bias and class imbalance in a dataset.",
      ],
      content: [
        { type: "paragraph", text: "The quality and diversity of your training data determines the ceiling of model performance. A model trained only on clean laboratory images from PlantVillage will fail on real farms. This module covers how to build production-quality agricultural image datasets from scratch." },
        { type: "paragraph", text: "Image Sources and Trade-offs: (1) Smartphone field photography—lowest cost, highest variety, but inconsistent quality; target 10-50 megapixels, consistent 2-3 meter distance from leaf. (2) Research datasets—PlantVillage (54,306 images, 38 classes, 14 crops), PlantDoc (2,598 images, 27 classes), Rice Disease Dataset (5,812 images)—useful for pre-training but lack field diversity. (3) Citizen science submissions—scale to thousands of images but require expert verification of labels. (4) Macro photography—essential for small pests (aphids, mites, thrips) at 10-50× magnification. (5) Drone hyperspectral—captures canopy-level disease stress 7-14 days before visible symptoms using NDVI and other indices." },
        { type: "paragraph", text: "Dataset Diversity Requirements: Your dataset must span: lighting conditions (direct sun, overcast, shade, golden hour, greenhouse diffusion), background variation (soil, mulch, other leaves, sky, plastic mulch), camera angle (top-down, 45°, side view, underside), distance (close-up lesion detail vs. whole-plant context), crop variety (different cultivars show different symptom expression), disease severity (healthy, trace, early, moderate, severe), geographic regions (same disease looks different in different climates), and growth stages (seedling, vegetative, flowering, fruiting, senescent). A dataset lacking any of these dimensions will fail in the corresponding field condition." },
        { type: "paragraph", text: "Annotation Strategies Comparison: Image-level classification (suitable for initial screening apps) requires 5-10 seconds per label. Bounding box detection (localizes individual lesions or pests) takes 30-120 seconds per image. Pixel-level segmentation (precise lesion boundaries for severity measurement) takes 5-30 minutes per image. Multi-label annotation (multiple diseases on one leaf, common in field conditions) requires expertise to separate co-occurring symptoms. Tools: LabelImg (free, bounding boxes), CVAT (free, all types), Roboflow (cloud, automated augmentation), Labelbox (enterprise, quality control workflows)." },
        { type: "paragraph", text: "Data Augmentation Pipeline: Agricultural images need aggressive augmentation because field conditions vary enormously. Core transforms: random rotation (0-360°, leaves have no preferred orientation), horizontal/vertical flip (50% of augmentations), color jittering (brightness ±25%, contrast ±25%, saturation ±25%—mimics different lighting), random crop with resize (simulates distance variation). Advanced transforms: CutOut/MixUp/CutMix (regularization, 10-15% accuracy improvement on small datasets), Gaussian noise (mimics sensor grain in low light), perspective warp (mimics handheld camera angles). Libraries: albumentations (fastest, 2-5× faster than torchvision transforms), imgaug, Kornia (GPU-accelerated). A 5,000-image dataset augmented 10× becomes 50,000 effective training samples." },
        { type: "paragraph", text: "Common Data Pitfalls and Solutions: Class imbalance is the most common problem—healthy leaves outnumber diseased 10:1 to 100:1. Solutions: oversampling minority classes, synthetic oversampling (SMOTE for feature vectors, conditional GANs for images), class-weighted loss functions (weight = total_samples / (n_classes × class_samples)). Label noise: 5-15% of crowd-sourced labels are wrong. Solution: confident learning (CleanLab library) identifies and removes mislabeled examples. Domain shift: lab images ≠ field images. Solution: domain adaptation techniques or train primarily on field images. Data leakage: same plant in multiple splits. Solution: group images by plant/field/visit to ensure no leakage between train/val/test." },
        { type: "note", tone: "warn", text: "Always validate your dataset labels with at least two independent experts. Studies show that 8-12% of crowd-sourced agricultural disease labels are incorrect, which directly caps your model's achievable accuracy." },
        { type: "code", text: "AGRICULTURAL IMAGE DATASET BUILDING PIPELINE\n══════════════════════════════════════════════════════\n\nStep 1: COLLECTION TARGETS\n────────────────────────\nMinimum per class:     200 images (ideal: 500-1,000)\nTotal dataset:         5,000-50,000 images\nTrain/Val/Test split:  70% / 15% / 15%\nGroup split by plant:  Never same plant in train+test\n\nStep 2: DIVERSITY CHECKLIST\n────────────────────────\n□ 3+ lighting conditions (sun/overcast/shade)\n□ 3+ backgrounds (soil/mulch/other leaves)\n□ 2+ camera angles (top-down/45-degree)\n□ All severity levels (healthy to severe)\n□ Multiple crop varieties if applicable\n□ Multiple geographic regions if possible\n\nStep 3: ANNOTATION PROTOCOL\n────────────────────────\nType              │ Time/Image │ Accuracy │ Use Case\nImage-level       │ 5-10 sec   │ ~98%     │ Screening apps\nBounding box      │ 30-120 sec │ ~95%     │ Pest counting\nPixel segmentation│ 5-30 min   │ ~92%     │ Severity scoring\n\nStep 4: AUGMENTATION PIPELINE\n────────────────────────\nalbumentations.Compose([\n  RandomRotate90(p=0.5),\n  HorizontalFlip(p=0.5),\n  VerticalFlip(p=0.5),\n  RandomBrightnessContrast(p=0.7),\n  HueSaturationValue(p=0.5),\n  Cutout(num_holes=8, p=0.3),\n  GaussNoise(var_limit=(10,50), p=0.3)\n])  → Effective 10× dataset multiplication\n\nStep 5: QUALITY GATES\n────────────────────────\n□ Label accuracy >95% (expert verified)\n□ No data leakage (group-aware splits)\n□ Class balance within 5:1 ratio\n□ All classes have 200+ images\n□ Field images ≥60% of total" },
        { type: "video", caption: "Complete guide to data annotation and labeling for beginners.", url: "https://www.youtube.com/watch?v=dQElqoBOX4E", summary: "A beginner guide to data annotation and labeling. It covers how to label images and prepare a dataset for machine learning." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "spMohanty/PlantVillage-Dataset",
              url: "https://github.com/spmohanty/plantvillage-dataset",
              note: "The standard 54,000+ image benchmark for plant disease research.",
            },
            {
              label: "pratikkayal/PlantDoc-Dataset",
              url: "https://github.com/pratikkayal/PlantDoc-Dataset",
              note: "In-field images: 2,598 images across 27 plant species and diseases.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the minimum recommended per-class image count for a robust pest/disease detection dataset?", options: ["100 images", "200-500 images", "5,000 images", "20 images"], answerIndex: 1 },
          { question: "Which augmentation technique combines two images to create a blended training sample, helping prevent overfitting?", options: ["Random rotation", "Color jittering", "MixUp/CutMix", "Gaussian blur"], answerIndex: 2 },
          { question: "Why must train/val/test splits group images by plant rather than randomly?", options: ["Grouped splits use less memory", "It is required by PlantVillage", "Random splits are slower to train", "Same plant in multiple splits creates data leakage, inflating accuracy by 5-15%"], answerIndex: 3 },
          { question: "What is the most common data quality problem in agricultural image datasets?", options: ["Class imbalance—healthy leaves outnumber diseased 10:1 to 100:1", "Too many image formats", "Insufficient color depth", "Images are too high resolution"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Deep Learning Models for Classification",
      objectives: [
        "Remember — name the model families used for image classification.",
        "Understand — explain how training, augmentation, and transfer learning work.",
        "Apply — train and evaluate a classifier on a plant image dataset.",
        "Analyze — read a confusion matrix and fix its worst class.",
      ],
      content: [
        { type: "paragraph", text: "Classification models answer the question 'What disease or pest is this?' This module covers the architecture choices, transfer learning strategies, and training techniques that determine whether your model achieves 85% or 99% accuracy." },
        { type: "paragraph", text: "CNN Architecture Evolution: The field progressed from AlexNet (2012, 8 layers, 60M params, ImageNet breakthrough) through VGG (2014, 19 layers, 138M params—simple but heavy) and GoogLeNet (2014, 22 layers, inception modules) to ResNet (2015, 152 layers, skip connections solving vanishing gradients). EfficientNet (2019) introduced compound scaling—balancing depth, width, and input resolution together. For agricultural disease detection, EfficientNet-B3/B4 offer the best accuracy-parameter tradeoff: 92-94% top-1 on ImageNet with only 12-19M parameters versus ResNet-152's 60M." },
        { type: "paragraph", text: "Transfer Learning Deep Dive: Pre-trained models have learned hierarchical features from 1.2 million ImageNet images: early layers detect edges and colors (transfer directly), middle layers detect textures and patterns (transfer well to leaf images), deep layers detect object-specific features (require fine-tuning for agricultural classes). Strategy: (1) Freeze all layers, train only the new classifier head for 10-20 epochs. (2) Unfreeze the last 2-3 blocks, fine-tune with a lower learning rate (1/10th of head LR) for 20-50 epochs. (3) Optional: progressive unfreezing—unfreeze one additional block every 10 epochs. This 3-step approach typically achieves 95-99% accuracy on PlantVillage versus 70-80% training from scratch." },
        { type: "paragraph", text: "Vision Transformers for Agriculture: ViT splits images into 16×16 patches, linearly embeds them, and applies transformer encoder blocks with self-attention. Key advantage: self-attention captures long-range dependencies—a diseased spot on one leaf edge can relate to symptoms on the opposite edge. DeiT (Data-efficient Image Transformer) adds knowledge distillation and strong augmentation to work with smaller datasets (1,000-10,000 images). Swin Transformer uses shifted windows for hierarchical feature extraction with O(n) complexity. MaxViT combines local and global attention. For agricultural use, Swin-T (28M params) achieves 98.5% on PlantVillage with 40% fewer parameters than ViT-B/16." },
        { type: "paragraph", text: "Loss Function Selection: Standard cross-entropy works for balanced datasets. For imbalanced agricultural data (healthy:diseased = 50:1), use focal loss (γ=2, α=0.25) which down-weights easy examples and focuses learning on hard/rare classes—improving minority class recall by 15-25%. Label smoothing (ε=0.1) prevents the model from becoming overconfident on noisy labels. For multi-label problems (multiple diseases on one leaf), use binary cross-entropy with per-class thresholds rather than softmax." },
        { type: "paragraph", text: "Training Hyperparameters and Protocol: Optimizer: AdamW (weight decay 0.01) converges 2-3× faster than SGD for fine-tuning. Learning rate: 1e-4 for head training, 1e-5 for fine-tuning, with cosine annealing schedule. Batch size: 32-64 for GPU training (use gradient accumulation for memory-constrained setups). Early stopping: monitor validation macro-F1 (not accuracy—F1 handles class imbalance better), patience 10-15 epochs. Typical training time: EfficientNet-B3 on 10,000 images takes 1-3 hours on a single A100 GPU or 6-12 hours on a T4. Reproducibility: fix random seeds (Python, NumPy, PyTorch, CUDA), set deterministic algorithms (torch.backends.cudnn.deterministic = True)." },
        { type: "note", tone: "info", text: "Macro-F1 score is a better metric than accuracy for imbalanced disease datasets. If 90% of your test set is healthy, a model that always predicts 'healthy' achieves 90% accuracy but 0% F1 for the diseased class. Macro-F1 averages F1 across all classes equally." },
        { type: "code", text: "MODEL ARCHITECTURE COMPARISON FOR DISEASE CLASSIFICATION\n═══════════════════════════════════════════════════════════\n\nModel          │ Params │ FLOPs  │ ImageNet │ PlantVillage │ Mobile\n───────────────┼────────┼────────┼──────────┼──────────────┼────────\nEfficientNet-B0│  5.3M  │ 0.39B  │  77.1%   │   97.2%      │  Yes\nEfficientNet-B3│ 12M    │ 1.8B   │  81.6%   │   98.8%      │  Yes\nEfficientNet-B4│ 19M    │ 4.2B   │  82.9%   │   99.1%      │  Maybe\nResNet-50      │ 25M    │ 4.1B   │  76.0%   │   97.5%      │  Yes\nResNet-152     │ 60M    │ 11.6B  │  78.3%   │   98.2%      │  No\nSwin-T         │ 28M    │ 4.5B   │  81.3%   │   98.5%      │  No\nViT-B/16       │ 86M    │ 17.6B  │  84.0%   │   99.0%      │  No\n═══════════════════════════════════════════════════════════\n\nTRANSFER LEARNING PROTOCOL (3-STEP)\n───────────────────────────────────\nStep 1: Head Training (10-20 epochs)\n  ├── All backbone layers: FROZEN\n  ├── New classifier head: LR = 1e-3 → 1e-4 (cosine)\n  └── Expected accuracy: 85-92%\n\nStep 2: Fine-tuning (20-50 epochs)\n  ├── Last 2-3 backbone blocks: UNFROZEN\n  ├── Backbone LR = 1e-5, Head LR = 1e-4\n  └── Expected accuracy: 95-98%\n\nStep 3: Discriminative Fine-tuning (optional, 10-20 epochs)\n  ├── All layers: UNFROZEN with layer-wise LR decay\n  ├── LR = 1e-5 × (0.95 ^ layer_depth) from head to early\n  └── Expected accuracy: 98-99%\n\nLOSS FUNCTION SELECTION GUIDE\n─────────────────────────────\nBalanced dataset (>5:1 ratio)  → CrossEntropyLoss\nImbalanced dataset (<5:1 ratio) → FocalLoss(γ=2, α=0.25)\nNoisy labels (8%+ noise)       → CrossEntropy + LabelSmoothing(0.1)\nMulti-label (co-occurring)      → BCELoss per class" },
        { type: "video", caption: "Train a neural network on your own images — TensorFlow, CNN, and Keras tutorial.", url: "https://www.youtube.com/watch?v=uqomO_BZ44g", summary: "A TensorFlow, CNN, and Keras tutorial on training a neural network with your own images. It shows how to load images, build a CNN, and train it." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Deep learning & computer vision in plant disease detection (2025 review)",
              url: "https://link.springer.com/article/10.1007/s10462-024-11100-x",
              note: "Techniques, architectures and trends across the field.",
            },
            {
              label: "ResearcGate - DL and CV in plant disease detection comprehensive review",
              url: "https://www.researchgate.net/publication/388105929",
              note: "Detection, identification, quantification and diagnosis methods.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why is transfer learning particularly effective for plant disease detection?", options: ["It doesn't need training data", "Pre-trained features (edges, textures) transfer well to leaf images, requiring 5-10× less training data", "It only works for one disease", "It requires special hardware"], answerIndex: 1 },
          { question: "What loss function should be used when healthy samples outnumber diseased samples 50:1?", options: ["Standard cross-entropy", "Mean squared error", "Focal loss with γ=2 to focus on rare diseased classes", "Hinge loss"], answerIndex: 2 },
          { question: "What is the advantage of Vision Transformers over CNNs for disease detection?", options: ["They need less data", "They don't require GPUs", "They are faster to train", "Self-attention captures global context across the entire image"], answerIndex: 3 },
          { question: "Why is macro-F1 preferred over accuracy for evaluating imbalanced disease datasets?", options: ["F1 averages performance across all classes equally, preventing a model that always predicts 'healthy' from scoring high", "F1 only works for binary classification", "Accuracy cannot handle more than 2 classes", "F1 is faster to compute"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Object Detection for Pests & Lesions",
      objectives: [
        "Remember — define object detection and contrast it with classification.",
        "Understand — explain how bounding boxes localise lesions and insects.",
        "Apply — run a detection model and assess its outputs.",
        "Analyze — evaluate detection precision and recall in field conditions.",
      ],
      content: [
        { type: "paragraph", text: "Classification tells you what disease is present; object detection tells you where each individual pest or lesion is located and how many there are. This spatial information is critical for severity assessment, pest population counting, and precision treatment application." },
        { type: "paragraph", text: "Detection Architecture Families: Two-stage detectors (Faster R-CNN, Cascade R-CNN) first propose regions of interest, then classify each region. They achieve the highest accuracy (45-50 mAP on COCO) but run at 5-15 FPS. One-stage detectors (YOLOv8, YOLOv9, SSD, RetinaNet) predict bounding boxes and classes in a single pass, achieving 37-45 mAP at 30-120 FPS. Anchor-free detectors (FCOS, CenterNet, RT-DETR) eliminate predefined anchor boxes, reducing hyperparameters and simplifying training. For field deployment, YOLOv8-nano/micro provides the best speed-accuracy tradeoff: 37.3 mAP at 120+ FPS on edge GPUs." },
        { type: "paragraph", text: "YOLO Architecture for Agricultural Pests: YOLO (You Only Look Once) divides the image into an S×S grid. Each grid cell predicts B bounding boxes with confidence scores and C class probabilities. YOLOv8 improvements include anchor-free prediction (C2f module), distribution focal loss for better box regression, and task-aligned assigner for label assignment. For pest detection: train on custom datasets of 2,000-10,000 annotated pest images. YOLOv8-nano (3.2M params, 8.7 GFLOPs) achieves 30+ FPS on a Raspberry Pi 5 with a Coral TPU accelerator. YOLOv8-small (11.2M params) runs at 80+ FPS on an NVIDIA Jetson Orin Nano." },
        { type: "paragraph", text: "Lesion Segmentation for Severity Measurement: U-Net (encoder-decoder with skip connections) segments individual disease lesions from leaf images. The encoder extracts multi-scale features; the decoder recovers spatial resolution; skip connections preserve fine details. Mask R-CNN adds instance segmentation—distinguishing overlapping lesions as separate objects. For severity measurement: segment all lesions, calculate total lesion area, divide by total leaf area to get percentage severity. This quantitative measure replaces subjective 0-9 scales used by human raters and enables automated disease progress curves." },
        { type: "paragraph", text: "Small Object Detection Strategies: Agricultural pests are often tiny—aphids (1-3mm), thrips (1-2mm), spider mites (0.3-0.5mm). Standard detectors struggle with objects smaller than 32×32 pixels. Solutions: (1) Image tiling—divide 4K image into 640×640 tiles, detect on each tile independently. (2) Super-resolution preprocessing—ESRGAN or Real-ESRGAN upscales regions of interest 4× before detection. (3) Feature Pyramid Networks (FPN)—detect at multiple scales using multi-resolution feature maps. (4) SAHI (Slicing Aided Hyper Inference)—automatic tiled inference library that handles stitching of overlapping detections. (5) Attention mechanisms—CBAM or SE blocks focus computation on pest-relevant regions." },
        { type: "paragraph", text: "Counting and Density Estimation: For monitoring pest populations over time, counting individual pests is more informative than binary detection. Density estimation networks (DM-Count, FSC-147) predict a count from a single image without individual detection. For sparse pests (<50 per image), detection-based counting works well. For dense colonies (aphids in the hundreds), density maps with Gaussian kernel annotation are more accurate. Count consistency across visits enables population growth rate estimation and economic threshold determination." },
        { type: "note", tone: "warn", text: "Evaluation metric for detection is mAP (mean Average Precision), not classification accuracy. mAP@0.5 means a detection matches if IoU (Intersection over Union) with ground truth exceeds 0.5. A model with 95% classification accuracy may only achieve 40% mAP if its bounding boxes are poorly localized." },
        { type: "code", text: "DETECTION ARCHITECTURE COMPARISON\n═══════════════════════════════════════════════════════════\n\nModel            │ mAP@0.5 │ FPS    │ Params │ Best For\n─────────────────┼─────────┼────────┼────────┼────────────────────\nYOLOv8-nano      │  37.3%  │ 120+   │ 3.2M   │ Mobile/edge deployment\nYOLOv8-small     │  44.9%  │ 80+    │ 11.2M  │ Jetson/drones\nYOLOv8-medium    │  50.2%  │ 40+    │ 25.9M  │ Server/cloud\nRT-DETR-s        │  48.0%  │ 100+   │ 20M    │ Real-time transformer\nFaster R-CNN     │  49.0%  │ 10-15  │ 41M    │ Highest accuracy\nMask R-CNN       │  37.1%  │ 5-8    │ 44M    │ Instance segmentation\n═══════════════════════════════════════════════════════════\n\nSMALL OBJECT DETECTION TOOLKIT\n─────────────────────────────\nPest Size   │ Pixels  │ Method              │ Expected mAP\n────────────┼─────────┼─────────────────────┼─────────────\n> 64px      │ >64×64  │ Standard YOLO       │ 70-85%\n32-64px     │ 32-64   │ YOLO + FPN          │ 55-70%\n8-32px      │ 8-32    │ Tiling + YOLO       │ 45-60%\n< 8px       │ <8×8    │ Super-res + Tiling  │ 30-50%\n\nSEVERITY MEASUREMENT PIPELINE\n─────────────────────────────\nInput Image → U-Net Segmentation → Binary Mask\n  → Connected Components → Individual Lesion Areas\n  → Sum Lesion Area / Total Leaf Area × 100 = Severity %\n  → Map to Scale: 0%=Healthy, <5%=Trace, 5-25%=Mild,\n    25-50%=Moderate, >50%=Severe" },
        { type: "video", caption: "YOLOv12 for smart agriculture — crop disease detection.", url: "https://www.youtube.com/watch?v=NkY2ch1LAac", summary: "A video on YOLOv12 for smart agriculture and crop disease detection. It shows how object detection finds disease on plants." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Ramalingam 2024 - YOLO deep learning for object detection in agriculture",
              url: "https://www.agroengineering.org/jae/article/view/1641/1285",
              note: "70-citation review: YOLO classifies crops, diseases and pests via drones.",
            },
            {
              label: "Chinnadurai 2025 - YOLOv5 + Faster R-CNN for cotton leaf disease",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12756223/",
              note: "Two-stage pipeline: fast detection then accurate classification.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why is YOLO preferred over Faster R-CNN for field-deployable pest detection?", options: ["YOLO has higher accuracy", "YOLO runs in real-time (30-120 FPS) with competitive accuracy on mobile/edge devices", "YOLO doesn't need training data", "YOLO works without images"], answerIndex: 1 },
          { question: "What technique helps detect tiny pests like aphids (1-3mm) in high-resolution field images?", options: ["Reducing batch size during training", "Lowering the image resolution", "Image tiling with SAHI or super-resolution preprocessing", "Using only grayscale images"], answerIndex: 2 },
          { question: "What does mAP@0.5 measure in object detection evaluation?", options: ["The percentage of images with at least one detection", "The average confidence score of all predictions", "Classification accuracy across all classes", "Mean Average Precision where a detection counts as correct if IoU with ground truth exceeds 0.5"], answerIndex: 3 },
          { question: "For quantifying disease severity from segmented lesions, what is the correct formula?", options: ["Total lesion area / Total leaf area × 100", "Leaf width × leaf height", "Number of green pixels / total pixels", "Number of lesions × 10"], answerIndex: 0 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Mobile & Edge Deployment",
      objectives: [
        "Remember — list the deployment options for field diagnostics.",
        "Understand — explain how model size and speed trade against accuracy.",
        "Apply — deploy a model to a mobile or edge device.",
        "Evaluate — judge offline versus cloud diagnosis for field use.",
      ],
      content: [
        { type: "paragraph", text: "A model that achieves 99% accuracy in the lab but cannot run on a farmer's $200 smartphone is useless. This module covers the complete pipeline from trained model to field-deployable application, covering optimization, conversion, and mobile application architecture." },
        { type: "paragraph", text: "Model Optimization Techniques: Quantization reduces numerical precision—FP32 (32-bit float) → FP16 (half the size, <1% accuracy loss) → INT8 (quarter the size, 1-3% accuracy loss). For agricultural disease models, INT8 quantization of EfficientNet-B3 reduces model from 48MB to 12MB while maintaining 96-98% of FP32 accuracy. Pruning removes redundant weights—structured pruning (remove entire channels/filters) achieves 30-50% parameter reduction with <2% accuracy loss; unstructured pruning achieves 70-90% sparsity but requires sparse inference support. Knowledge distillation trains a small 'student' model (MobileNetV3, 5.4M params) to mimic a large 'teacher' (EfficientNet-B4, 19M params), achieving 95% of teacher accuracy at 28% of the model size." },
        { type: "paragraph", text: "Mobile Framework Comparison: TensorFlow Lite (Google) supports Android/iOS with GPU delegate and NNAPI acceleration—dominant in production apps. Core ML (Apple) provides native iOS optimization with Neural Engine access—best for iOS-only apps. ONNX Runtime Mobile offers cross-platform consistency. NCNN (Tencent) and MNN (Alibaba) provide optimized Android inference. For cross-platform deployment, TFLite is the safest choice: a quantized EfficientNet-B0 achieves 1.2ms inference on a Samsung Galaxy S23 (Snapdragon 8 Gen 2 NPU) versus 45ms on CPU." },
        { type: "paragraph", text: "Edge Hardware Selection: NVIDIA Jetson Orin Nano (8W, 40 TOPS, $249)—best for drone-mounted systems and robot vision. Google Coral USB Accelerator (2 TOPS, 2W, $60)—plugs into any Raspberry Pi, runs MobileNet-SSD at 115 FPS. Intel Movidius Myriad X (4 TOPS, 1W)—ultra-low-power for battery-operated camera traps. Hailo-8 (26 TOPS, 2.5W)—newer AI accelerator with excellent efficiency. Raspberry Pi 5 + Coral TPU ($110 total)—a complete edge inference station for $350 including camera. Selection depends on: power budget (solar-powered = low power requirement), connectivity (offline = must run inference locally), and throughput (scouting 100 images/minute requires higher performance)." },
        { type: "paragraph", text: "Mobile App Architecture for Field Use: Core components: (1) Camera module with autofocus lock and minimum 12MP resolution. (2) Pre-processing pipeline (crop to 224×224 or 384×384, normalize to model input range, <10ms latency). (3) Inference engine (model loaded in memory, async inference to prevent UI blocking). (4) Post-processing (non-max suppression for detection, confidence thresholding, top-k results). (5) Results display (disease/pest name, confidence score, severity estimate, treatment recommendation). (6) Offline database (pre-downloaded disease information, treatment guides, model updates via WiFi sync). (7) Data collection (store images with GPS coordinates and timestamps for continuous model improvement)." },
        { type: "paragraph", text: "Production Considerations: App startup time must be under 3 seconds—preload model into memory on first launch, cache in optimized format. Battery impact—process 50-100 images per charge on a modern smartphone (each inference: 5-50ms, negligible compared to camera wake-up). Error handling—graceful degradation when model fails, camera permission flow, storage management for collected images. Privacy—on-device inference means no images leave the phone unless user opts in for cloud sync. A/B testing—deploy multiple model versions to compare field accuracy with real farmer usage patterns. Update mechanism—model OTA updates over WiFi to improve accuracy without requiring app store updates." },
        { type: "note", tone: "info", text: "TFLite GPU delegate provides 3-8× speedup over CPU on modern phones. However, GPU inference can drain battery 2-3× faster. Use CPU for batch processing and GPU for real-time camera preview—switch based on the user's current task." },
        { type: "code", text: "MOBILE DEPLOYMENT OPTIMIZATION PIPELINE\n═══════════════════════════════════════════════════════\n\nTRAINING → OPTIMIZATION → CONVERSION → DEPLOYMENT\n\nStep 1: OPTIMIZATION (after training)\n──────────────────────────────────────\nFP32 Model │ Quantization │ INT8 Model\n  48 MB    │   PTQ/QAT    │   12 MB\n           │   Pruning    │   24 MB\n           │   Distill    │   14 MB\nCombined   │              │    6-8 MB\n\nStep 2: CONVERSION\n──────────────────────────────────────\nPyTorch (.pt) → ONNX → TFLite (.tflite)\n                  ↓\n              CoreML (.mlmodel) for iOS\n\nStep 3: PERFORMANCE TARGETS\n──────────────────────────────────────\nMetric          │ Target    │ Acceptable\n────────────────┼───────────┼────────────\nModel size      │ <20 MB    │ <50 MB\nStartup time    │ <1 sec    │ <3 sec\nInference time  │ <50 ms    │ <200 ms\nBattery/100 imgs│ <5%       │ <10%\nAccuracy drop   │ <2%       │ <5%\n\nHARDWARE SELECTION GUIDE\n──────────────────────────────────────\nUse Case           │ Recommended     │ Cost\n───────────────────┼─────────────────┼──────────\nSmartphone app     │ On-device NPU   │ $0 extra\nDrone survey       │ Jetson Orin Nano│ $249\nFixed camera trap  │ RPi5 + Coral    │ $110\nRobotic sprayer    │ Jetson AGX      │ $999+\nBattery camera     │ Hailo-8 / Movid │ $50-100\n\nMOBILE APP ARCHITECTURE\n──────────────────────────────────────\n┌─────────────────────────────────┐\n│ Camera Module (12MP+, AF lock)  │\n├─────────────────────────────────┤\n│ Pre-processing (<10ms)          │\n│ Crop → Resize → Normalize       │\n├─────────────────────────────────┤\n│ Inference Engine (async)        │\n│ TFLite / CoreML / ONNX Runtime  │\n├─────────────────────────────────┤\n│ Post-processing (<5ms)          │\n│ NMS → Threshold → Top-K         │\n├─────────────────────────────────┤\n│ Results Display                 │\n│ Disease + Confidence + Treatment│\n├─────────────────────────────────┤\n│ Data Collection (GPS + Time)    │\n│ → WiFi sync → Model improvement │\n└─────────────────────────────────┘" },
        { type: "video", caption: "Image classification app — deploy a TensorFlow model on Android.", url: "https://www.youtube.com/watch?v=yV9nrRIC_R0", summary: "Part two of a tutorial on deploying a TensorFlow image classifier on Android. It shows how to turn a trained model into a phone app." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "GitHub - AI leaf disease detection system (FastAPI + Streamlit)",
              url: "https://github.com/shukur-alom/leaf-diseases-detect",
              note: "500+ diseases: web-deployed model with real-time inference.",
            },
            {
              label: "AgriGuard - AI Smart Crop Disease Detection",
              url: "https://github.com/Rohitpawale23/AgriGaurd-AI-Crop-Disease-Detection",
              note: "38+ diseases at 95% accuracy: production-ready web app.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much smaller can INT8 quantization make a model compared to FP32?", options: ["10x smaller", "4x smaller", "2x smaller", "1x (same size)"], answerIndex: 1 },
          { question: "What enables offline pest detection in mobile apps without internet?", options: ["Internet connection", "Models converted to TFLite/CoreML and embedded directly in the app package", "Cloud-based processing", "Bluetooth sensors"], answerIndex: 1 },
          { question: "Why might you use CPU inference instead of GPU delegate on a mobile device?", options: ["TFLite only supports CPU", "CPU is always faster", "GPU delegate drains battery 2-3× faster, so CPU is better for batch processing", "GPU cannot run disease models"], answerIndex: 2 },
          { question: "Which edge hardware is best suited for a solar-powered, battery-constrained camera trap deployment?", options: ["Desktop GPU", "Raspberry Pi 5 without accelerator", "NVIDIA Jetson AGX Orin", "Intel Movidius Myriad X or Hailo-8 (ultra-low-power under 2.5W)"], answerIndex: 3 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Integrated Pest Management with AI",
      objectives: [
        "Remember — describe how AI detection feeds IPM decisions.",
        "Understand — explain how counts and thresholds turn detections into actions.",
        "Apply — design a scout-and-verify workflow with AI alerts.",
        "Create — build an IPM plan where AI triggers targeted human verification.",
      ],
      content: [
        { type: "paragraph", text: "Computer vision is a powerful tool, but it achieves maximum impact only when integrated into a complete Integrated Pest Management (IPM) system. IPM combines biological, cultural, mechanical, and chemical controls in an economically and environmentally rational framework—and AI enhances every stage." },
        { type: "paragraph", text: "The IPM Pyramid: Prevention forms the foundation (crop rotation, resistant varieties, sanitation, optimal planting dates). Monitoring is the next level—AI-powered scouting replaces or augments manual scouting, detecting problems 7-14 days earlier. Threshold-based decision-making ensures treatments are applied only when economically justified. Control actions follow a strict hierarchy: biological control first (beneficial insects, biopesticides), cultural/mechanical controls second (trap crops, row covers), and targeted chemical control as a last resort." },
        { type: "paragraph", text: "Economic Threshold Calculation with AI: The economic threshold (ET) is the pest population density at which the cost of damage equals the cost of treatment. AI systems calculate real-time ET by combining: current pest count from image analysis, crop growth stage (susceptibility varies), market value of the crop, treatment cost per hectare, and expected efficacy of the chosen treatment. Example: for corn earworm in sweet corn, the ET is 1 larva per 2 plants when corn is worth $3,500/hectare and treatment costs $45/hectare at 85% efficacy. AI can recalculate this threshold hourly as crop value and pest pressure change." },
        { type: "paragraph", text: "Biological Control Integration: AI identifies both pests and beneficial organisms from the same images. Ladybugs consume 50-60 aphids per day. Parasitic wasps (Trichogramma) lay eggs inside pest eggs, providing 70-80% control of lepidopteran pests. Lacewing larvae are voracious predators of aphids, mites, and small caterpillars. Conservation biological control means maintaining habitats for beneficials—AI monitoring tracks beneficial:pest ratios. When the ratio exceeds 1:50, natural control may be sufficient; below 1:100, intervention is needed." },
        { type: "paragraph", text: "Precision Application Technologies: AI-targeted spot spraying reduces pesticide use by 60-90% compared to broadcast application. Technologies include: individual nozzle control systems (John See & Spray, $150K for 120-foot boom—detects and sprays individual weeds), drone-based precision spraying (DJI Agras T40 with visual recognition, $15K-25K), laser-guided spot sprayers (Advanced Farming Systems), and variable-rate application based on disease severity maps. ROI analysis: a 500-hectare corn farm spending $40/hectare on broadcast herbicide saves $12,000-18,000/year with spot spraying (treating only 30-40% of area at the same per-hectare rate for treated zones)." },
        { type: "paragraph", text: "Resistance Management and Long-term Monitoring: AI tracks pesticide applications, pest population dynamics, and resistance allele frequencies over time. The IRAC (Insecticide Resistance Action Committee) mode-of-action classification guides rotation—never use the same mode of action two consecutive applications. AI can predict resistance development risk: if a pest population shows declining mortality after 3-4 applications of the same class, resistance is likely emerging. Recommendation engines suggest alternative modes of action and biological controls. Long-term datasets enable trend analysis: seasonal patterns, migration patterns, emerging pest species, and climate-change-driven range shifts." },
        { type: "note", tone: "warn", text: "AI detection accuracy is irrelevant if the treatment recommendation is wrong. Always validate AI-suggested treatments with local extension services. Regional resistance patterns, registered products, and application windows vary by jurisdiction. AI should inform decisions, not replace agronomic judgment." },
        { type: "code", text: "AI-ENHANCED INTEGRATED PEST MANAGEMENT WORKFLOW\n═══════════════════════════════════════════════════════════\n\n1. PREVENTION (AI-assisted)\n────────────────────────────\n□ AI recommends resistant varieties based on local disease history\n□ Planting date optimization using climate model forecasts\n□ Crop rotation planning with disease cycle analysis\n\n2. MONITORING (AI-powered)\n────────────────────────────\nFrequency:     Weekly scouting (automated)\nCoverage:      Every 50m grid point, 10-50 images per zone\nDetection:     Pest species + count + beneficial:pest ratio\nAlert trigger: >10% change from previous week\n\n3. THRESHOLD CALCULATION (AI-computed)\n────────────────────────────\nReal-time inputs:\n  • Current pest count (from image analysis)\n  • Crop growth stage (from planting date model)\n  • Crop value ($/hectare, from market data)\n  • Treatment cost ($/hectare)\n  • Treatment efficacy (%)\n\n  Economic Threshold = Treatment Cost / (Crop Value × Efficacy)\n  Action if: Current Count ≥ ET\n\n4. CONTROL HIERARCHY (AI-recommended)\n────────────────────────────\nPriority │ Method           │ AI Role\n─────────┼──────────────────┼──────────────────\n   1st   │ Biological       │ Beneficial ID + release timing\n   2nd   │ Cultural/Mech    │ Trap crop placement, cover crops\n   3rd   │ Targeted chemical│ Spot spray zones from detection\n\n5. RESISTANCE MANAGEMENT (AI-tracked)\n────────────────────────────\n□ Monitor efficacy decline across applications\n□ Rotate IRAC mode-of-action groups\n□ Predict resistance emergence risk\n□ Recommend alternative chemistries\n\n6. EVALUATION (AI-measured)\n────────────────────────────\n□ Compare treated vs. untreated zones\n□ Track pest population recovery rate\n□ Calculate ROI: saved crop value - treatment cost\n□ Feed data back to improve future recommendations" },
        { type: "video", caption: "Integrated pest management — an AP Environmental Science lesson from Khan Academy.", url: "https://www.youtube.com/watch?v=z2AMnP4nn2E", summary: "A Khan Academy AP Environmental Science lesson on integrated pest management. It explains the IPM approach and how it limits pests and chemical use." },
        {
          type: "resources",
          title: "Go deeper",
          items: [
            {
              label: "Khalid 2023 - Small Pests Detection in Field Crops Using DL",
              url: "https://www.mdpi.com/2071-1050/15/8/6815",
              note: "126-citation review: object detection for weeds, pests and yield.",
            },
            {
              label: "Springer 2025 - DL and CV in plant disease (IPM context)",
              url: "https://link.springer.com/article/10.1007/s10462-024-11100-x",
              note: "How detection feeds into integrated pest management decisions.",
            },
          ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the economic threshold in IPM?", options: ["The pest population density at which treatment cost equals the value of crop damage prevented", "When 50% of the crop is visibly damaged", "The farmer's subjective tolerance for pests", "The maximum number of pests allowed"], answerIndex: 0 },
          { question: "How much pesticide reduction can AI-targeted spot spraying achieve compared to broadcast application?", options: ["5-10%", "20-30%", "40-50%", "60-90%"], answerIndex: 3 },
          { question: "When the beneficial-to-pest insect ratio exceeds what threshold may natural biological control be sufficient without intervention?", options: ["1:10", "1:50", "1:500", "1:1000"], answerIndex: 1 },
          { question: "Why should AI treatment recommendations always be validated with local extension services before application?", options: ["AI cannot calculate treatment costs", "AI models are always wrong", "Regional resistance patterns, registered products, and application windows vary by jurisdiction", "Extension services need the work"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    }
  ]
};
