import type { TrackExtras } from "../types";

export const aiExtras: TrackExtras = {
  sections: {
    math: {
      character: { name: "The Mathematician", says: "Don't panic. You need only a few ideas from maths, and I'll show each one as a picture." },
      recap: [
        "Statistics sums up data: the centre (mean, median) and the spread.",
        "Probability says how likely something is, from 0 to 1.",
        "Bayes: update your guess when new evidence arrives.",
        "A distribution is the shape of the data, like the bell curve.",
        "An A/B test shows two versions at random and checks the gap isn't luck.",
        "Vectors and matrices are lists and tables of numbers; models multiply them.",
        "A gradient points where the error rises fastest; training steps the other way.",
      ],
      quiz: [
        { q: "Which is least affected by one billionaire in the data?", options: ["Mean", "Median", "Sum", "Maximum"], why: "The median is the middle value, so extremes barely move it." },
        { q: "A probability of 1 means…", options: ["Certain", "Impossible", "50/50", "Unknown"], why: "Probabilities run from 0 (never) to 1 (certain)." },
        { q: "Version B sold a bit more on one day. Before switching, you should…", options: ["Check the gap isn't just luck", "Switch at once", "Ask the designer", "Run it one more hour"], why: "An A/B test with enough users shows whether the gap is real." },
        { q: "A table of numbers is called a…", options: ["Scalar", "Vector", "Matrix", "List"], why: "A vector is one row or column; a matrix is the whole table." },
        { q: "During training, the gradient tells the model…", options: ["How many layers to add", "Which data to delete", "The final answer", "Which way to change its numbers to reduce error"], why: "Training steps against the gradient, so the error goes down." },
      ],
    },
    data: {
      character: { name: "The Data Chef", says: "A great model with dirty data is a great chef with rotten vegetables. Let's prepare the ingredients." },
      recap: [
        "pandas, NumPy and matplotlib: tables, numbers and charts in Python.",
        "Look at the data first (EDA), then clean it.",
        "Turn categories into numbers; put numbers on similar scales.",
        "Build better inputs from raw columns (feature engineering).",
        "Split into train, validation and test; use the test set only once.",
        "Leakage: future or test data sneaks into training.",
        "With rare classes, accuracy misleads.",
        "Apps use databases built for small, quick changes; analysis uses warehouses (fact and dimension tables) and lakes of raw files.",
        "Parquet split by date means less to read.",
        "Pipelines clean before loading (ETL) or after (ELT); batch by default, streaming when seconds matter.",
        "A DAG runs steps in order; a safe re-run replaces the day.",
        "Check new data before training, and version it.",
        "Give every table an owner and a description, and know where each number came from.",
      ],
      quiz: [
        { q: "Turning \"city\" into city_Kandy, city_Galle columns is…", options: ["Scaling", "Label encoding", "Data cleaning", "One-hot encoding"], why: "One 0/1 column per category." },
        { q: "Which set should you use only once, at the very end?", options: ["Test set", "Training set", "Validation set", "All of them"], why: "The test set gives the final, honest score." },
        { q: "Scaling the whole dataset before splitting it causes…", options: ["Better features", "Faster training", "Data leakage", "Class imbalance"], why: "Test-set statistics sneak into training." },
        { q: "1 fraud in 1,000 payments is an example of…", options: ["Data cleaning", "Class imbalance", "Normalisation", "Encoding"], why: "One class is very rare, so accuracy alone misleads." },
        { q: "\"Total sales per district for five years\" is a job for…", options: ["The live app's database", "The test set", "An analysis database (OLAP)", "One-hot encoding"], why: "It adds up millions of rows without slowing the live app." },
        { q: "You often need one column from a huge table. Store it as…", options: ["CSV", "Parquet", "A spreadsheet", "A text file"], why: "Parquet stores data column by column, so only that column is read." },
        { q: "Loading raw data first and cleaning it inside the warehouse is…", options: ["ETL", "Data leakage", "A star schema", "ELT"], why: "Extract, load, then transform." },
        { q: "Monday's pipeline has to run a second time. To keep the totals right, it should…", options: ["Replace Monday's rows", "Add Monday's rows again", "Skip Monday", "Delete the whole table"], why: "Replacing gives the same result however often it runs." },
        { q: "What stops tonight's broken sensor data from reaching training?", options: ["Partitions", "A data lake", "Data validation", "Feature engineering"], why: "Checks such as \"in range\" and \"not null\" stop the pipeline first." },
        { q: "Which table did this sales figure come from? Look at the…", options: ["Test set", "Data lineage", "File size", "Learning rate"], why: "Lineage records each step from the source to the final number." },
      ],
    },
    "classic-ml": {
      character: { name: "The Forest Ranger", says: "Start simple: on tables of data, these models still win most of the time." },
      recap: [
        "Supervised learns from answers, unsupervised finds patterns, reinforcement learns from rewards.",
        "Classification predicts a label; regression predicts a number.",
        "Linear and logistic regression, kNN, SVM and Naive Bayes are simple first models.",
        "TF-IDF turns text into numbers.",
        "Trees → Random Forest (bagging) → XGBoost (boosting); LightGBM is faster on huge tables.",
        "Ensembles combine models that make different mistakes.",
        "Forecasts use lags and seasons and must beat \"same as last week\".",
        "k-means groups, PCA compresses, anomaly detection spots the odd one out.",
        "Recommenders use item features or similar users; generative models create new data.",
      ],
      quiz: [
        { q: "Grouping customers with no labels is…", options: ["Supervised learning", "Regression", "Unsupervised learning", "Reinforcement learning"], why: "There are no answers to learn from, only patterns." },
        { q: "Predicting tomorrow's temperature in °C is…", options: ["Clustering", "Classification", "Reinforcement learning", "Regression"], why: "The output is a number." },
        { q: "TF-IDF gives less weight to words that are…", options: ["Rare", "Long", "Common in every document", "At the end of a sentence"], why: "Words like \"the\" appear everywhere, so they say little about one document." },
        { q: "Random Forest combines many trees using…", options: ["Boosting", "Bagging and voting", "Label encoding", "PCA"], why: "Trees trained on random samples vote together." },
        { q: "For a table of customer data, a strong first choice is often…", options: ["XGBoost or Random Forest", "k-means clustering", "PCA", "A recommender system"], why: "Tree ensembles are hard to beat on tabular data." },
        { q: "With 20 million rows and little time, which boosting tool is often faster?", options: ["LightGBM", "k-means", "Naive Bayes", "PCA"], why: "It grows the most useful leaf first, so it is often faster on huge tables." },
        { q: "To forecast next week's sales, the first thing to beat is…", options: ["k-means clustering", "Random guesses", "XGBoost with 1,000 trees", "\"Same as last week\""], why: "That simple forecast is the one to beat; a model must beat it to be worth using." },
        { q: "\"People with taste like yours also liked this\" is…", options: ["Content-based filtering", "Collaborative filtering", "k-means clustering", "Linear regression"], why: "Collaborative filtering learns from what similar users liked." },
      ],
    },
    evaluation: {
      character: { name: "The Judge", says: "A model that says it's 99% accurate might be useless. I ask the hard questions." },
      recap: [
        "Always compare with a simple baseline.",
        "Correlation is not causation.",
        "Too simple underfits (bias), too complex overfits (variance); regularisation helps.",
        "Cross-validate, and test forecasts walk-forward.",
        "With rare classes, use the confusion matrix, precision, recall and PR-AUC.",
        "MAE, RMSE and R² score number predictions.",
        "Give ranges and check they hold; tune on validation data, never test data.",
      ],
      quiz: [
        { q: "Ice-cream sales and drownings rise together. This shows…", options: ["Ice cream causes drowning", "A link, not a cause", "A data error", "Overfitting"], why: "Hot weather drives both; correlation is not causation." },
        { q: "Train accuracy 99%, test accuracy 60%. The model is…", options: ["Underfitting", "Perfect", "Overfitting", "Leaking test data into production"], why: "It memorised the training data." },
        { q: "Cross-validation gives…", options: ["A bigger dataset", "Faster training", "No need for a test set", "A fairer average score"], why: "Several train/test splits are averaged." },
        { q: "How should you test a sales forecast?", options: ["Random 5-fold cross-validation", "Shuffle the rows first", "Train on the past, test on the period just after", "Test on the training data"], why: "Walk-forward testing never shows the model the future." },
        { q: "For finding rare fraud, missing a fraud is costly. Focus on…", options: ["Recall", "Accuracy", "R²", "MAE"], why: "Recall = how many real frauds you caught." },
        { q: "\"Of everything flagged, how much was really positive?\" is…", options: ["Recall", "Precision", "Accuracy", "RMSE"], why: "Precision is about false alarms." },
      ],
    },
    "deep-learning": {
      character: { name: "The Brain Builder", says: "I stack simple neurons into layers until they can see, hear and read. Here's how they learn." },
      recap: [
        "Layers of neurons with activations learn complex patterns.",
        "Loss measures error; backprop and gradient descent reduce it.",
        "The optimiser, batch size, epochs and learning rate control training.",
        "Dropout, batch norm and early stopping keep training steady.",
        "CNNs see images: name them, box each object, or label every pixel.",
        "Augment small datasets, and start from a pretrained model.",
        "Transformers handle text and more; encoders understand, decoders write.",
        "Autoencoders spot odd data; GANs and diffusion models create images.",
        "GPUs, mixed precision, distillation and ONNX make models faster and smaller.",
      ],
      quiz: [
        { q: "Which step works out how much each weight caused the error?", options: ["Dropout", "Backpropagation", "Data augmentation", "Normalisation"], why: "Backprop sends the error backwards through the layers." },
        { q: "One full pass through all training data is…", options: ["A batch", "A step", "A layer", "An epoch"], why: "An epoch = every example seen once." },
        { q: "Validation loss was best at epoch 6, then rose. With early stopping you keep…", options: ["The last epoch's weights", "Random weights", "A bigger learning rate", "Epoch 6's weights"], why: "Early stopping restores the best weights, not the last ones." },
        { q: "Drawing a box around every car in a photo is…", options: ["Classification", "Segmentation", "Object detection", "Regression"], why: "Detection gives a box and a label for each object it finds." },
        { q: "Which change is NOT safe augmentation for a digit reader?", options: ["A small shift", "A slight brightness change", "Flipping upside down", "A small zoom"], why: "Upside down, a 6 looks like a 9, so the label would be wrong." },
        { q: "You have only 500 product photos. Best start?", options: ["Train a huge model from zero", "Use linear regression", "Fine-tune a pretrained image model", "Collect no more data"], why: "Transfer learning reuses what a big model already knows." },
        { q: "GPT, Claude and BERT are all…", options: ["Transformers", "CNNs", "Decision trees", "RNNs"], why: "They're built on attention." },
        { q: "Most of today's text-to-image tools are…", options: ["Diffusion models", "Decision trees", "k-NN models", "Linear models"], why: "They start from random noise and remove it step by step until a picture appears." },
      ],
    },
    llm: {
      character: { name: "The Language Wizard", says: "I read and write in tokens. Give me a clear prompt, the right documents and good tools, and I'll do surprising things." },
      recap: [
        "LLMs read tokens; BPE builds them by merging common pairs.",
        "Embeddings place similar meanings close together.",
        "The context window limits what fits; temperature sets how random answers are.",
        "Clear prompts and structured output come first.",
        "RAG finds the right chunks of your documents, reranks them, and gives them to the model.",
        "Try prompting → RAG → fine-tuning, in that order.",
        "Chat models are made in stages: huge text, good examples, then human preferences.",
        "Use a fixed workflow when you know the steps; an agent loops: think, use a tool, check.",
        "MCP connects tools; the harness runs the loop and asks permission. Give the fewest rights.",
        "Evals, guardrails, cost control and traces turn demos into products.",
        "Quantisation and the KV cache make models cheaper and faster.",
      ],
      quiz: [
        { q: "BPE makes new tokens by…", options: ["Translating to English", "Removing vowels", "Picking random words", "Merging the most common pair of pieces"], why: "Common pairs keep merging until the token list is full." },
        { q: "For exact facts and code, temperature should be…", options: ["As high as possible", "Random", "Exactly 2.0", "Low"], why: "Low temperature = predictable answers." },
        { q: "A chatbot must answer from your university handbook. Use…", options: ["RAG", "A bigger temperature", "Fewer tokens", "A CNN"], why: "Retrieve the right pages, then let the model answer from them." },
        { q: "In RAG, a reranker…", options: ["Splits documents into chunks", "Reorders the found chunks so the best come first", "Trains the language model", "Stores the embeddings"], why: "Fast search finds many likely chunks; the reranker reads them and keeps the most useful." },
        { q: "LoRA is a way to…", options: ["Search vectors", "Store prompts", "Fine-tune cheaply with small add-on weights", "Count tokens"], why: "It trains small extra matrices instead of every weight." },
        { q: "How many rights should an MCP server get?", options: ["Admin rights, to be safe", "The fewest it needs", "Access to every account", "Whatever it asks for"], why: "Least privilege limits the damage if a server or a tool result is malicious." },
        { q: "You change the chunk size. How do you know the answers improved?", options: ["Guess", "Ask the model if it feels better", "Run your evals again", "Use a bigger GPU"], why: "Evals measure answers on fixed questions, so you can compare before and after." },
        { q: "Hidden text in a document telling the model to leak data is…", options: ["Hallucination", "Prompt injection", "Quantisation", "Overfitting"], why: "Guardrails and careful tool permissions defend against it." },
        { q: "The steps are always the same: summarise, check, translate. Best choice…", options: ["Ten agents", "A bigger context window", "A higher temperature", "A fixed workflow"], why: "When you know the steps, a workflow is cheaper and easier to test than an agent." },
      ],
    },
    mlops: {
      character: { name: "The Launcher", says: "A model in a notebook helps nobody. I put it into production and keep it healthy." },
      recap: [
        "ML is a loop: data → train → evaluate → deploy → monitor.",
        "Track every experiment and make it reproducible.",
        "A feature store gives training and serving the same values.",
        "A registry versions models; serving puts them behind an API.",
        "Predict in batches on a schedule, or online for each request.",
        "Watch for drift, and deploy a new model only if it beats the old one.",
      ],
      quiz: [
        { q: "MLflow and Weights & Biases are used for…", options: ["Experiment tracking", "Front-end design", "DNS", "Password hashing"], why: "They record settings, data versions and scores." },
        { q: "Why fix random seeds and pin library versions?", options: ["Faster GPUs", "Smaller models", "Better UI", "Reproducible results"], why: "Anyone can re-run training and get the same model." },
        { q: "Training and the live fraud API both read \"orders in the last 7 days\" from one place. That place is a…", options: ["Model registry", "CDN", "Feature store", "Vector database"], why: "It computes each feature once for training and serving." },
        { q: "Scoring every shop's demand once a night is…", options: ["Online inference", "Batch inference", "Fine-tuning", "Streaming"], why: "Many predictions on a schedule." },
        { q: "Your fraud model gets worse as shopping habits change. That's…", options: ["Overfitting", "Leakage", "Drift", "Quantisation"], why: "The world moved away from the training data." },
      ],
    },
    "responsible-ai": {
      character: { name: "The Conscience", says: "Just because we can build it doesn't mean it's fair or safe. I make sure AI helps everyone." },
      recap: [
        "Check model errors for every group, not just the average.",
        "Collect less data; protect what you keep.",
        "Explain predictions so people can trust and challenge them.",
        "Keep a human in the loop for important decisions.",
        "Test how a feature could be misused, and build limits in.",
      ],
      quiz: [
        { q: "A loan model is accurate overall but often wrong for one district. This is…", options: ["Drift", "A fairness problem", "Overfitting", "A token limit"], why: "Average accuracy hides group-level harm." },
        { q: "The safest default for personal data is…", options: ["Collect only what you need", "Collect everything", "Share it with every tool", "Store it in prompts"], why: "Less data = less to leak or misuse." },
        { q: "SHAP values help with…", options: ["Speed", "Storage", "Explaining which inputs drove a prediction", "Tokenising"], why: "They show each feature's push up or down." },
        { q: "Flagged transactions are checked by a person before action. That's…", options: ["Batch inference", "Quantisation", "Fine-tuning", "Human in the loop"], why: "AI suggests; a human decides." },
      ],
    },
  },
  topics: {
    // Math
    statistics: {
      example: "Average salary in a company with one billionaire CEO is misleading; the median tells the real story.",
      use: ["You first open a dataset", "One extreme value drags the mean; check the median too"],
      table: { head: ["Marks: 45, 50, 52, 55, 98", "Value"], rows: [["Mean", "60"], ["Median", "52"], ["Standard deviation", "≈ 19"]] },
    },
    probability: {
      use: ["Reading a model's output scores", "A score of 0.9 still means it is sometimes wrong"],
      table: { head: ["Event", "Probability"], rows: [["Coin lands heads", "0.5"], ["Rain tomorrow", "0.7"], ["Email is spam", "0.92"]] },
    },
    distributions: {
      example: "Most adult heights fall within 10 cm of the average; a 2-metre person is rare.",
      use: ["Checking your data's shape before choosing a method", "Not all data is a bell: incomes have a long tail of a few very high values"],
    },
    "vectors-matrices": {
      use: ["Turning any data into model input", "Shapes must line up: in x @ W, a 3-number x needs W with 3 rows"],
      table: { head: ["House", "Rooms", "Size (m²)", "Age"], rows: [["A", "3", "120", "10"], ["B", "4", "160", "2"]] },
    },
    "derivatives-gradients": {
      use: ["Seeing how a model learns from its errors", "A gradient shows only the nearby slope, not the lowest point overall"],
    },
    bayes: {
      use: ["New evidence should change your guess", "Forgetting how common something was to begin with"],
      labels: ["Before: 30% rain", "Hear thunder", "After: 80% rain"],
    },

    // Data
    "data-stack": {
      example: "Load 10,000 shop orders with pandas, find the average amount per city, and plot it with matplotlib.",
      use: ["Starting any ML or data project", "pandas loads the whole file into memory; huge files can crash it"],
      table: { head: ["Tool", "Job"], rows: [["NumPy", "Fast maths on arrays"], ["pandas", "Tables: load, filter, group"], ["matplotlib", "Charts"]] },
    },
    eda: {
      use: ["You get a new dataset", "Skipping it: models train happily on broken data and fail quietly"],
      labels: ["Load", "Describe", "Plot", "Spot problems"],
    },
    "data-cleaning": {
      example: "Weight recorded as \"1,200g\", \"1200\" and blank: make them all numbers and fill the blank with the median.",
      use: ["Every real dataset, before training", "Deleting every row with a blank can throw away most of your data"],
      table: { head: ["Before", "After"], rows: [["\"1,200g\"", "1200"], ["(blank)", "1150 (median)"], ["Kandy / kandy", "Kandy"]] },
    },
    "encoding-scaling": {
      example: "City names become 0/1 columns; age (18–90) and salary (in rupees) are scaled so salary doesn't dominate.",
      use: ["Before most models", "Label encoding invents an order: Galle is not \"more\" than Kandy"],
      table: { head: ["City", "is_Kandy", "is_Galle"], rows: [["Kandy", "1", "0"], ["Galle", "0", "1"]] },
    },
    "feature-engineering": {
      use: ["Raw columns don't tell the story", "A feature that uses future information looks great but fails live"],
      labels: ["Raw date", "Day of week", "Is holiday", "Better prediction"],
    },
    "train-val-test": {
      example: "10,000 rows: 7,000 to train, 1,500 to tune, 1,500 locked away for the final score.",
      use: ["You train any model", "Checking the test score more than once makes it too kind"],
      labels: ["Train 70%", "Validation 15%", "Test 15%"],
    },
    "data-leakage": {
      use: ["Scores look too good to be true", "A feature that predicts almost perfectly is a warning sign"],
    },
    "class-imbalance": {
      use: ["The case you care about is rare: fraud, disease, defects", "Accuracy looks great while every rare case is missed"],
      table: { head: ["Model", "Accuracy", "Frauds caught"], rows: [["\"Never fraud\"", "99.9%", "0"], ["Real model", "97%", "85%"]] },
    },

    // Classic ML
    "ml-types": {
      example: "Spam filter (supervised), customer groups (unsupervised), a robot learning to walk (reinforcement).",
      use: ["Supervised if you have the answers; unsupervised if you don't", "Reinforcement learning needs huge numbers of tries; rarely the first choice"],
    },
    "classification-regression": {
      example: "Whether a customer returns is classification; how much they will spend is regression.",
      use: ["Deciding what to predict: a label or a number", "Codes like branch 1, 2, 3 are labels, not amounts"],
    },
    "linear-regression": {
      example: "Predicting a flat's rent from its size: every extra 10 m² adds about Rs. 5,000.",
      use: ["You need a first, explainable model for a number", "Curves and extreme values throw the line off"],
    },
    "logistic-regression": {
      example: "Will this customer cancel? The model says 0.81, so flag them for a call.",
      use: ["Yes/no problems that need a simple, explainable model", "It gives a score; the 0.5 cut-off is not always right"],
    },
    "decision-trees": {
      use: ["Decisions must be explained in plain rules", "A deep tree memorises the data; limit its depth"],
      labels: ["3+ visits?", "Big basket?", "Saw an ad?", "Buys", "Waits", "Browses", "Leaves"],
    },
    knn: {
      example: "Recommend a movie because the 5 users most similar to you loved it.",
      use: ["Small datasets and simple look-alike searches", "Slow on big data; unscaled features let one column dominate the distance"],
    },
    "naive-bayes": {
      example: "An email full of \"winner\", \"free\" and \"claim now\" gets a high spam probability in a few microseconds.",
      use: ["Short text like emails needs a fast first model", "Its probabilities are overconfident; trust the ranking, not the number"],
      table: { head: ["Word", "Mostly in"], rows: [["\"winner\"", "Spam"], ["\"meeting\"", "Normal mail"]] },
    },
    "random-forest": {
      example: "Spotting a fraud payment with 200 trees voting.",
      use: ["You want a strong default for tables", "Hundreds of trees make the model big and slower to answer"],
      labels: ["Random sample 1, 2, 3…", "One tree each", "Trees vote", "Final answer"],
    },
    "bagging-boosting": {
      example: "Random Forest is bagging; XGBoost and LightGBM are boosting.",
      use: ["You want steady results (bagging) or top accuracy on tables (boosting)", "Boosting can learn noise; stop adding models when validation stops improving"],
    },
    xgboost: {
      use: ["Tables of business data where accuracy matters", "Many settings to tune; start from the defaults and change one at a time"],
      labels: ["Tree 1 predicts", "Tree 2 fixes errors", "Tree 3 fixes more", "Sum = strong model"],
    },
    ensembles: {
      example: "Combining a Random Forest and XGBoost by averaging their probabilities.",
      use: ["Your models make different mistakes", "Similar models add little and make predictions slower"],
    },
    svm: {
      example: "Telling sports news from politics news by word counts, trained on 2,000 labelled articles.",
      use: ["Small to medium datasets with many columns, like text", "Slow on large data, and features must be scaled first"],
    },
    kmeans: {
      use: ["Grouping customers, places or products without labels", "You must pick k, and unscaled features distort the groups"],
    },
    pca: {
      use: ["Many features need plotting or faster training", "The new features have no plain meaning, so they are hard to explain"],
    },
    "anomaly-detection": {
      use: ["Fraud, intrusions or faulty sensors", "Not every odd point is bad; a person should check the flags"],
    },
    "generative-discriminative": {
      example: "A spam classifier is discriminative; an image generator that paints new pictures is generative.",
      use: ["Discriminative to label things; generative to create new content", "Generated content can look convincing and still be false"],
    },

    // Evaluation
    baseline: {
      example: "House prices: always guessing the average is off by Rs. 2 M. Your model must clearly beat that.",
      use: ["Before every new model", "A tiny win over the baseline may not be worth the extra cost"],
    },
    overfitting: {
      example: "A model memorises 500 photos perfectly but fails on a new phone's photos.",
      use: ["Comparing training and validation scores", "A high training score alone proves nothing"],
    },
    "bias-variance": {
      example: "A straight line through curved data has high bias; a wiggly line through every point has high variance.",
      use: ["Diagnosing why a model is bad", "More data helps high variance, not high bias"],
    },
    "cross-validation": {
      example: "With only 800 rows, 5-fold cross-validation gives a much fairer score than one split.",
      use: ["Small datasets, or comparing models fairly", "Five folds means five training runs: five times the time"],
      table: { head: ["Round", "Test fold", "Score"], rows: [["1", "Part 1", "0.84"], ["2", "Part 2", "0.81"], ["3", "Part 3", "0.86"], ["Average", "All", "0.84"]] },
    },
    "confusion-matrix": {
      example: "A disease test with many false negatives sends sick people home, which is the worst kind of error here.",
      use: ["Checking any classifier", "Accuracy alone hides which kind of mistake the model makes"],
    },
    "precision-recall": {
      example: "Spam filter: high precision (don't hide real mail). Cancer screening: high recall (don't miss cases).",
      use: ["Classes are rare, or false alarms and misses cost differently", "Raising precision usually lowers recall; decide which matters more"],
      table: { head: ["Case", "Care most about"], rows: [["Spam filter", "Precision"], ["Disease screening", "Recall"], ["Balanced need", "F1"]] },
    },
    "roc-pr-auc": {
      example: "For fraud (0.1% positives), PR-AUC shows the real difficulty; ROC-AUC can look great anyway.",
      use: ["Comparing classifiers before choosing a threshold", "A high AUC does not pick the threshold for you"],
    },
    "regression-metrics": {
      example: "Predicting flat rent: MAE of Rs. 3,000 means you're off by Rs. 3,000 on average.",
      use: ["Scoring any number prediction", "MAE can hide a few huge misses; check RMSE too"],
      table: { head: ["Metric", "Read it as"], rows: [["MAE = 120", "Off by 120 on average"], ["RMSE = 180", "Big misses are pulling it up"], ["R² = 0.82", "Explains 82% of the variation"]] },
    },
    regularization: {
      example: "Adding L2 to a model that overfits brings validation accuracy up from 72% to 80%.",
      use: ["The model overfits", "Too strong a penalty makes it underfit"],
    },
    "hyperparameter-tuning": {
      example: "Trying tree depths 3–10 and 100–1,000 trees to find the best XGBoost settings.",
      use: ["You already have a working baseline", "Tuning on the test set makes the final score a lie"],
    },

    // Deep learning
    "neural-network": {
      example: "A digit reader: 784 pixel values in, two hidden layers, then 10 outputs, one per digit.",
      use: ["Images, sound, text, or complex patterns with lots of data", "On small tables, trees usually win with far less effort"],
      labels: ["Input layer", "Hidden layer 1", "Hidden layer 2", "Output"],
    },
    activation: {
      example: "Hidden layers use ReLU; the last layer of a 10-class digit classifier uses softmax.",
      use: ["Building any network: ReLU inside, sigmoid or softmax at the output", "Without activations, many layers act like one straight line"],
    },
    loss: {
      example: "Predicting house prices: MSE. Predicting cat vs dog: cross-entropy.",
      use: ["Setting up training: MSE for numbers, cross-entropy for classes", "A falling training loss can still mean overfitting; watch validation loss"],
    },
    "gradient-descent": {
      example: "Each step nudges the weights a little; after thousands of steps the error is small.",
      use: ["Training almost every model", "Too big a step (the learning rate) jumps past the best point; too small crawls"],
    },
    backprop: {
      example: "The model guesses \"dog\" for a cat; backprop works out which weights pushed it there.",
      use: ["Inside every neural network training step", "Writing it by hand is error-prone; let loss.backward() do it"],
      labels: ["Prediction", "Error", "Backward through layers", "Each weight's blame"],
    },
    "pytorch-loop": {
      example: "These six lines run thousands of times while a model learns.",
      use: ["Training any PyTorch model", "Forgetting optimizer.zero_grad() piles up old gradients"],
      labels: ["Predict", "Measure loss", "Backward", "Update weights"],
    },
    "batch-epoch-lr": {
      example: "10,000 images, batch size 100 → 100 steps per epoch; train for 20 epochs.",
      use: ["Every training run; the learning rate matters most", "A bigger batch often needs a bigger learning rate"],
    },
    optimizers: {
      example: "Start with Adam at learning rate 0.001; try SGD with momentum later for the final few percent.",
      use: ["Adam as the default; SGD when you have time to tune", "Switching optimiser usually needs a new learning rate"],
    },
    "dropout-batchnorm": {
      example: "Adding dropout 0.3 stops a model from memorising a small dataset, and batch norm makes its training steadier.",
      use: ["Deep networks that overfit or train unsteadily", "Call model.eval() before testing, or dropout stays on"],
    },
    "vanishing-gradients": {
      use: ["Very deep networks stop learning", "Sigmoid in hidden layers makes it worse; use ReLU"],
    },
    cnn: {
      use: ["Images: classification, detection, scans", "Training from zero needs many labelled images"],
      labels: ["Image", "Edges", "Shapes", "Object: cat"],
    },
    "rnn-lstm": {
      use: ["Small sequence or time-series problems", "Slow on long sequences: they read one step at a time"],
      labels: ["Word 1", "Word 2 + memory", "Word 3 + memory", "Meaning"],
    },
    "attention-transformer": {
      use: ["Text, translation, chat, and now images and audio", "Cost grows fast as the text gets longer"],
      labels: ["Words in", "Each word looks at all others", "Weighted meaning", "Next word out"],
    },
    architectures: {
      example: "Spot damaged parcels in photos: CNN. Translate English to Tamil: Transformer.",
      use: ["Matching the architecture to the data type", "Transformers need lots of data; a CNN can win on a small image set"],
    },
    "encoder-decoder": {
      example: "Sorting support tickets by topic: encoder. A chatbot: decoder. English→Sinhala translation: encoder-decoder.",
      use: ["You need to understand text (encoder) or write it (decoder)", "A chat model is a slow, costly way to just sort text"],
    },
    autoencoders: {
      use: ["Finding unusual data without labels, or removing noise", "It can rebuild some odd data well too; set the error limit on real cases"],
      labels: ["Input", "Squeeze to small code", "Rebuild", "Big error = unusual"],
    },
    "transfer-learning": {
      use: ["Small datasets, little time or little money", "A model trained on very different data may not transfer well"],
      labels: ["Model trained on millions of images", "Replace last layer", "Train on your 500 photos", "Your model"],
    },
    "pytorch-tensorflow": {
      example: "Most new research code and job ads use PyTorch; many older production systems use TensorFlow.",
      use: ["Choosing a library: learn PyTorch first", "Old tutorials use old versions; check the version before copying code"],
    },
    "gpu-training": {
      use: ["Deep learning of any size; free Colab or Kaggle GPUs to start", "A slow data loader leaves the GPU idle"],
    },

    // LLM
    tokens: {
      use: ["Estimating cost and length limits", "Sinhala and Tamil need more tokens than English, so they cost more"],
      labels: ["\"unbelievable\"", "un", "believ", "able"],
    },
    embeddings: {
      use: ["Search by meaning, recommendations or grouping text", "Compare only embeddings made by the same model"],
    },
    "context-window": {
      example: "A 300-page PDF may not fit, so you send only the pages that matter.",
      use: ["Long documents and long chats", "Facts buried in the middle of a very long prompt are often missed"],
    },
    temperature: {
      use: ["Low for facts, code and data extraction; higher for ideas", "Temperature 0 is more repeatable, not more correct"],
      table: { head: ["Temperature", "Gives"], rows: [["0 – 0.3", "Predictable: code, facts"], ["0.7", "Balanced: chat"], ["1.0+", "Creative: brainstorming"]] },
    },
    prompting: {
      example: "\"Summarise this\" is weak; \"Summarise for a busy customer in 3 bullet points, in simple Sinhala\" is strong.",
      use: ["Always first: it is the cheapest improvement", "A very long prompt can bury the key instruction; put it first or last"],
    },
    "structured-output": {
      example: "Extract name, date and amount from receipts as JSON and save them straight to a database.",
      use: ["Your code reads the answer: extraction, sorting, forms", "Still validate the JSON; models can skip or invent fields"],
    },
    "llm-api": {
      use: ["Adding AI to any app", "An API key in frontend code gets stolen; keep it on the server"],
      labels: ["Your server", "LLM API", "Reply", "Show to user"],
    },
    hallucination: {
      use: ["Any LLM feature: expect it", "Confident text is not proof; check facts and cite sources"],
    },
    "vector-db": {
      use: ["Search by meaning over many documents", "A new database adds cost; pgvector may be enough if you use PostgreSQL"],
    },
    rag: {
      use: ["Answers must come from your own or recent documents", "Bad search means bad answers; check what was found"],
      labels: ["Question", "Search your documents", "Top pages + question to LLM", "Answer with sources"],
    },
    "prompt-rag-finetune": {
      example: "A support bot: start with a good prompt, add RAG for your help articles, fine-tune only if the tone is still wrong.",
      use: ["Making a model fit your task: try them in this order", "Fine-tuning does not reliably add facts; use RAG for knowledge"],
      table: { head: ["Method (cost)", "Adds"], rows: [["Prompting (low)", "Instructions"], ["RAG (medium)", "Your knowledge"], ["Fine-tuning (high)", "Style or skill"]] },
    },
    "fine-tuning": {
      example: "Fine-tune a small open model with LoRA on 2,000 examples of your company's support replies.",
      use: ["You need a consistent style or format; LoRA or QLoRA if GPU memory is short", "Messy examples teach bad habits; a few hundred clean ones beat thousands of poor ones"],
    },
    agents: {
      use: ["Multi-step tasks that need tools", "Every loop costs time and money, and mistakes add up; cap the steps"],
      labels: ["Think", "Pick a tool", "Use it", "Check the result"],
    },
    mcp: {
      use: ["Connecting assistants to your data and tools", "Too many tools confuse the model; connect only what it needs"],
      labels: ["AI assistant", "MCP", "Database / Files / Calendar"],
    },
    evals: {
      use: ["Before changing prompts or models", "A few hand-picked questions miss real failures; use real user questions"],
      table: { head: ["Question", "Expected"], rows: [["Opening hours?", "9 am to 6 pm"], ["Return a sale item?", "Within 14 days"], ["Off-topic joke", "Polite refusal"]] },
    },
    guardrails: {
      use: ["Public AI features, and agents with real tools", "Filters can be tricked; also limit what the AI is allowed to do"],
      labels: ["User input", "Input check", "LLM", "Output check", "User"],
    },
    "open-closed": {
      example: "A startup prototype uses a closed API; a hospital keeping data on-site runs an open-weight model.",
      use: ["Closed for top quality and a fast start; open for privacy and control", "Open weights still need GPUs and people to run them"],
    },
    "cost-latency": {
      use: ["Every production AI feature", "The whole chat history is sent again each turn, so cost grows quietly"],
      table: { head: ["Trick", "Saves"], rows: [["Smaller model for easy steps", "Money"], ["Cache repeated prompts", "Money + time"], ["Stream the answer", "Perceived wait"]] },
    },
    multimodal: {
      use: ["Photos, PDFs, screenshots or voice", "Images use many tokens; shrink them first"],
    },
    quantization: {
      example: "A 16 GB model shrinks to about 4 GB in 4-bit and runs on a gaming laptop.",
      use: ["Running models on smaller, cheaper hardware", "Very low bits (2 or 3) can hurt quality badly; test it"],
      table: { head: ["Bits", "Size", "Quality"], rows: [["16-bit", "16 GB", "Best"], ["8-bit", "8 GB", "Nearly the same"], ["4-bit", "4 GB", "Small drop"]] },
    },
    "kv-cache": {
      example: "Why the second word of a reply appears much faster than the time it takes to read your whole prompt.",
      use: ["Understanding LLM speed and memory", "Long chats fill GPU memory, so servers limit them"],
    },

    // MLOps
    "ml-lifecycle": {
      example: "A demand model is retrained every month as new sales data arrives.",
      use: ["Planning any ML project", "Launch is not the end; models decay without monitoring"],
      labels: ["Data", "Train", "Evaluate", "Deploy", "Monitor"],
    },
    "model-serving": {
      example: "A FastAPI endpoint /predict returns a flat's expected rent in 50 ms.",
      use: ["Any app that needs predictions", "Loading the model on every request is slow; load it once at startup"],
      labels: ["App sends input", "API loads features", "Model predicts", "Answer returned"],
    },
    "batch-online": {
      example: "Nightly demand forecasts for every shop: batch. Fraud check during a card payment: online.",
      use: ["Batch for many predictions on a schedule; online for one right now", "Online needs fast inputs; one slow lookup slows every answer"],
    },
    "experiment-tracking": {
      use: ["Every training run, especially in a team", "Without the data version, the best run can't be rebuilt"],
      table: { head: ["Run", "Model", "Depth", "F1"], rows: [["#1", "RF", "8", "0.81"], ["#2", "XGB", "6", "0.86"], ["#3", "XGB", "10", "0.84"]] },
    },
    reproducibility: {
      example: "Six months later, an auditor asks how the model was made, and you re-run it exactly.",
      use: ["Research, audits and \"it worked last week\" bugs", "GPUs can still give tiny differences between runs"],
    },
    "model-registry": {
      example: "v12 is in production, v13 is in staging; one click rolls back to v12 if v13 misbehaves.",
      use: ["More than one model version, or a team sharing models", "Old versions pile up and cost storage; archive the ones nobody uses"],
      labels: ["Trained model", "Registry v13", "Staging", "Production"],
    },
    drift: {
      example: "After a new payment app launches, customers behave differently and the fraud model's precision drops.",
      use: ["Watching any model after launch", "True labels often arrive late; watch input changes as an early warning"],
    },
    "ml-ci-cd": {
      example: "A new model must beat the current one on the same validation data before it is deployed.",
      use: ["Models retrained often or shipped weekly", "Auto-deploy needs a fair check; leaked data in it ships bad models"],
      labels: ["New data", "Retrain", "Auto-evaluate", "Deploy if better"],
    },

    // Responsible AI
    "bias-fairness": {
      use: ["Any model that affects people: loans, hiring, health", "Removing the gender column is not enough; other columns can stand in for it"],
      table: { head: ["Group", "Error rate"], rows: [["District A", "4%"], ["District B", "5%"], ["District C", "19% ⚠"]] },
    },
    "ai-privacy": {
      example: "Removing names and phone numbers from chat logs before using them to improve a model.",
      use: ["Personal, health or money data, or before sending data to an AI tool", "Pasted text may be kept or used for training; check the tool's terms"],
    },
    explainability: {
      use: ["Decisions people may challenge, or surprising predictions", "Explanations show links, not causes"],
      table: { head: ["Input", "Push on \"Will buy\""], rows: [["5 visits", "+ strong"], ["Item in basket", "+ medium"], ["Away 90 days", "− small"]] },
    },
    "human-in-loop": {
      use: ["High-stakes decisions and early versions", "People start rubber-stamping; show the model's reasons and doubts"],
      labels: ["Model flags", "Person reviews", "Decision", "Feedback improves model"],
    },
    "ai-safety": {
      example: "Before launch, a team tries to make its chatbot give harmful advice, and adds a limit for each trick that works.",
      use: ["AI with real tools or public users", "Users will try what you never planned; test misuse before launch"],
    },
  },
};
