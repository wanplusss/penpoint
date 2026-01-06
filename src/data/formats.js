export const formatData = [
    {
        id: 'email',
        title: 'Part 1: Email / Short Message',
        tone: 'Informal / Semi-formal',
        structure: [
            "Greeting (Hi [Name], / Dear [Name],)",
            "Opening (Great to hear from you / Thanks for your email...)",
            "Answer Q1 (Respond directly to the first prompt)",
            "Answer Q2 (Respond to the second prompt)",
            "Answer Q3 (Respond to the third prompt/Give advice)",
            "Closing (Hope this helps / Bye for now)",
            "Sign-off (Your friend, [Name])"
        ],
        tips: ["Keep it under 80 words if possible (exam limit is suggestive, but stay concise).", "Use contractions (I'm, It's).", "Sound enthusiastic!"]
    },
    {
        id: 'guided',
        title: 'Part 2: Guided Writing (Essay)',
        tone: 'Formal / Neutral',
        structure: [
            "Introduction: Hook + Thesis statement.",
            "Body Paragraph 1: Point 1 + Elaboration + Example.",
            "Body Paragraph 2: Point 2 + Elaboration + Example.",
            "Body Paragraph 3: Point 3 + Elaboration + Example.",
            "Conclusion: Summary + Final thought."
        ],
        tips: ["Use all the notes provided in the question.", "Elaborate heavily on your own ideas.", "Use varied linkers."]
    },
    {
        id: 'article',
        title: 'Part 3: Article',
        tone: 'Semi-formal / Engaging',
        structure: [
            "Catchy Title (Make it interesting!)",
            "Byline (By: [Your Name])",
            "Introduction: Rhetorical question or interesting fact to hook reader.",
            "Body: Discuss the topic engagingly. Use 'we' or 'you' to connect.",
            "Conclusion: Wrap up and give a recommendation or call to action."
        ],
        tips: ["Interact with the reader ('Have you ever wondered...?').", "Keep paragraphs balanced."]
    },
    {
        id: 'report',
        title: 'Part 3: Report',
        tone: 'Strictly Formal',
        structure: [
            "To: [Recipient Name/Title]",
            "From: [Your Name]",
            "Subject: [Topic]",
            "Introduction: 'The purpose of this report is to...'",
            "Headings for each point (e.g., 'Current Situation', 'Problems', 'Suggestions')",
            "Conclusion: 'It is hoped that these suggestions will be considered.'"
        ],
        tips: ["No contractions.", "Use passive voice where possible.", "Be objective and factual."]
    },
    {
        id: 'review',
        title: 'Part 3: Review',
        tone: 'Personal but critical',
        structure: [
            "Title (e.g., 'A Night to Remember: Restaurant Review')",
            "Intro: What are you reviewing? (Movie, book, place).",
            "Body 1: Description (Plot, setting, menu).",
            "Body 2: What was good? (Pros).",
            "Body 3: What was bad? (Cons).",
            "Conclusion: Verdict + Rating (Would you recommend it?)."
        ],
        tips: ["Use strong adjectives.", "Be honest but balanced."]
    }
];
