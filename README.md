# Doctors AI - IELTS Test Platform

A premium AI-powered IELTS/Speaking test preparation platform with a modern, white-themed UI.

## Pages

### 1. Test Selection (`index.html`)
- **Navigation**: Logo, menu (Home, Tests, Speaking AI, Dashboard), profile avatar
- **Hero**: "Choose Your Test Mode" with subtitle
- **Filters**: All | Reading | Listening | Speaking | Grammar tabs
- **Search**: "Search tests…" input
- **Test Cards**: 8 selectable test types with hover/click animations

### 2. Test Interface (`test-interface.html`)
- **Top Bar**: Test name, progress bar, countdown timer, exit button
- **Question Panel**: Question number nav, question text, media placeholder
- **Answer Panel**: Dynamic UI based on test type (MCQ, True/False, Fill blanks, etc.)
- **Bottom Controls**: Previous, Next, Submit Test
- **Submit Modal**: Confirmation before submitting

## Test Types

| Test | Description |
|------|-------------|
| Full Test | Complete IELTS simulation |
| Quick 2-Click Test | Fast mini exam |
| True / False | Accuracy practice |
| Multiple Choice | MCQ training |
| Matching | Drag & drop connect |
| Fill in the Blanks | Grammar focus |
| Listening Test | Audio-based exam |
| Speaking Test | AI speaking evaluation |

## Usage

1. Open `index.html` in a browser
2. Use filter tabs and search to find tests
3. Click a test card to start
4. Answer questions and use Previous/Next to navigate
5. Click Submit Test when done (confirmation modal appears)

## Structure

```
/
├── index.html          # Test selection page
├── test-interface.html # Test interface (after selecting a test)
├── css/
│   └── styles.css     # All styles
├── js/
│   ├── app.js         # Test selection logic
│   └── test-interface.js  # Test interface logic
└── README.md
```

## Design

- **Theme**: White + soft blue gradients
- **Fonts**: Inter, Plus Jakarta Sans
- **Corners**: 16–24px rounded
- **Animations**: Card hover lift, ripple on click, progress bar, question fade-in
