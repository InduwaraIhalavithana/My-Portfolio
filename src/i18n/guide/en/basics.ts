import type { TrackText } from "../types";

// Missing basics of full-stack and AI engineering, placed inside the decks they belong to (no deck of their own).
export const basicsText: TrackText = {
  sections: {},
  topics: {
    // Programming
    regex: {
      title: "Regular expressions",
      line: "A short pattern that finds or checks text, such as \"one or more digits\" or \"looks like an email\".",
      analogy: "A stencil: whatever fits the shape is a match.",
      example: "Check that a phone number has exactly 10 digits, or find every date in a long log file.",
      use: ["Checking simple formats and searching text", "Not for HTML or full email checks; use a library"],
      table: {
        head: ["Pattern", "Means"],
        rows: [
          ["\\d", "One digit"],
          ["+", "One or more of the thing before"],
          ["{10}", "Exactly 10 times"],
          ["^ … $", "Start … end of the text"],
          ["[a-z]", "One letter from a to z"],
        ],
      },
    },

    // Frontend
    "css-box-model": {
      title: "CSS box model & cascade",
      line: "Every element is a box of content, padding, border and margin. When rules clash, the more specific one wins.",
      analogy: "A framed photo: the picture, the white mount, the frame, then space on the wall.",
      example: "A button looks 20 px wider than planned because of its padding. box-sizing: border-box keeps the width you wrote.",
      compare: [
        "Content, padding, border, margin: from the inside out.",
        "An id beats a class, and a class beats a tag. When they are equal, the later rule wins.",
      ],
      use: ["Fixing anything that is the wrong size or in the wrong place", "Use classes, and avoid !important"],
      labels: ["Content", "Padding", "Border", "Margin"],
    },
    "async-event-loop": {
      title: "Promises, async/await & the event loop",
      line: "JavaScript runs one thing at a time. Slow work like fetch returns a promise, and the code goes on while it waits.",
      analogy: "Ordering at a food court: you get a buzzer (the promise) and sit down; it buzzes when the food is ready.",
      example: "The page loads orders with fetch. The log line prints first, and the orders appear when the server answers.",
      use: ["Every call to an API or a file", "Always handle the error case too"],
      labels: ["Call fetch", "Promise: waiting", "Other code runs", "Answer arrives", "await continues"],
    },

    // Backend
    "data-formats": {
      title: "JSON vs YAML vs CSV vs XML",
      line: "Plain-text ways to write data down so another program can read it.",
      analogy: "Different forms for the same facts: a letter, a checklist, a spreadsheet, a legal document.",
      example: "The API sends orders as JSON, the CI file is YAML, the monthly report is CSV, and an old bank system still wants XML.",
      compare: [
        "Objects and lists with braces. The language of web APIs.",
        "Like JSON but written with indents, for people to edit. Config and CI files.",
        "Rows and columns with commas. Opens in Excel; good for tables.",
        "Tags like HTML. Long, but strict; found in older business systems.",
      ],
      use: ["JSON for APIs, YAML for config, CSV for tables", "Check incoming data; never trust its shape"],
    },

    // Databases
    "sql-group-by": {
      title: "GROUP BY & aggregates",
      line: "Put rows into groups and get one summary per group: count, sum, average, smallest, largest.",
      analogy: "Sorting receipts into one pile per customer, then adding up each pile.",
      example: "How many orders did each customer place, and how much did they spend? Show only those above Rs. 5,000.",
      use: ["Reports and dashboards", "WHERE filters rows before grouping; HAVING filters groups after"],
      table: {
        head: ["user_id", "orders", "spent"],
        rows: [
          ["12", "8", "21,400"],
          ["7", "5", "9,800"],
          ["31", "3", "6,250"],
        ],
      },
    },

    // DevOps
    "backups-recovery": {
      title: "Backups & restore",
      line: "Copies of your data kept somewhere else, and a tested way to bring them back after a mistake or a failure.",
      analogy: "A spare house key with a neighbour; it only helps if it really opens the door.",
      example: "A wrong command deletes a table. The team restores last night's backup to a new database and copies the table back.",
      use: ["Every database and every folder of uploaded files", "Practise a restore; an untested backup may not work"],
      labels: ["Automatic backup", "Kept in another place", "Practise a restore", "Write down the steps"],
    },

    // Classic ML
    "bag-of-words-tfidf": {
      title: "Bag of words & TF-IDF",
      line: "Turn text into numbers by counting words, giving more weight to words that are rare across all documents.",
      analogy: "Judging a book by its unusual words: \"dragon\" says more than \"the\".",
      example: "A spam filter counts words like \"prize\" and \"free\", and a simple model learns which counts mean spam.",
      compare: [
        "How many times each word appears. Word order is lost.",
        "Word count × how rare the word is everywhere else, so common words count less.",
      ],
      use: ["Fast text baselines before deep learning", "Search and small classifiers"],
    },
    "recommender-systems": {
      title: "Recommender systems",
      line: "Suggest items a person is likely to want, from what they liked and what similar people liked.",
      analogy: "A shopkeeper who knows you: \"You liked this tea, people like you also buy this one.\"",
      example: "A video site shows the next video. A shop shows \"often bought together\" items.",
      compare: [
        "Recommend items similar to ones you liked, using their features.",
        "Recommend what people with similar taste liked; it needs many users.",
      ],
      use: ["Shops, music, videos and news", "Start simple: most popular items, then improve"],
    },

    // Deep learning
    "cv-tasks": {
      title: "Classification vs detection vs segmentation",
      line: "Three questions you can ask about an image: what is it, where is each thing, and which exact pixels are it.",
      analogy: "Naming the fruit in a bowl, pointing to each fruit, then colouring each fruit's outline.",
      example: "A farm app says \"leaf disease\", draws a box round each spot, then colours the sick area to measure it.",
      compare: [
        "One label for the whole image.",
        "A box and a label for every object. YOLO.",
        "A label for every pixel, giving exact shapes.",
      ],
      use: ["Pick the simplest task that answers the question", "Start from a pretrained model"],
    },
    "gans-diffusion": {
      title: "GANs & diffusion models",
      line: "Networks that create new images. GANs use two networks that compete; diffusion models remove noise step by step.",
      analogy: "GAN: a forger and a detective improving each other. Diffusion: a sculptor slowly revealing a statue from rough stone.",
      example: "Today's text-to-image tools are mostly diffusion models: they start from random noise and clean it into a picture.",
      compare: [
        "A generator makes fakes and a discriminator spots them. Fast, but hard to train.",
        "Learns to remove noise. Slower, but steadier and higher quality.",
      ],
      use: ["Images, audio and video generation", "Creating extra training data"],
    },

    // LLMs
    "chunking-reranking": {
      title: "Chunking & reranking for RAG",
      line: "Split documents into small pieces, find the likely ones fast, then let a better model reorder them.",
      analogy: "Tearing a book into index cards, pulling twenty likely cards, then reading them to keep the best five.",
      example: "A handbook is split into 500-word pieces. Search returns 20; a reranker keeps the 5 that answer the question.",
      use: ["Any RAG system with long documents", "Measure answers with evals when you change chunk size"],
      labels: ["Split into chunks", "Embed + store", "Find the top 20", "Rerank to top 5", "Send to the model"],
    },
  },
};
