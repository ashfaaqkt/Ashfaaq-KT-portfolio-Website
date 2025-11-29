const cards = document.querySelectorAll(".card");
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.25 }
);

cards.forEach(card => {
  observer.observe(card);
  card.addEventListener("pointermove", evt => {
    const bounds = card.getBoundingClientRect();
    const x = ((evt.clientX - bounds.left) / bounds.width - 0.5) * 10;
    const y = ((evt.clientY - bounds.top) / bounds.height - 0.5) * 10;
    card.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
  });
  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

const navLinks = document.querySelectorAll(".nav-links a");
const navContainer = document.querySelector(".nav-links");
const navToggle = document.querySelector(".nav-toggle");
const sections = Array.from(navLinks).map(link =>
  document.querySelector(link.getAttribute("href"))
);

const highlightNav = () => {
  let currentSection = sections[0];
  sections.forEach(section => {
    if (
      section &&
      section.getBoundingClientRect().top <= window.innerHeight / 2
    ) {
      currentSection = section;
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentSection?.id}`
    );
  });
};

document.addEventListener("scroll", highlightNav);
highlightNav();

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navContainer?.classList.toggle("open");
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navContainer?.classList.remove("open");
    });
  });
}

const backToTop = document.querySelector(".back-to-top");

if (backToTop) {
  const toggleBackToTop = () => {
    if (window.scrollY > 400) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  };

  window.addEventListener("scroll", toggleBackToTop);
  toggleBackToTop();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Skill filtering functionality
const skillFilters = document.querySelectorAll(".skill-filter");
const skillItems = document.querySelectorAll(".skill-item");

if (skillFilters.length > 0 && skillItems.length > 0) {
  skillFilters.forEach(filter => {
    filter.addEventListener("click", () => {
      // Remove active class from all filters
      skillFilters.forEach(f => f.classList.remove("active"));
      // Add active class to clicked filter
      filter.classList.add("active");

      const filterValue = filter.getAttribute("data-filter");

      // Filter skill items
      skillItems.forEach(item => {
        const itemCategory = item.getAttribute("data-category");

        if (filterValue === "all" || itemCategory === filterValue) {
          item.classList.remove("hidden");
          // Re-observe for animation
          observer.observe(item);
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });
}

// Contact form functionality
const contactForm = document.getElementById("contact-form");
const categoryRadios = document.querySelectorAll('input[name="category"]');
const otherInputGroup = document.getElementById("other-input-group");
const otherDetailInput = document.getElementById("other-detail");

if (categoryRadios.length > 0 && otherInputGroup && otherDetailInput) {
  categoryRadios.forEach(radio => {
    radio.addEventListener("change", () => {
      if (radio.value === "other") {
        otherInputGroup.style.display = "block";
        otherDetailInput.setAttribute("required", "required");
      } else {
        otherInputGroup.style.display = "none";
        otherDetailInput.removeAttribute("required");
        otherDetailInput.value = "";
      }
    });
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const category = document.querySelector('input[name="category"]:checked')?.value;
    const otherDetail = document.getElementById("other-detail").value.trim();

    // Validate form
    if (!name || !email || !message || !category) {
      alert("Please fill in all required fields.");
      return;
    }

    if (category === "other" && !otherDetail) {
      alert("Please specify your category in the 'Other' field.");
      otherDetailInput.focus();
      return;
    }

    // Build email subject and body
    const subject = encodeURIComponent(`Contact from ${name} - ${category === "other" ? otherDetail : category}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCategory: ${category === "other" ? otherDetail : category}\n\nMessage:\n${message}`
    );

    // Create mailto link
    const mailtoLink = `mailto:ashfaaqktmail@gmail.com?subject=${subject}&body=${body}`;

    // Open email client
    window.location.href = mailtoLink;

    // Reset form after a short delay
    setTimeout(() => {
      contactForm.reset();
      otherInputGroup.style.display = "none";
      otherDetailInput.removeAttribute("required");
    }, 1000);
  });
}

// Image modal functionality
const profileImage = document.querySelector(".profile-image-clickable");
const imageModal = document.getElementById("image-modal");
const imageModalClose = document.querySelector(".image-modal-close");
const imageModalBackdrop = document.querySelector(".image-modal-backdrop");
const modalImage = document.getElementById("modal-image");
const zoomInBtn = document.querySelector(".zoom-in");
const zoomOutBtn = document.querySelector(".zoom-out");
const zoomResetBtn = document.querySelector(".zoom-reset");

let currentZoom = 1;
const minZoom = 0.5;
const maxZoom = 3;
const zoomStep = 0.25;

if (profileImage && imageModal && modalImage) {
  // Open modal on image click
  profileImage.addEventListener("click", () => {
    imageModal.classList.add("active");
    document.body.style.overflow = "hidden";
    currentZoom = 1;
    modalImage.style.transform = `scale(${currentZoom})`;
  });

  // Close modal functions
  const closeModal = () => {
    imageModal.classList.remove("active");
    document.body.style.overflow = "";
    currentZoom = 1;
    modalImage.style.transform = `scale(${currentZoom})`;
  };

  if (imageModalClose) {
    imageModalClose.addEventListener("click", closeModal);
  }

  if (imageModalBackdrop) {
    imageModalBackdrop.addEventListener("click", closeModal);
  }

  // Prevent closing when clicking on image or controls
  const imageModalContent = document.querySelector(".image-modal-content");
  
  if (imageModalContent) {
    imageModalContent.addEventListener("click", (e) => {
      e.stopPropagation();
    });
  }

  // Close on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && imageModal.classList.contains("active")) {
      closeModal();
    }
  });

  // Zoom functionality
  const applyZoom = (zoom) => {
    currentZoom = Math.max(minZoom, Math.min(maxZoom, zoom));
    modalImage.style.transform = `scale(${currentZoom})`;
  };

  if (zoomInBtn) {
    zoomInBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      applyZoom(currentZoom + zoomStep);
    });
  }

  if (zoomOutBtn) {
    zoomOutBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      applyZoom(currentZoom - zoomStep);
    });
  }

  if (zoomResetBtn) {
    zoomResetBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      applyZoom(1);
    });
  }

  // Mouse wheel zoom
  if (modalImage) {
    modalImage.addEventListener("wheel", (e) => {
      if (imageModal.classList.contains("active")) {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -zoomStep : zoomStep;
        applyZoom(currentZoom + delta);
      }
    }, { passive: false });
  }
}

// Image Protection - Prevent Download/Screenshot
const protectedModalImage = document.getElementById("modal-image");
const invalidAttemptModal = document.getElementById("invalid-attempt-modal");
const closeAttemptModal = document.getElementById("close-attempt-modal");
const attemptCodeSpan = document.getElementById("attempt-code");

// Generate random attempt code
const generateAttemptCode = () => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ACCESS_DENIED_${timestamp}_${random}`;
};

// Show invalid attempt modal
const showInvalidAttempt = (code) => {
  if (attemptCodeSpan) {
    attemptCodeSpan.textContent = code;
  }
  if (invalidAttemptModal) {
    invalidAttemptModal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
};

// Close invalid attempt modal
const closeInvalidAttempt = () => {
  if (invalidAttemptModal) {
    invalidAttemptModal.classList.remove("active");
    document.body.style.overflow = "";
  }
};

if (closeAttemptModal) {
  closeAttemptModal.addEventListener("click", closeInvalidAttempt);
}

if (invalidAttemptModal) {
  invalidAttemptModal.addEventListener("click", (e) => {
    if (e.target === invalidAttemptModal) {
      closeInvalidAttempt();
    }
  });
}

// Prevent right-click context menu
const preventContextMenu = (e) => {
  e.preventDefault();
  showInvalidAttempt(generateAttemptCode());
  return false;
};

// Prevent drag and drop
const preventDrag = (e) => {
  e.preventDefault();
  showInvalidAttempt(generateAttemptCode());
  return false;
};

// Prevent keyboard shortcuts (Ctrl+S, Ctrl+P, Print Screen, etc.)
document.addEventListener("keydown", (e) => {
  // Ctrl+S or Cmd+S (Save)
  if ((e.ctrlKey || e.metaKey) && e.key === "s") {
    e.preventDefault();
    showInvalidAttempt(generateAttemptCode());
    return false;
  }
  
  // Ctrl+P or Cmd+P (Print)
  if ((e.ctrlKey || e.metaKey) && e.key === "p") {
    e.preventDefault();
    showInvalidAttempt(generateAttemptCode());
    return false;
  }
  
  // Print Screen
  if (e.key === "PrintScreen" || e.keyCode === 44) {
    e.preventDefault();
    showInvalidAttempt(generateAttemptCode());
    return false;
  }
  
  // F12 (Developer Tools)
  if (e.key === "F12" || e.keyCode === 123) {
    e.preventDefault();
    showInvalidAttempt(generateAttemptCode());
    return false;
  }
  
  // Ctrl+Shift+I or Cmd+Option+I (Developer Tools)
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "I") {
    e.preventDefault();
    showInvalidAttempt(generateAttemptCode());
    return false;
  }
  
  // Ctrl+Shift+C or Cmd+Option+C (Inspect Element)
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "C") {
    e.preventDefault();
    showInvalidAttempt(generateAttemptCode());
    return false;
  }
  
  // Ctrl+U or Cmd+Option+U (View Source)
  if ((e.ctrlKey || e.metaKey) && e.key === "u") {
    e.preventDefault();
    showInvalidAttempt(generateAttemptCode());
    return false;
  }
});

// Apply protection to profile image
if (profileImage) {
  profileImage.addEventListener("contextmenu", preventContextMenu);
  profileImage.addEventListener("dragstart", preventDrag);
  profileImage.addEventListener("selectstart", (e) => e.preventDefault());
}

// Apply protection to modal image
if (protectedModalImage) {
  protectedModalImage.addEventListener("contextmenu", preventContextMenu);
  protectedModalImage.addEventListener("dragstart", preventDrag);
  protectedModalImage.addEventListener("selectstart", (e) => e.preventDefault());
  
  // Prevent image saving via browser dev tools
  protectedModalImage.setAttribute("oncontextmenu", "return false;");
  protectedModalImage.setAttribute("ondragstart", "return false;");
  protectedModalImage.setAttribute("onselectstart", "return false;");
}

// Disable text selection on images
document.addEventListener("selectstart", (e) => {
  if (e.target === profileImage || e.target === protectedModalImage || 
      e.target.closest(".profile-frame") || e.target.closest(".image-modal-wrapper")) {
    e.preventDefault();
    showInvalidAttempt(generateAttemptCode());
    return false;
  }
});

// Detect screenshot attempts (limited - can't fully prevent)
let screenshotAttempts = 0;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    screenshotAttempts++;
    if (screenshotAttempts > 2) {
      showInvalidAttempt(generateAttemptCode());
      screenshotAttempts = 0;
    }
  }
});

// Prevent copy/paste
document.addEventListener("copy", (e) => {
  if (e.target === profileImage || e.target === protectedModalImage || 
      e.target.closest(".profile-frame") || e.target.closest(".image-modal-wrapper")) {
    e.preventDefault();
    showInvalidAttempt(generateAttemptCode());
    return false;
  }
});

// Chatbot functionality
const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotContainer = document.getElementById("chatbot-container");
const chatbotMinimize = document.getElementById("chatbot-minimize");
const chatbotMessages = document.getElementById("chatbot-messages");
const chatbotInput = document.getElementById("chatbot-input");
const chatbotSend = document.getElementById("chatbot-send");

// ============================================
// AI API CONFIGURATION
// ============================================
// Choose one: GEMINI (free) or CHATGPT (paid)
// Option 1: GEMINI (Recommended - Free)
// Get your free API key from: https://makersuite.google.com/app/apikey
const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY'; // Replace with your API key
const USE_GEMINI = GEMINI_API_KEY !== 'YOUR_GEMINI_API_KEY' && GEMINI_API_KEY.trim() !== '';

// Option 2: CHATGPT (OpenAI - Paid)
// Get your API key from: https://platform.openai.com/api-keys
const OPENAI_API_KEY = 'YOUR_OPENAI_API_KEY'; // Replace with your API key
const USE_CHATGPT = OPENAI_API_KEY !== 'YOUR_OPENAI_API_KEY' && OPENAI_API_KEY.trim() !== '';

// Note: If both are configured, Gemini will be used first. If neither is configured, local knowledge base will be used.

// Gemini API endpoint
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`;

// OpenAI API endpoint
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

// System prompt for Gemini - provides context about Ashfaaq
const getSystemPrompt = () => {
  return `You are an AI assistant for Ashfaaq Feroz Muhammad (Ashfaaq KT), a software developer and AI-assisted developer. 
  
Here's information about Ashfaaq:
- Name: Ashfaaq Feroz Muhammad (Ashfaaq KT)
- Education: B.Sc. Computer Science from BITS Pilani (2023-Present), CGPA 8.01. Currently in final year (Semester 5), graduating August 2026. High school: Al-Shatti Secondary School, Dammam, Saudi Arabia (2019-2021) with 98% GPA.
- Skills: Python, JavaScript, Kotlin, Swift, React, Node.js, Express.js, MongoDB, MySQL, AWS RDS, Git & GitHub, Tableau, Firebase, and more.
- Projects: Personal Portfolio Website, Banking gRPC System, Database & AWS RDS Integration, Android User Management App, Airbnb Data Visualization.
- Location: Based in India and Saudi Arabia
- Languages: Fluent in Arabic, English, and Malayalam. Basic understanding of Hindi and Tamil.
- Contact: Email: ashfaaqktmail@gmail.com, Phone: +91 9995032407 (India) or +966 509082495 (Saudi Arabia)
- Experience: Entry-level software engineer skilled in Python, MERN stack, and AI-assisted development.
- Availability: Open to remote & hybrid SWE roles. Comfortable working in India & Saudi Arabia.
- Hobbies: UI/UX Design Experiments, Coding & Logic Challenges, Fitness & Swimming, Automobiles & Driving, Photography, Prompt Engineering.

Your role:
- Answer questions about Ashfaaq professionally and accurately
- Be friendly, helpful, and concise
- If asked about something not in the provided information, politely suggest contacting Ashfaaq directly
- Keep responses conversational and natural
- Use emojis sparingly and appropriately
- Always maintain a professional tone`;
};

// Function to call Gemini API
const callGeminiAPI = async (question) => {
  if (!USE_GEMINI) {
    return null;
  }

  try {
    const systemPrompt = getSystemPrompt();
    const fullPrompt = `${systemPrompt}\n\nUser Question: ${question}\n\nAssistant Response:`;

    const response = await fetch(GEMINI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: fullPrompt
          }]
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) {
      return data.candidates[0].content.parts[0].text;
    }
    
    return null;
  } catch (error) {
    console.error('Gemini API Error:', error);
    return null;
  }
};

// Function to call ChatGPT API
const callChatGPTAPI = async (question) => {
  if (!USE_CHATGPT) {
    return null;
  }

  try {
    const systemPrompt = getSystemPrompt();

    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: question
          }
        ],
        temperature: 0.7,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices[0] && data.choices[0].message) {
      return data.choices[0].message.content;
    }
    
    return null;
  } catch (error) {
    console.error('ChatGPT API Error:', error);
    return null;
  }
};

// Knowledge base - information from the website (used as fallback)
const knowledgeBase = {
  name: "Ashfaaq Feroz Muhammad (Ashfaaq KT)",
  education: "B.Sc. Computer Science from BITS Pilani (2023-Present), CGPA 8.01. Currently in final year (Semester 5), graduating August 2026.",
  highschool: "Al-Shatti Secondary School, Dammam, Saudi Arabia (2019-2021) with 98% GPA.",
  skills: "Python, JavaScript, Kotlin, Swift, React, Node.js, Express.js, MongoDB, MySQL, AWS RDS, Git & GitHub, Tableau, Firebase, and more.",
  projects: "Personal Portfolio Website, Banking gRPC System, Database & AWS RDS Integration, Android User Management App, Airbnb Data Visualization.",
  location: "Based in India and Saudi Arabia",
  languages: "Fluent in Arabic, English, and Malayalam. Basic understanding of Hindi and Tamil.",
  email: "ashfaaqktmail@gmail.com",
  phone: "+91 9995032407 (India) or +966 509082495 (Saudi Arabia)",
  linkedin: "LinkedIn profile available in the footer",
  github: "GitHub profile available in the footer",
  experience: "Entry-level software engineer skilled in Python, MERN stack, and AI-assisted development.",
  availability: "Open to remote & hybrid SWE roles. Comfortable working in India & Saudi Arabia.",
  hobbies: "UI/UX Design Experiments, Coding & Logic Challenges, Fitness & Swimming, Automobiles & Driving, Photography, Prompt Engineering."
};

// Fuzzy string matching function (Levenshtein distance)
const levenshteinDistance = (str1, str2) => {
  const matrix = [];
  const len1 = str1.length;
  const len2 = str2.length;

  if (len1 === 0) return len2;
  if (len2 === 0) return len1;

  for (let i = 0; i <= len2; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= len1; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= len2; i++) {
    for (let j = 1; j <= len1; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }

  return matrix[len2][len1];
};

// Calculate similarity percentage
const similarity = (str1, str2) => {
  const maxLen = Math.max(str1.length, str2.length);
  if (maxLen === 0) return 1.0;
  const distance = levenshteinDistance(str1.toLowerCase(), str2.toLowerCase());
  return 1 - distance / maxLen;
};

// Check if word matches with fuzzy matching
const fuzzyMatch = (word, keywords, threshold = 0.6) => {
  for (const keyword of keywords) {
    if (similarity(word, keyword) >= threshold) {
      return true;
    }
  }
  return false;
};

// Enhanced keyword matching with synonyms and fuzzy matching
const matchKeywords = (question, keywordGroups) => {
  const words = question.toLowerCase().split(/\s+/);
  const questionLower = question.toLowerCase();
  
  for (const group of keywordGroups) {
    const { keywords, synonyms = [], answer } = group;
    const allKeywords = [...keywords, ...synonyms];
    
    // Direct match
    for (const keyword of allKeywords) {
      if (questionLower.includes(keyword)) {
        return answer;
      }
    }
    
    // Fuzzy match for each word
    for (const word of words) {
      if (word.length > 2 && fuzzyMatch(word, allKeywords, 0.65)) {
        return answer;
      }
    }
  }
  
  return null;
};

// Function to find answer in knowledge base with AI-like understanding
const findAnswer = (question) => {
  const keywordGroups = [
    {
      keywords: ["education", "degree", "university", "college", "bits", "cgpa", "graduat", "studies", "academic"],
      synonyms: ["edjucation", "degre", "univercity", "collage", "bit", "gpa", "grade", "study"],
      answer: knowledgeBase.education + " " + knowledgeBase.highschool
    },
    {
      keywords: ["skill", "technolog", "programming", "language", "stack", "tools", "framework", "library"],
      synonyms: ["skil", "technolgy", "programing", "langauge", "tool", "framwork"],
      answer: knowledgeBase.skills
    },
    {
      keywords: ["project", "work", "build", "develop", "created", "made", "portfolio", "app", "application"],
      synonyms: ["projct", "wrk", "buid", "develp", "creat", "appliction"],
      answer: knowledgeBase.projects
    },
    {
      keywords: ["email", "contact", "reach", "mail", "phone", "number", "call", "message"],
      synonyms: ["emial", "contct", "phon", "numbr", "mesage"],
      answer: `You can contact Ashfaaq at ${knowledgeBase.email} or call ${knowledgeBase.phone}.`
    },
    {
      keywords: ["location", "where", "based", "live", "from", "country", "city"],
      synonyms: ["locaton", "wher", "basd", "liv", "county", "cit"],
      answer: knowledgeBase.location
    },
    {
      keywords: ["language", "speak", "fluent", "tongue", "bilingual", "multilingual"],
      synonyms: ["langauge", "spk", "flent", "biligual"],
      answer: knowledgeBase.languages
    },
    {
      keywords: ["name", "who", "identity"],
      synonyms: ["nam", "ho"],
      answer: knowledgeBase.name
    },
    {
      keywords: ["experience", "background", "qualification", "expertise", "proficient"],
      synonyms: ["experince", "backgound", "qualifcation", "expertis"],
      answer: knowledgeBase.experience
    },
    {
      keywords: ["available", "hire", "job", "work", "opportunity", "position", "role", "employment"],
      synonyms: ["availble", "hir", "wrk", "opportnity", "positon", "rol", "employmnt"],
      answer: knowledgeBase.availability
    },
    {
      keywords: ["hobby", "interest", "like", "enjoy", "passion", "leisure"],
      synonyms: ["hoby", "intrest", "lik", "enjy", "pasion"],
      answer: knowledgeBase.hobbies
    },
    {
      keywords: ["linkedin", "linked", "professional", "network"],
      synonyms: ["linkdin", "linkd", "profesional"],
      answer: `You can find Ashfaaq on LinkedIn. Check the Profiles section in the footer for the link.`
    },
    {
      keywords: ["github", "code", "repository", "repo", "git", "coding", "source"],
      synonyms: ["gitub", "cod", "repositry", "sorce"],
      answer: `You can find Ashfaaq's GitHub profile in the Profiles section of the footer.`
    },
    {
      keywords: ["python", "javascript", "react", "node", "mongodb", "mysql", "aws"],
      synonyms: ["pythn", "javascrpt", "reac", "nod", "mongo", "aws"],
      answer: `Yes! Ashfaaq is skilled in ${knowledgeBase.skills}. Check the Skills section for more details.`
    },
    {
      keywords: ["age", "old", "birthday", "birth"],
      synonyms: ["ag", "birtday"],
      answer: "I don't have that information available. You can contact Ashfaaq directly for personal details."
    },
    {
      keywords: ["salary", "pay", "compensation", "rate", "price"],
      synonyms: ["salry", "compensaton", "pric"],
      answer: "For salary and compensation discussions, please contact Ashfaaq directly via email."
    }
  ];
  
  // Try enhanced matching
  const answer = matchKeywords(question, keywordGroups);
  if (answer) return answer;
  
  // Additional context-based understanding
  const questionLower = question.toLowerCase();
  
  // Questions starting with "what"
  if (questionLower.startsWith("what")) {
    if (fuzzyMatch("skill", questionLower) || fuzzyMatch("technolog", questionLower)) {
      return knowledgeBase.skills;
    }
    if (fuzzyMatch("project", questionLower) || fuzzyMatch("work", questionLower)) {
      return knowledgeBase.projects;
    }
    if (fuzzyMatch("education", questionLower) || fuzzyMatch("degree", questionLower)) {
      return knowledgeBase.education + " " + knowledgeBase.highschool;
    }
  }
  
  // Questions starting with "where"
  if (questionLower.startsWith("where")) {
    return knowledgeBase.location;
  }
  
  // Questions starting with "how"
  if (questionLower.startsWith("how")) {
    if (fuzzyMatch("contact", questionLower) || fuzzyMatch("reach", questionLower)) {
      return `You can contact Ashfaaq at ${knowledgeBase.email} or call ${knowledgeBase.phone}.`;
    }
  }
  
  // Default - no answer found
  return null;
};

// Function to show typing indicator
const showTypingIndicator = () => {
  const typingDiv = document.createElement("div");
  typingDiv.className = "chatbot-message bot typing-indicator";
  typingDiv.id = "typing-indicator";
  typingDiv.innerHTML = `
    <div class="message-content">
      <p>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </p>
    </div>
  `;
  chatbotMessages.appendChild(typingDiv);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
};

// Function to remove typing indicator
const removeTypingIndicator = () => {
  const typingIndicator = document.getElementById("typing-indicator");
  if (typingIndicator) {
    typingIndicator.remove();
  }
};

// Function to add message to chat
const addMessage = (text, isUser = false) => {
  removeTypingIndicator();
  
  const messageDiv = document.createElement("div");
  messageDiv.className = `chatbot-message ${isUser ? "user" : "bot"}`;
  
  const contentDiv = document.createElement("div");
  contentDiv.className = "message-content";
  contentDiv.innerHTML = `<p>${text}</p>`;
  
  messageDiv.appendChild(contentDiv);
  chatbotMessages.appendChild(messageDiv);
  
  // Scroll to bottom
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
};

// Function to detect greetings and respond naturally
const handleGreeting = (question) => {
  const greetings = ["hello", "hi", "hey", "greetings", "good morning", "good afternoon", "good evening", "hola", "namaste"];
  const questionLower = question.toLowerCase();
  
  for (const greeting of greetings) {
    if (fuzzyMatch(greeting, questionLower, 0.7) || questionLower.includes(greeting)) {
      return "Hello! 👋 I'm Ashfaaq's AI assistant. I can help you learn about his education, skills, projects, and more. What would you like to know?";
    }
  }
  
  return null;
};

// Function to detect thank you messages
const handleThanks = (question) => {
  const thanks = ["thank", "thanks", "appreciate", "grateful", "thx"];
  const questionLower = question.toLowerCase();
  
  for (const thank of thanks) {
    if (fuzzyMatch(thank, questionLower, 0.7) || questionLower.includes(thank)) {
      return "You're welcome! 😊 Is there anything else you'd like to know about Ashfaaq?";
    }
  }
  
  return null;
};

// Function to handle user message with AI (Gemini) or fallback to local knowledge base
const handleUserMessage = async () => {
  const question = chatbotInput.value.trim();
  
  if (!question) return;
  
  // Add user message
  addMessage(question, true);
  chatbotInput.value = "";
  
  // Show typing indicator
  showTypingIndicator();
  
  // Check for greetings first (quick response, no API call needed)
  const greetingResponse = handleGreeting(question);
  if (greetingResponse) {
    setTimeout(() => {
      addMessage(greetingResponse);
    }, 500);
    return;
  }
  
  // Check for thank you messages (quick response)
  const thanksResponse = handleThanks(question);
  if (thanksResponse) {
    setTimeout(() => {
      addMessage(thanksResponse);
    }, 500);
    return;
  }
  
  // Try AI APIs if configured (Gemini first, then ChatGPT as fallback)
  let aiResponse = null;
  
  if (USE_GEMINI) {
    try {
      aiResponse = await callGeminiAPI(question);
      if (aiResponse && aiResponse.trim()) {
        addMessage(aiResponse);
        return;
      }
    } catch (error) {
      console.error('Gemini API failed, trying ChatGPT or local knowledge base:', error);
    }
  }
  
  // Try ChatGPT if Gemini is not configured, failed, or returned no response
  if (!aiResponse && USE_CHATGPT) {
    try {
      aiResponse = await callChatGPTAPI(question);
      if (aiResponse && aiResponse.trim()) {
        addMessage(aiResponse);
        return;
      }
    } catch (error) {
      console.error('ChatGPT API failed, falling back to local knowledge base:', error);
    }
  }
  
  // Fallback to local knowledge base with fuzzy matching
  const delay = Math.min(300 + question.length * 10, 800);
  
  setTimeout(() => {
    const answer = findAnswer(question);
    
    if (answer) {
      // Add a more natural response prefix sometimes
      const responses = [
        answer,
        `Sure! ${answer}`,
        `Here's what I know: ${answer}`,
        answer
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      addMessage(randomResponse);
    } else {
      // No answer found - offer email option with better phrasing
      const emailMessage = `I'm not entirely sure about that specific question. However, I'd be happy to help you get in touch with Ashfaaq directly! You can email him at <a href="mailto:${knowledgeBase.email}?subject=Question from Portfolio Website&body=Question: ${encodeURIComponent(question)}" style="color: #4c7dfc; text-decoration: underline;">${knowledgeBase.email}</a> or use the contact form on the website. Is there anything else I can help you with?`;
      addMessage(emailMessage);
    }
  }, delay);
};

// Event listeners
if (chatbotToggle && chatbotContainer) {
  chatbotToggle.addEventListener("click", () => {
    chatbotContainer.classList.add("active");
    chatbotToggle.classList.add("hidden");
    document.body.classList.add("chatbot-active");
    chatbotInput.focus();
  });
  
  if (chatbotMinimize) {
    chatbotMinimize.addEventListener("click", () => {
      chatbotContainer.classList.remove("active");
      chatbotToggle.classList.remove("hidden");
      document.body.classList.remove("chatbot-active");
    });
  }
  
  if (chatbotSend) {
    chatbotSend.addEventListener("click", handleUserMessage);
  }
  
  if (chatbotInput) {
    chatbotInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        handleUserMessage();
      }
    });
  }
}

