import type { CourseModule } from "./schema";

export type ExtraCourse = {
  title: string;
  description: string;
  category: string;
  duration: string;
  difficulty: string;
  priceCents: number;
  durationMinutes: number;
  order: number;
  instructor: string;
  instructorTitle: string;
  modules: CourseModule[];
};

export const extraCourse32: ExtraCourse = {
  title: "Plant Disease Detection with Deep Learning",
  description:
    "Master the use of deep learning for automated plant disease identification from leaf images. Covers CNN architectures, transfer learning with EfficientNet, PyTorch implementation, and Gradio deployment.",
  category: "AgTech & AI",
  duration: "8 weeks",
  difficulty: "Advanced",
  priceCents: 0,
  durationMinutes: 37,
  order: 32,
  instructor: "Dr. Aniket Asawale",
  instructorTitle: "Deep Learning & Computer Vision Researcher",
  modules: [
    {
      title: "Introduction to Plant Disease Detection",
      objectives: [
        "Remember — state why early detection matters for plant disease control.",
        "Understand — explain how image-based detection fits into field scouting.",
        "Apply — describe a detection workflow from field photo to alert.",
        "Evaluate — judge the limits of automated detection versus human diagnosis.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Plant diseases cause 20-40% of global crop losses annually — the FAO estimates $220 billion in lost production worldwide, with smallholder farmers in developing countries bearing disproportionate impact. The tragedy is that most of these losses are preventable with early detection: a farmer who identifies late blight on potato 3 days after first symptoms can save 80% of the crop, while one who notices it 2 weeks later may lose everything. Traditional diagnosis requires trained plant pathologists who are scarce in rural areas — one pathologist may serve 50,000+ farmers. Deep learning democratizes this expertise.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=zcq5aw9t-Ds",
          caption: "Plant leaf disease detection using CNN in Python.",
          summary: "A Python project that detects plant leaf disease with a CNN. It shows how to train and test a model on leaf images.",
        },
        {
          type: "paragraph",
          text: "The AgroAI Plant Disease Detection module uses deep learning to classify leaf images into healthy and diseased categories. The system employs PyTorch with EfficientNet backbone, achieving 95-99% accuracy across multiple crop species. The model was trained on the PlantVillage dataset (54,306 images across 38 classes: 14 crop species × healthy + disease variants) and fine-tuned on region-specific datasets for improved local accuracy. The key innovation is combining visual diagnosis with environmental context — humidity, temperature, and rainfall patterns help disambiguate diseases with similar visual symptoms.",
        },
        {
          type: "paragraph",
          text: "Major plant disease categories and their visual signatures: (1) Fungal diseases — leaf spots with concentric rings (Alternaria), powdery white coating (powdery mildew), orange-brown pustules (rust), water-soaked lesions turning brown (late blight); (2) Bacterial diseases — angular spots bounded by leaf veins (bacterial leaf spot), wilting with bacterial ooze (bacterial wilt), black streaks on stems (bacterial canker); (3) Viral diseases — mosaic patterns of light/dark green (TMV), leaf curling and yellowing (CLV), stunting with ring spots (RSV); (4) Nutrient deficiencies — interveinal chlorosis (iron, magnesium), purple leaves (phosphorus), overall yellowing (nitrogen). Each pattern is learnable by CNNs with sufficient training data.",
        },
        {
          type: "note",
          tone: "info",
          text: "The PlantVillage dataset contains 54,306 labeled leaf images and is CC0-licensed (public domain). It covers apple (4 diseases), blueberry, cherry, corn (4 diseases), grape (5 diseases), orange, peach (2 diseases), pepper (2 diseases), potato (3 diseases), raspberry, soybean, squash, strawberry (2 diseases), and tomato (10 diseases). This dataset is the standard benchmark for plant disease detection research.",
        },
        {
          type: "code",
          text: "Plant Disease Categories & Visual Signatures:\n──────────────────────────────────────────────────────\nDisease Type    Example              Visual Pattern\n──────────────────────────────────────────────────────\nFungal          Late blight           Water-soaked → brown lesions\n                Powdery mildew       White powdery coating\n                Rust                  Orange-brown pustules\n                Alternaria            Concentric ring spots\n\nBacterial       Bacterial spot        Angular, vein-bounded spots\n                Bacterial wilt        Wilting + bacterial ooze\n                Black leg             Black stem streaks\n\nViral           TMV mosaic            Light/dark green mosaic\n                Leaf curl virus      Leaf curling + yellowing\n                RSV ring spot         Stunting + ring patterns\n\nNutrient        Iron deficiency       Interveinal chlorosis (young)\n                Nitrogen deficiency   Overall yellowing (old leaves)\n                Phosphorus deficiency Purple leaf margins\n──────────────────────────────────────────────────────\n\nModel Performance on PlantVillage Dataset:\nCrop      Disease Classes  Accuracy  Precision  Recall\n──────────────────────────────────────────────────────\nTomato    11               98.2%     97.8%      98.1%\nPotato     4               99.1%     98.9%      99.0%\nCorn       5               96.8%     96.2%      96.5%\nApple      5               97.5%     97.1%      97.3%\nGrape      6               97.9%     97.4%      97.7%",
        },
        {
          type: "list",
          items: [
            "Plant diseases cause $220 billion in annual losses — 80% of crop can be saved with 3-day early detection.",
            "Deep learning achieves 95-99% accuracy on leaf disease classification across 14 crop species.",
            "Fungal diseases show concentric rings, powdery coatings, and pustules — the most common disease category.",
            "Nutrient deficiencies can mimic disease symptoms — iron chlorosis looks like many fungal leaf spots.",
            "Environmental context (humidity, temperature) helps disambiguate diseases with similar visual symptoms.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "PlantVillage Dataset (GitHub)",
            url: "https://github.com/spmohanty/plantvillage-dataset",
            note: "54,306 images of healthy and diseased leaves in 38 classes - the classic benchmark for this field.",
          },
          {
            label: "TensorFlow Datasets - plant_village catalog entry",
            url: "https://www.tensorflow.org/datasets/catalog/plant_village",
            note: "Load PlantVillage directly into a training pipeline through TensorFlow Datasets.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Plant Disease Detection Basics",
          passPercent: 60,
          questions: [
            {
              question: "Why is the 3-day window after first symptoms so critical for disease management?",
              options: [
                "A farmer identifying late blight 3 days after symptoms can save 80% of the crop; at 2 weeks, total loss is likely",
                "Pesticides expire after 3 days",
                "Soil nutrients deplete in 3 days",
                "Diseases only exist for 3 days",
              ],
              answerIndex: 0,
            },
            {
              question: "Why does the AgroAI system combine visual diagnosis with environmental data rather than using images alone?",
              options: [
                "Images are too expensive to store",
                "Many diseases produce visually similar symptoms — humidity, temperature, and rainfall patterns help disambiguate them",
                "Environmental data is more accurate than images",
                "Farmers prefer text-based results",
              ],
              answerIndex: 1,
            },
            {
              question: "How many images are in the PlantVillage dataset and how many classes?",
              options: [
                "5,000 images, 5 classes",
                "10,000 images, 10 classes",
                "54,306 images across 38 classes (14 crops × healthy + disease variants)",
                "100,000 images, 100 classes",
              ],
              answerIndex: 2,
            },
            {
              question: "What makes nutrient deficiencies challenging for disease detection models?",
              options: [
                "They only occur in greenhouses",
                "Iron chlorosis and other deficiencies can visually mimic fungal leaf spots, requiring training on both types",
                "They never affect leaf appearance",
                "Only expert pathologists can identify them",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Convolutional Neural Networks for Images",
      objectives: [
        "Remember — name the layers that make up a convolutional neural network.",
        "Understand — explain how convolution extracts features from leaf images.",
        "Apply — describe how filters, pooling, and dense layers produce a prediction.",
        "Analyze — interpret what a CNN has learned from its activations and errors.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Convolutional Neural Networks (CNNs) are the foundation of image-based plant disease detection because they respect the spatial structure of images. Unlike fully connected networks that flatten images into 1D vectors (destroying spatial relationships), CNNs apply learnable filters that slide across the image, detecting patterns at every location. A single 3×3 filter might detect horizontal edges; stacking multiple convolutional layers creates increasingly complex feature detectors — edges → textures → shapes → disease-specific patterns. The model learns these hierarchies automatically from labeled training images.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=QzY57FaENXg",
          caption: "What are convolutional neural networks (CNNs)?",
          summary: "An explainer on convolutional neural networks for images. It shows how CNN layers find patterns in pictures.",
        },
        {
          type: "paragraph",
          text: "A CNN architecture for plant disease detection follows a proven pattern: (1) Convolutional layers — each applies K filters of size F×F×C (where C is input channels, 3 for RGB images), producing K feature maps. A 3×3 filter with 32 output channels on a 224×224×3 input produces 224×224×32 feature maps; (2) Activation function (ReLU) — introduces non-linearity by zeroing negative values, enabling the network to learn complex decision boundaries; (3) Pooling layers — reduce spatial dimensions (2×2 max pooling halves width and height, reducing 224×224 to 112×112) while retaining the most activated features; (4) Batch normalization — normalizes feature maps between layers, stabilizing training and allowing higher learning rates; (5) Fully connected layers — the final layers flatten feature maps and map them to class probabilities.",
        },
        {
          type: "paragraph",
          text: "The spatial hierarchy in CNNs mirrors how plant pathologists visually diagnose diseases. Early convolutional layers (layers 1-3) detect universal visual primitives: edges at various orientations, color gradients, and simple textures — these are the same features human vision uses. Middle layers (layers 4-8) combine primitives into disease-relevant textures: the concentric ring pattern of Alternaria, the powdery coating texture of mildew, the angular boundaries of bacterial spots. Deep layers (layers 9+) detect high-level disease-specific patterns: the distinctive lesion distribution of late blight across an entire leaf, the mosaic pattern characteristic of viral infections. This hierarchy explains why deep CNNs outperform shallow ones for disease detection.",
        },
        {
          type: "note",
          tone: "info",
          text: "The receptive field — the region of the input image that influences a single neuron's output — grows with each convolutional layer. A single 3×3 filter has a 3×3 receptive field. After two stacked 3×3 convolutions, the effective receptive field is 5×5. After three layers, it's 7×7. This means deep layers 'see' larger portions of the image, enabling detection of whole-leaf disease patterns that span many centimeters.",
        },
        {
          type: "code",
          text: "CNN Architecture for Plant Disease Detection:\n──────────────────────────────────────────────────────\nLayer            Output Shape    Parameters   Purpose\n──────────────────────────────────────────────────────\nInput            224×224×3       —            RGB leaf image\nConv1 + ReLU     224×224×32      896          Edges, colors\nMaxPool1         112×112×32      —            Spatial reduction\nConv2 + ReLU     112×112×64      18,496       Textures, gradients\nMaxPool2          56×56×64       —            Spatial reduction\nConv3 + ReLU      56×56×128     73,856        Patterns, shapes\nBatchNorm         56×56×128      256          Training stability\nConv4 + ReLU      28×28×256     295,168       Disease features\nMaxPool4          14×14×256      —            Spatial reduction\nConv5 + ReLU      14×14×512    1,180,168      High-level patterns\nGlobalAvgPool       1×1×512      —            Collapse spatial\nFC1                 1×256       131,328       Classification\nDropout(0.5)        1×256        —            Regularization\nFC2 + Softmax        1×38          9,766      38 disease classes\n──────────────────────────────────────────────────────\nTotal parameters: ~1.7M (vs 50M+ for VGG16)\n\nSpatial Hierarchy:\nLayers 1-3:  Edges, colors, simple textures (universal)\nLayers 4-8:  Disease textures (rings, powdery, angular)\nLayers 9-12: Disease patterns (mosaic, blight, rust)\nLayer 13+:   Whole-leaf disease context",
        },
        {
          type: "list",
          items: [
            "CNNs apply learnable filters that slide across images, detecting patterns at every location — preserving spatial structure.",
            "Spatial hierarchy: early layers detect edges, middle layers detect disease textures, deep layers detect whole-leaf patterns.",
            "3×3 filters stacked three times create an effective 7×7 receptive field with fewer parameters than a single 7×7 filter.",
            "Batch normalization stabilizes training and allows higher learning rates — critical for deep disease detection networks.",
            "Global average pooling replaces fully connected layers, reducing parameters from 10M+ to under 2M while maintaining accuracy.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Stanford CS231n - Convolutional Neural Networks notes",
            url: "https://cs231n.github.io/convolutional-networks/",
            note: "The standard introduction to how convolutional layers see images - architecture, pooling, stacking.",
          },
          {
            label: "PyTorch tutorial - Training a Classifier (CIFAR10)",
            url: "https://pytorch.org/tutorials/beginner/blitz/cifar10_tutorial.html",
            note: "First end-to-end CNN training loop: data loaders, loss, optimizer and accuracy check.",
          },
          ],
        },
        {
          type: "quiz",
          title: "CNN Fundamentals",
          passPercent: 60,
          questions: [
            {
              question: "Why do CNNs outperform fully connected networks for plant disease detection?",
              options: [
                "CNNs require no training data",
                "CNNs work only on grayscale images",
                "CNNs have more neurons",
                "CNNs use convolutional filters that detect local spatial patterns while preserving image structure — fully connected networks destroy spatial relationships",
              ],
              answerIndex: 3,
            },
            {
              question: "What disease pattern would a middle convolutional layer (layers 4-8) typically detect?",
              options: [
                "Disease-specific textures like concentric rings (Alternaria), powdery coatings, or angular spot boundaries",
                "The entire field layout",
                "Soil composition beneath the leaf",
                "Individual pixels",
              ],
              answerIndex: 0,
            },
            {
              question: "Why does stacking three 3×3 convolutions achieve the same receptive field as one 7×7 convolution with fewer parameters?",
              options: [
                "It doesn't — they are identical",
                "Three 3×3 layers have 3×(3×3×C²) = 27C² parameters vs one 7×7 layer with 49C² parameters — 45% fewer parameters with more non-linearity",
                "7×7 filters don't work in PyTorch",
                "Stacking always increases parameters",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the purpose of global average pooling before the final classification layer?",
              options: [
                "It converts images to grayscale",
                "It increases image resolution",
                "It collapses spatial dimensions (14×14→1×1) by averaging, reducing parameters from 10M+ to under 2M while maintaining accuracy",
                "It adds more convolutional filters",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Transfer Learning with EfficientNet",
      objectives: [
        "Remember — define transfer learning and pretrained models.",
        "Understand — explain why pretrained models beat training from scratch on small datasets.",
        "Apply — fine-tune a pretrained backbone for a plant disease task.",
        "Evaluate — judge when transfer learning is appropriate and when it fails.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Transfer learning reuses a model pre-trained on ImageNet (14 million images, 1,000 classes) and fine-tunes it for plant disease classification. The key insight: early convolutional layers learn universal visual features (edges, textures, shapes) that are useful for ANY image classification task, including plant diseases. By keeping these pre-trained weights and only retraining the later layers on plant disease images, we achieve high accuracy with far less data and training time. EfficientNet is the preferred backbone because it achieves state-of-the-art accuracy with 8× fewer parameters than the previous best (GPipe) through compound scaling.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=3svIm5UC94I",
          caption: "EfficientNet explained — how compound scaling balances network depth, width and resolution.",
          summary: "An explainer on EfficientNet. It covers compound scaling and how the model balances depth, width, and input resolution.",
        },
        {
          type: "paragraph",
          text: "EfficientNet's compound scaling uniformly scales three dimensions: network depth (number of layers), width (number of channels per layer), and input resolution (image size). Instead of scaling one dimension arbitrarily, EfficientNet uses a compound coefficient φ that scales all three by fixed ratios: depth × α^φ, width × β^φ, resolution × γ^φ, where α=1.2, β=1.1, γ=1.15 are determined by grid search. EfficientNet-B0 (base) has 5.3M parameters and 97.1% ImageNet top-1 accuracy. EfficientNet-B7 (largest) has 66M parameters and 98.9% accuracy. For plant disease detection, EfficientNet-B3 (12M parameters, 98.1% accuracy) provides the best accuracy-per-parameter trade-off.",
        },
        {
          type: "paragraph",
          text: "The five-step fine-tuning protocol: (1) Load pre-trained EfficientNet weights (ImageNet); (2) Replace the final classification layer — swap 1,000-class output with 38-class output (PlantVillage classes); (3) Freeze all backbone layers initially — train only the new classification layer for 5-10 epochs with learning rate 1e-3 (warm-up phase); (4) Gradually unfreeze deeper layers — unfreeze the last 30% of layers and train with learning rate 1e-4 (the lower LR prevents destroying pre-trained features); (5) Apply aggressive data augmentation — RandomHorizontalFlip, RandomRotation(30°), ColorJitter(brightness=0.2, contrast=0.2, saturation=0.2), RandomResizedCrop(224×224). This protocol typically achieves 97-99% accuracy in 20-50 epochs.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Data augmentation is not optional for plant disease detection. Without augmentation, models overfit to specific leaf angles, lighting conditions, and camera types — achieving 99% training accuracy but 70-80% field accuracy. With augmentation, the gap drops to 1-3%. The most impactful augmentations are color jitter (simulating different lighting in greenhouses vs open fields) and random rotation (simulating different leaf orientations).",
        },
        {
          type: "code",
          text: "EfficientNet Compound Scaling:\n──────────────────────────────────────────────────────\nModel    Depth   Width   Resolution  Params   Top-1\n──────────────────────────────────────────────────────\nB0       18      1.0     224×224      5.3M    97.1%\nB1       24      1.0     240×240      7.8M    97.6%\nB2       26      1.1     260×260      9.2M    97.7%\nB3       30      1.2     300×300     12M      98.1%  ← Best trade-off\nB4       38      1.4     380×380     19M      98.4%\nB5       44      1.6     456×456     30M      98.5%\nB6       52      1.8     528×528     43M      98.6%\nB7       66      2.0     600×600     66M      98.9%\n──────────────────────────────────────────────────────\n\nFine-Tuning Protocol:\n──────────────────────────────────────────────────────\nPhase   Layers Trained    LR       Epochs  Purpose\n──────────────────────────────────────────────────────\n1       Classification     1e-3      5-10   Warm-up\n2       Last 30% + CL     1e-4     15-25   Feature adaptation\n3       Full network       1e-5      5-10   Fine-tuning\n──────────────────────────────────────────────────────\n\nData Augmentation Pipeline:\nRandomHorizontalFlip(p=0.5)\nRandomRotation(degrees=30)\nColorJitter(brightness=0.2, contrast=0.2, saturation=0.2)\nRandomResizedCrop(224×224, scale=(0.8, 1.0))\nNormalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])",
        },
        {
          type: "list",
          items: [
            "Transfer learning reuses ImageNet features — early layers detect universal visual patterns useful for ANY image task.",
            "EfficientNet-B3 provides the best accuracy-per-parameter trade-off for plant disease detection (12M params, 98.1%).",
            "Compound scaling uniformly scales depth × width × resolution — not just one dimension arbitrarily.",
            "Without data augmentation, models show 99% training but 70-80% field accuracy — augmentation closes the gap to 1-3%.",
            "Color jitter is the most impactful augmentation — it simulates greenhouse vs open field lighting differences.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "EfficientNet: Rethinking Model Scaling for CNNs (arXiv)",
            url: "https://arxiv.org/abs/1905.11946",
            note: "The paper behind compound scaling - balancing depth, width and resolution to beat bigger CNNs.",
          },
          {
            label: "Google Research blog - EfficientNet",
            url: "https://research.google/blog/efficientnet-improving-accuracy-and-efficiency-through-automl-and-model-scaling/",
            note: "Plain-language account of how EfficientNet was built and why it wins on accuracy per parameter.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Transfer Learning",
          passPercent: 60,
          questions: [
            {
              question: "Why does transfer learning work so well for plant disease detection despite being pre-trained on general ImageNet images?",
              options: [
                "Transfer learning is always better than training from scratch",
                "ImageNet and plant diseases use the same camera",
                "ImageNet contains plant disease images",
                "Early convolutional layers learn universal visual features (edges, textures) that apply to ANY image classification, including plant diseases",
              ],
              answerIndex: 3,
            },
            {
              question: "Why is the first fine-tuning phase limited to training only the classification layer with a higher learning rate?",
              options: [
                "Warm-up phase prevents destroying pre-trained features — the new classification layer needs to adapt first before fine-tuning deeper layers",
                "It uses less memory",
                "The backbone cannot be trained",
                "The backbone is broken",
              ],
              answerIndex: 0,
            },
            {
              question: "What happens to the training-validation accuracy gap without data augmentation?",
              options: [
                "It disappears",
                "It widens to 20-30% as the model overfits to specific lighting, angles, and camera types — achieving 99% train but 70-80% field accuracy",
                "It stays the same",
                "It only affects training speed",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is ColorJitter the most impactful augmentation for plant disease detection?",
              options: [
                "It adds borders to images",
                "It reduces image size",
                "It simulates lighting variations between greenhouses, open fields, and different times of day — the most common source of domain shift",
                "It converts images to grayscale",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Training Pipeline in PyTorch",
      objectives: [
        "Remember — list the steps of a PyTorch training loop.",
        "Understand — explain the role of batches, loss, and optimisation.",
        "Apply — set up data loaders, augmentation, and checkpointing for training.",
        "Analyze — read training curves and diagnose overfitting or underfitting.",
      ],
      content: [
        {
          type: "paragraph",
          text: "PyTorch provides a flexible, Pythonic framework for building plant disease detection models. The training pipeline has six components: (1) Custom Dataset class — loads images from organized directories (one folder per class), applies transforms, and returns (image, label) pairs; (2) DataLoader — batches samples (32-64 images), shuffles training data, and loads in parallel with num_workers; (3) Model definition — nn.Module subclass with EfficientNet backbone and custom classifier head; (4) Loss function — CrossEntropyLoss for multi-class classification (combines LogSoftmax + NLLLoss for numerical stability); (5) Optimizer — Adam with weight decay (1e-4) for adaptive learning rates per parameter; (6) Learning rate scheduler — ReduceLROnPlateau that reduces LR by factor 0.1 when validation loss plateaus for 3 epochs.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=VVDHU_TWwUg",
          caption: "PyTorch tutorial 06 — training pipeline: model, loss and optimizer.",
          summary: "A PyTorch tutorial on the training pipeline. It covers the model, loss function, and optimizer and how they fit together.",
        },
        {
          type: "paragraph",
          text: "The training loop follows a disciplined pattern for each epoch: (1) Training phase — set model to train mode, iterate over batches, forward pass (compute predictions), compute loss, backward pass (compute gradients), optimizer step (update weights), accumulate metrics; (2) Validation phase — set model to eval mode, disable gradient computation (torch.no_grad()), iterate over validation batches, compute predictions and loss, accumulate metrics; (3) Scheduler step — check if validation loss plateaued and reduce learning rate if needed; (4) Early stopping — if validation loss has not improved for 10 consecutive epochs, stop training and restore best weights. This two-phase approach prevents the common mistake of evaluating on training data.",
        },
        {
          type: "paragraph",
          text: "Key PyTorch best practices for disease detection: (1) Mixed precision training (torch.cuda.amp) — uses float16 for forward/backward passes, reducing GPU memory by 40% and speeding training by 2× with negligible accuracy loss; (2) Gradient accumulation — when GPU memory limits batch size to 16 but effective batch size of 64 is desired, accumulate gradients over 4 micro-batches before stepping; (3) Model checkpointing — save the best model (by validation loss, not epoch number) every time it improves, and save periodic checkpoints every 5 epochs; (4) Reproducibility — set random seeds (torch.manual_seed, np.random.seed, random.seed) and use deterministic algorithms (torch.backends.cudnn.deterministic = True).",
        },
        {
          type: "note",
          tone: "info",
          text: "The DataLoader's num_workers parameter significantly affects training speed. Setting num_workers=4 loads data in parallel across 4 CPU processes, keeping the GPU fed during computation. Too few workers (0-1) causes GPU idle time waiting for data; too many (16+) causes CPU memory overhead and context switching overhead. The sweet spot is typically 4-8 workers for plant disease datasets.",
        },
        {
          type: "code",
          text: "PyTorch Training Pipeline (Key Components):\n──────────────────────────────────────────────────────\n# Dataset\ntrain_dataset = PlantDiseaseDataset(\n    root='data/train',\n    transform=transforms.Compose([\n        transforms.Resize(256),\n        transforms.RandomCrop(224),\n        transforms.RandomHorizontalFlip(),\n        transforms.ColorJitter(0.2, 0.2, 0.2),\n        transforms.ToTensor(),\n        transforms.Normalize([0.485, 0.456, 0.406],\n                           [0.229, 0.224, 0.225])\n    ])\n)\n\n# DataLoader\ntrain_loader = DataLoader(train_dataset,\n    batch_size=64, shuffle=True, num_workers=4,\n    pin_memory=True, prefetch_factor=2)\n\n# Training Loop Pattern:\nfor epoch in range(max_epochs):\n    model.train()\n    for images, labels in train_loader:\n        with torch.cuda.amp.autocast():  # Mixed precision\n            outputs = model(images)\n            loss = criterion(outputs, labels)\n        scaler.scale(loss).backward()     # Gradient scaling\n        scaler.step(optimizer)\n        scaler.update()\n\n    # Validation\n    model.eval()\n    with torch.no_grad():\n        for images, labels in val_loader:\n            outputs = model(images)\n            val_loss = criterion(outputs, labels)\n\n    scheduler.step(val_loss)              # LR scheduling\n    early_stopping(val_loss, model)       # Save best model\n──────────────────────────────────────────────────────\n\nPerformance Tips:\nMixed precision:    2× speed, 40% less GPU memory\nGradient accum:     Effective batch=64 with batch=16\nnum_workers=4-8:     Keeps GPU fed with parallel loading\npin_memory=True:    Faster CPU→GPU transfer",
        },
        {
          type: "list",
          items: [
            "CrossEntropyLoss combines LogSoftmax + NLLLoss for numerically stable multi-class classification.",
            "ReduceLROnPlateau scheduler reduces learning rate by 0.1× when validation loss plateaus for 3 epochs.",
            "Mixed precision training (float16) provides 2× speedup and 40% memory reduction with negligible accuracy loss.",
            "Early stopping with patience=10 prevents overfitting by restoring best weights when validation loss stops improving.",
            "num_workers=4-8 keeps the GPU fed — too few causes idle time, too many causes CPU context switching overhead.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "PyTorch (GitHub)",
            url: "https://github.com/pytorch/pytorch",
            note: "Source, examples and issues for the framework the module's training loop is built on.",
          },
          {
            label: "PyTorch tutorial - Transfer Learning for Computer Vision",
            url: "https://pytorch.org/tutorials/beginner/transfer_learning_tutorial.html",
            note: "Fine-tuning a pretrained CNN for a custom dataset - exactly the leaf-disease workflow.",
          },
          ],
        },
        {
          type: "quiz",
          title: "PyTorch Training",
          passPercent: 60,
          questions: [
            {
              question: "Why must the model be set to eval() mode during validation?",
              options: [
                "To enable gradient computation",
                "To load pre-trained weights",
                "To save memory",
                "eval() mode disables dropout and batch normalization training behavior — using train mode during validation would give inconsistent results",
              ],
              answerIndex: 3,
            },
            {
              question: "Why is validation loss (not epoch number) used for model checkpointing?",
              options: [
                "Validation loss directly measures generalization — the best epoch may not be the last one due to overfitting",
                "Training loss is impossible to compute",
                "Epoch numbers require extra memory",
                "Epoch numbers are unreliable",
              ],
              answerIndex: 0,
            },
            {
              question: "What problem does gradient accumulation solve?",
              "options": [
                "It speeds up backward pass",
                "It allows large effective batch sizes (64) when GPU memory limits physical batch size to 16",
                "It prevents overfitting",
                "It reduces training data requirements",
              ],
              "answerIndex": 1,
            },
            {
              question: "What does the DataLoader's pin_memory=True flag do?",
              options: [
                "It compresses data for faster storage",
                "It pins data to page-locked memory for faster CPU→GPU transfer",
                "It prevents data corruption",
                "It encrypts training data",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Model Evaluation & Deployment",
      objectives: [
        "Remember — name the metrics suited to disease detection: precision, recall, and F1.",
        "Understand — explain why recall matters when a missed disease is costly.",
        "Apply — evaluate a model on field photos and set a confidence threshold.",
        "Evaluate — judge deployment choices: on-device, cloud, or offline.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Evaluating plant disease detection models requires metrics that reflect real-world consequences. Accuracy alone is misleading — a model that correctly identifies 95% of healthy leaves but misses 60% of early blight cases has 93% accuracy but is clinically useless. The confusion matrix reveals exactly which diseases are confused with each other: late blight confused with early blight is a different error than late blight confused with healthy (the latter is dangerous). Per-class precision and recall capture these differences: precision answers 'When the model says late blight, how often is it right?' while recall answers 'Of all actual late blight cases, how many did the model catch?'",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=LbX4X71-TFI",
          caption: "How to evaluate machine learning models — evaluation metrics.",
          summary: "A video on evaluating machine learning models. It explains common metrics and how to choose the right one.",
        },
        {
          type: "paragraph",
          text: "For disease detection, recall is more critical than precision because missing a disease (false negative) causes crop loss while a false alarm (false positive) only wastes a small amount of fungicide. The practical threshold: optimize for recall >95% on all disease classes, even if precision drops to 85-90%. The F2-score (which weights recall twice as heavily as precision) is a better metric than F1 for this application. The classification report should show per-class metrics — if tomato mosaic virus recall is 92% but late blight recall is 99%, the model needs improvement on mosaic virus specifically.",
        },
        {
          type: "paragraph",
          text: "Production deployment has three pathways: (1) Gradio web interface — instant demo where farmers upload leaf photos and receive instant diagnosis with confidence scores and Grad-CAM heatmaps; (2) FastAPI REST endpoint — integration with mobile apps and IoT systems, accepting base64-encoded images and returning JSON responses with disease class, confidence, and recommended treatment; (3) Edge deployment — ONNX export and quantization for mobile devices, enabling offline diagnosis in areas without internet. The ONNX format reduces model size by 50-75% and inference time by 30-50% through INT8 quantization.",
        },
        {
          type: "paragraph",
          text: "Continuous monitoring is essential because model performance degrades in production. Image quality varies by phone camera (12-108 MP), lighting (greenhouse fluorescent vs outdoor sunlight), leaf background (soil, other leaves, sky), and disease stage (early vs advanced). Monitor prediction confidence distributions — if the average confidence drops from 85% to 70% over a month, something has changed. Track per-class accuracy monthly using farmer feedback (correct/incorrect diagnosis reports). Retrain quarterly with new data, especially from under-represented regions and crop varieties.",
        },
        {
          type: "note",
          tone: "warn",
          text: "False negatives in disease detection can be devastating. A model that misses late blight on potato (90% recall) means 1 in 10 affected plants goes untreated — in a 1-hectare field, that's 3,000-5,000 untreated plants that become disease reservoirs, potentially infecting neighboring fields. Always optimize for recall >95%, accept lower precision, and provide treatment recommendations for uncertain cases.",
        },
        {
          type: "code",
          text: "Evaluation Metrics (typical results):\n──────────────────────────────────────────────────────\nClass              Precision  Recall   F1      F2\n──────────────────────────────────────────────────────\nHealthy             0.98      0.99    0.985   0.988\nLate Blight          0.96      0.97    0.965   0.968\nEarly Blight         0.94      0.95    0.945   0.948\nLeaf Mold            0.97      0.96    0.965   0.963\nMosaic Virus         0.93      0.92    0.925   0.923  ← needs work\nBacterial Spot       0.95      0.94    0.945   0.943\nSeptoria Leaf Spot   0.96      0.97    0.965   0.968\n──────────────────────────────────────────────────────\nMacro averages:      0.956     0.957   0.957   0.957\n\nDeployment Options:\n──────────────────────────────────────────────────────\nPathway         Latency    Size     Offline  Integration\n──────────────────────────────────────────────────────\nGradio          200ms      48MB     No       Web demo\nFastAPI         150ms      48MB     No       Mobile app\nONNX INT8       80ms       12MB     Yes      Edge device\nTFLite (mobile) 50ms       8MB      Yes      Android/iOS\n──────────────────────────────────────────────────────\n\nMonitoring Dashboard:\n• Prediction confidence distribution (target: mean >80%)\n• Per-class accuracy (monthly, using farmer feedback)\n• Image quality distribution (resolution, lighting)\n• Retrain trigger: confidence drops >10% or per-class accuracy <90%",
        },
        {
          type: "list",
          items: [
            "Recall >95% is the target — missing a disease (false negative) is 10× more costly than a false alarm (false positive).",
            "F2-score weights recall twice as heavily as precision — better metric than F1 for disease detection.",
            "ONNX INT8 quantization reduces model size by 50-75% and inference time by 30-50% for edge deployment.",
            "Average prediction confidence dropping from 85% to 70% over a month signals performance degradation.",
            "1 in 10 missed late blight cases creates 3,000-5,000 untreated reservoir plants per hectare.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "TorchServe - PyTorch model serving",
            url: "https://pytorch.org/serve/",
            note: "Official serving tool: package a trained disease classifier behind a production API.",
          },
          {
            label: "PyTorch tutorial - Saving and Loading Models",
            url: "https://pytorch.org/tutorials/beginner/saving_loading_models.html",
            note: "Checkpointing state dicts, exporting and restoring models for evaluation and redeployment.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Evaluation & Deployment",
          passPercent: 60,
          questions: [
            {
              question: "Why is recall more important than precision for plant disease detection?",
              options: [
                "They are equally important for all applications",
                "Recall is faster to compute",
                "Missing a disease (false negative) causes crop loss; a false alarm (false positive) only wastes a small amount of fungicide — the cost asymmetry is roughly 10:1",
                "Precision requires more training data",
              ],
              answerIndex: 2,
            },
            {
              question: "What does a confusion matrix specifically reveal about disease detection performance?",
              options: [
                "The total number of parameters",
                "The GPU memory usage",
                "The model's training time",
                "Which diseases are commonly confused with each other — for example, late blight confused with early blight vs confused with healthy",
              ],
              answerIndex: 3,
            },
            {
              question: "Why is ONNX INT8 quantization important for mobile deployment?",
              options: [
                "It reduces model size by 50-75% and inference time by 30-50%, enabling offline diagnosis on phones without internet",
                "It adds more classes to the model",
                "It converts images to text",
                "It makes the model more accurate",
              ],
              answerIndex: 0,
            },
            {
              question: "What monitoring signal indicates a deployed disease detection model is degrading?",
              options: [
                "Higher prediction confidence",
                "Average prediction confidence dropping from 85% to 70% over a month, or per-class accuracy falling below 90%",
                "Faster inference times",
                "More images being classified as healthy",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Advanced Disease Detection Techniques",
      objectives: [
        "Remember — list advanced approaches: segmentation, few-shot learning, and multimodal inputs.",
        "Understand — explain how lesion segmentation improves severity estimation.",
        "Apply — match an advanced technique to a real detection problem.",
        "Create — propose an advanced pipeline for a disease missing from the training data.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Beyond basic classification, modern plant disease detection systems provide explainable diagnoses and richer diagnostic information. Grad-CAM (Gradient-weighted Class Activation Mapping) generates heatmaps highlighting the specific leaf regions that triggered the diagnosis — overlaying the heatmap on the original image shows exactly which spots, lesions, or discolorations the model identified. This builds farmer trust ('I can see the model noticed these spots, and I agree they look like early blight') and enables expert verification ('The model flagged the right area but misclassified it — it's actually septoria, not early blight').",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=_QiebC9WxOc",
          caption: "Grad-CAM explained — gradient-weighted class activation mapping.",
          summary: "A lesson on Grad-CAM, or gradient-weighted class activation mapping. It explains how Grad-CAM shows which parts of an image a model used.",
        },
        {
          type: "paragraph",
          text: "Multi-task learning simultaneously predicts three outputs from a single forward pass: (1) Disease type — the primary classification (late blight, early blight, healthy, etc.); (2) Severity level — continuous or ordinal estimate (none, mild, moderate, severe) based on lesion coverage percentage; (3) Affected plant part — which organ shows symptoms (leaf, stem, fruit, root). This provides actionable diagnostic information: 'Moderate late blight on upper leaves' triggers different treatment than 'Mild late blight on lower leaves.' The architecture shares early convolutional features and branches into three task-specific heads, reducing total parameters compared to three separate models.",
        },
        {
          type: "paragraph",
          text: "Few-shot learning addresses the critical data scarcity problem for rare diseases. Most training datasets are dominated by common diseases (late blight, powdery mildew) while rare but devastating diseases (bacterial canker, Phytophthora root rot) have fewer than 100 labeled images. Prototypical networks learn an embedding space where images of the same disease cluster together — given just 5 examples of a new disease, the model can classify it by comparing embeddings. This enables rapid deployment for emerging diseases without retraining the entire model.",
        },
        {
          type: "paragraph",
          text: "Domain adaptation addresses a fundamental deployment challenge: models trained on controlled laboratory images often fail on farmer-submitted smartphone photos. The domain gap includes different camera sensors (lab DSLR vs phone cameras), lighting (controlled LED vs variable outdoor), background (clean white vs soil/debris), and image quality (high resolution vs compressed). Domain adversarial training learns features invariant to these differences, while test-time augmentation applies multiple transformations and averages predictions for more robust results.",
        },
        {
          type: "note",
          tone: "info",
          text: "Integrating IoT sensor data with visual diagnosis improves accuracy by 3-8%. A leaf image showing yellow spots could be nitrogen deficiency, early blight, or drought stress — but if soil moisture data shows 35% VWC (adequate), EC is normal (no salt stress), and temperature has been 28°C for 3 days (fungal-favorable), the model can disambiguate more accurately than visual data alone.",
        },
        {
          type: "code",
          text: "Advanced Techniques Summary:\n──────────────────────────────────────────────────────\nTechnique           What It Adds              Complexity\n──────────────────────────────────────────────────────\nGrad-CAM            Explainable heatmaps      Low (+10%)\nMulti-task          Severity + plant part     Medium (+15%)\nFew-shot            Rare disease support      High (+25%)\nDomain adaptation   Cross-camera robustness   Medium (+20%)\nIoT integration     Environmental context     Low (+8%)\n──────────────────────────────────────────────────────\n(Complexity = additional training time vs baseline)\n\nMulti-Task Architecture:\nShared Backbone (EfficientNet-B3)\n    │\n    ├──→ Disease Head (38 classes)\n    ├──→ Severity Head (4 levels: none/mild/mod/severe)\n    └──→ Plant Part Head (4 classes: leaf/stem/fruit/root)\n\nFew-Shot Embedding Space:\n    ●●● Late blight cluster\n         ●●\n              ○○○ Powdery mildew cluster\n                   ○○\n                         ▲▲▲ Early blight cluster\n                              ▲\n    Given 5 examples of new disease → new cluster formed",
        },
        {
          type: "list",
          "items": [
            "Grad-CAM heatmaps show farmers exactly which leaf regions triggered the diagnosis — building trust and enabling expert verification.",
            "Multi-task learning provides disease type, severity level, and affected plant part simultaneously — enabling targeted treatment.",
            "Prototypical networks enable rare disease classification from just 5 labeled examples through embedding-space clustering.",
            "Domain adversarial training learns features invariant to camera type, lighting, and background differences.",
            "IoT sensor integration improves accuracy by 3-8% by disambiguating diseases with similar visual symptoms.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "PlantDoc Dataset (GitHub)",
            url: "https://github.com/pratikkayal/PlantDoc-Dataset",
            note: "2,598 in-field images over 13 species - the harder, real-world benchmark beyond lab leaves.",
          },
          {
            label: "PlantDoc: A Dataset for Visual Plant Disease Detection (arXiv)",
            url: "https://arxiv.org/abs/1911.10317",
            note: "The paper describing PlantDoc and why in-field detection differs from controlled photos.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Advanced Techniques",
          passPercent: 60,
          questions: [
            {
              question: "How does Grad-CAM help a farmer trust the disease diagnosis?",
              options: [
                "It removes the diseased tissue",
                "It provides a text explanation only",
                "It generates heatmaps showing exactly which leaf spots triggered the diagnosis, so the farmer can verify the model noticed the same symptoms they see",
                "It automatically applies treatment",
              ],
              answerIndex: 2,
            },
            {
              question: "What is the practical benefit of multi-task learning over single-task classification?",
              "options": [
                "It trains faster",
                "It provides richer diagnostic information — 'Moderate late blight on upper leaves' triggers different treatment than 'Mild late blight on lower leaves'",
                "It uses less memory",
                "It requires fewer training images",
              ],
              "answerIndex": 1,
            },
            {
              question: "Why is few-shot learning important for plant disease detection?",
              options: [
                "It eliminates the need for training data",
                "It only works for common diseases",
                "It trains faster on large datasets",
                "Most diseases have <100 labeled examples — prototypical networks can classify new diseases from just 5 examples by learning embedding clusters",
              ],
              answerIndex: 3,
            },
            {
              question: "How does IoT sensor data improve visual disease diagnosis?",
              "options": [
                "It replaces visual analysis entirely",
                "Environmental context (moisture, temperature, EC) helps disambiguate diseases with similar visual symptoms — improving accuracy by 3-8%",
                "It provides GPS coordinates only",
                "It reduces the need for leaf images",
              ],
              "answerIndex": 1,
            },
          ],
        },
      ],
    },
  ],
};
