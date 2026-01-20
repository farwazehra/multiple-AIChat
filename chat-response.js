// Tailwind Config
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        oris: {
          bg: '#020617',
          panel: '#0A1022',
          sidebar: '#060B1D',
          card: '#0E1629',
          card2: '#182946',
          line: '#171C2E',
          text: '#E6EAF2',
          muted: '#A7B2C7',
          brand: '#4EA3F2',
          brand2: '#8E63F5',
          good: '#22c55e',
          warn: '#facc15',
          bad: '#ef4444'
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,.35)"
      }
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------- Theme Toggle ------------------------- */
  function applyTheme(isDark) {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('oris-theme', isDark ? 'dark' : 'light');

    const toggle = document.getElementById('themeToggle');
    const knob = document.getElementById('themeKnob');
    if (toggle && knob) {
      toggle.setAttribute('aria-checked', isDark ? 'true' : 'false');
      knob.classList.toggle('translate-x-6', isDark);
      knob.classList.toggle('translate-x-1', !isDark);
    }
  }

  (function initTheme() {
    const saved = localStorage.getItem('oris-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = saved ? saved === 'dark' : prefersDark;
    applyTheme(isDark);
  })();

  // Theme toggle button handler
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextIsDark = !document.documentElement.classList.contains('dark');
      applyTheme(nextIsDark);
    });
  }

  /* ------------------------- Sidebar Dropdowns ------------------------- */
  document.querySelectorAll('.dd-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-dd');
      const panel = document.querySelector(`[data-dd-panel="${key}"]`);
      const chevron = btn.querySelector('.dd-chevron');
      if (panel && chevron) {
        const open = !panel.classList.contains('hidden');
        panel.classList.toggle('hidden', open);
        chevron.style.transform = open ? 'rotate(0deg)' : 'rotate(180deg)';
      }
    });
  });

  /* ------------------------- Tools Dropdown ------------------------- */
  function initToolsDropdown() {
    const toolsBtn = document.getElementById('toolsBtn');
    const toolsDropdown = document.getElementById('toolsDropdown');

    if (!toolsBtn || !toolsDropdown) {
      setTimeout(initToolsDropdown, 50);
      return;
    }

    console.log('Initializing tools dropdown...', { toolsBtn, toolsDropdown });
    
    let isDropdownOpen = false;
    
    // Toggle dropdown on button click
    toolsBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      e.preventDefault();
      
      isDropdownOpen = !isDropdownOpen;
      
      if (isDropdownOpen) {
        toolsDropdown.classList.remove('hidden');
        toolsDropdown.style.display = 'block';
        toolsDropdown.style.visibility = 'visible';
        toolsDropdown.style.opacity = '1';
      } else {
        toolsDropdown.classList.add('hidden');
        toolsDropdown.style.display = 'none';
      }
    });

    // Tool option handlers
    const toolOptions = document.querySelectorAll('.tool-option');
    toolOptions.forEach(option => {
      option.addEventListener('click', function(e) {
        e.stopPropagation();
        const toolName = option.querySelector('.font-medium').textContent;
        toolsDropdown.classList.add('hidden');
        toolsDropdown.style.display = 'none';
        isDropdownOpen = false;
        
        // Update input placeholder based on tool
        const chatInput = document.getElementById('chatInput');
        if (chatInput) {
          if (toolName === 'Guided Learning') {
            chatInput.placeholder = 'What would you like to learn?';
          } else if (toolName === 'Deep Research') {
            chatInput.placeholder = 'What topic should I research?';
          } else if (toolName === 'Create images') {
            chatInput.placeholder = 'Describe the image you want to create...';
          } else if (toolName === 'Canvas') {
            chatInput.placeholder = 'Start your visual workspace...';
          }
        }
      });
    });

    // Close tools dropdown when clicking outside
    document.addEventListener('click', function(e) {
      if (isDropdownOpen) {
        const clickedInsideButton = toolsBtn.contains(e.target);
        const clickedInsideDropdown = toolsDropdown.contains(e.target);
        
        if (!clickedInsideButton && !clickedInsideDropdown) {
          toolsDropdown.classList.add('hidden');
          toolsDropdown.style.display = 'none';
          isDropdownOpen = false;
        }
      }
    });
  }

  // Initialize tools dropdown
  initToolsDropdown();

  /* ------------------------- Chat Input Handler ------------------------- */
  const chatInput = document.getElementById('chatInput');
  const sendButton = document.getElementById('sendButton');

  if (chatInput && sendButton) {
    // Handle Enter key
    chatInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendButton.click();
      }
    });

    // Handle send button click
    sendButton.addEventListener('click', function() {
      const message = chatInput.value.trim();
      if (message) {
        console.log('Sending message:', message);
        // Here you would typically send the message to your AI API
        // For now, just log it
        chatInput.value = '';
      }
    });
  }

  /* ------------------------- Message Actions ------------------------- */
  // Copy button functionality
  document.querySelectorAll('button').forEach(button => {
    if (button.textContent.includes('Copy')) {
      button.addEventListener('click', function() {
        const aiMessage = document.querySelector('.ai-message p');
        if (aiMessage) {
          const text = aiMessage.textContent;
          navigator.clipboard.writeText(text).then(() => {
            const originalText = button.textContent;
            button.textContent = '✓ Copied';
            setTimeout(() => {
              button.textContent = originalText;
            }, 2000);
          });
        }
      });
    }
  });

  /* ------------------------- LLM Provider Selection ------------------------- */
  // Define responses for each provider
  const providerResponses = {
    chatgpt: `
      <p class="mb-3">
        <strong>LLM</strong> stands for <strong>Large Language Model</strong>. It's a type of artificial intelligence system that has been trained on vast amounts of text data to understand and generate human-like language.
      </p>
      <p class="mb-3">
        Key characteristics of LLMs include:
      </p>
      <ul class="list-disc list-inside mb-3 space-y-1 ml-4">
        <li><strong>Scale:</strong> They contain billions or even trillions of parameters, allowing them to capture complex patterns in language</li>
        <li><strong>Versatility:</strong> They can perform a wide range of tasks including text generation, translation, summarization, question answering, and code generation</li>
        <li><strong>Context Understanding:</strong> They can understand context and maintain conversations over multiple turns</li>
        <li><strong>Few-shot Learning:</strong> They can learn new tasks from just a few examples without extensive retraining</li>
      </ul>
      <p class="mb-3">
        Popular examples include GPT-4, Claude, Gemini, and LLaMA. These models power many modern AI applications like chatbots, content creation tools, coding assistants, and more.
      </p>
      <p>
        LLMs work by predicting the next word or token in a sequence based on the context provided, using transformer architecture that allows them to process and understand relationships between words across long distances in text.
      </p>
    `,
    claude: `
      <p class="mb-3">
        A <strong>Large Language Model (LLM)</strong> is an AI system designed to process and generate natural language. These models are trained on extensive text corpora, enabling them to understand linguistic patterns and produce coherent, contextually relevant responses.
      </p>
      <p class="mb-3">
        Core features that define LLMs:
      </p>
      <ul class="list-disc list-inside mb-3 space-y-1 ml-4">
        <li><strong>Massive Parameter Count:</strong> Modern LLMs utilize hundreds of billions of parameters, creating a dense representation of language knowledge</li>
        <li><strong>Multi-task Capability:</strong> Beyond text generation, LLMs excel at summarization, classification, reasoning, and creative writing</li>
        <li><strong>Conversational Memory:</strong> Advanced models maintain context across extended dialogues, remembering previous exchanges</li>
        <li><strong>Adaptive Learning:</strong> Through prompt engineering and fine-tuning, LLMs can quickly adapt to specialized domains</li>
      </ul>
      <p class="mb-3">
        Leading models such as GPT-4, Claude, Gemini, and LLaMA demonstrate remarkable capabilities in understanding nuance, following instructions, and generating human-like text across diverse applications.
      </p>
      <p>
        The underlying transformer architecture enables parallel processing and attention mechanisms, allowing LLMs to capture long-range dependencies and semantic relationships in text more effectively than previous approaches.
      </p>
    `,
    gemini: `
      <p class="mb-3">
        <strong>LLM</strong> refers to a <strong>Large Language Model</strong>—an advanced AI architecture trained on massive text datasets to comprehend and produce natural language with remarkable fluency and accuracy.
      </p>
      <p class="mb-3">
        Essential attributes of LLMs:
      </p>
      <ul class="list-disc list-inside mb-3 space-y-1 ml-4">
        <li><strong>Parameter Scale:</strong> State-of-the-art models feature parameter counts in the trillions, enabling sophisticated language understanding</li>
        <li><strong>Task Flexibility:</strong> A single LLM can handle diverse applications: writing, analysis, translation, coding, and more without task-specific training</li>
        <li><strong>Contextual Awareness:</strong> Modern LLMs track conversation history and maintain coherent, contextually appropriate responses</li>
        <li><strong>Rapid Adaptation:</strong> With minimal examples, LLMs can quickly learn new patterns and apply them to novel scenarios</li>
      </ul>
      <p class="mb-3">
        Notable implementations include Google's Gemini, OpenAI's GPT series, Anthropic's Claude, and Meta's LLaMA. These models are revolutionizing how we interact with technology, enabling more intuitive human-AI collaboration.
      </p>
      <p>
        Transformer-based architectures power these models, using self-attention mechanisms to process entire sequences simultaneously and identify complex linguistic relationships that enable sophisticated language understanding and generation.
      </p>
    `,
    llama: `
      <p class="mb-3">
        A <strong>Large Language Model (LLM)</strong> is an artificial intelligence system built to understand and generate human language. These models are trained on enormous text collections, learning statistical patterns and semantic relationships that enable natural communication.
      </p>
      <p class="mb-3">
        Fundamental properties of LLMs:
      </p>
      <ul class="list-disc list-inside mb-3 space-y-1 ml-4">
        <li><strong>Extensive Training Data:</strong> LLMs learn from billions of text examples, absorbing knowledge across domains</li>
        <li><strong>General Purpose Design:</strong> One model can perform multiple tasks: answering questions, writing code, translating languages, and creative composition</li>
        <li><strong>Sequential Processing:</strong> LLMs generate text token by token, considering previous context to ensure coherence</li>
        <li><strong>Transfer Learning:</strong> Pre-trained models can be fine-tuned for specific applications with relatively little additional training</li>
      </ul>
      <p class="mb-3">
        Prominent open-source and proprietary models like LLaMA, GPT-4, Claude, and Gemini showcase the potential of large-scale language modeling, driving innovation in AI-powered tools and services.
      </p>
      <p>
        The transformer architecture at the core of LLMs uses attention mechanisms to weigh the importance of different parts of the input, enabling the model to focus on relevant context when generating responses.
      </p>
    `,
    mistral: `
      <p class="mb-3">
        <strong>LLM</strong> stands for <strong>Large Language Model</strong>—a sophisticated AI system that processes and generates text by learning from extensive language datasets. These models represent a significant advancement in natural language understanding and generation.
      </p>
      <p class="mb-3">
        Key aspects of LLM technology:
      </p>
      <ul class="list-disc list-inside mb-3 space-y-1 ml-4">
        <li><strong>Neural Network Architecture:</strong> LLMs use deep neural networks with millions or billions of interconnected parameters to model language</li>
        <li><strong>Broad Applicability:</strong> These models serve various purposes: content creation, data analysis, programming assistance, and conversational AI</li>
        <li><strong>Contextual Generation:</strong> LLMs produce text that considers surrounding context, maintaining topic coherence and relevance</li>
        <li><strong>Efficient Inference:</strong> Modern optimizations allow LLMs to generate responses quickly while maintaining quality</li>
      </ul>
      <p class="mb-3">
        Industry leaders including Mistral AI, OpenAI, Anthropic, and Google have developed powerful LLMs that demonstrate exceptional capabilities in understanding intent, following instructions, and producing high-quality text outputs.
      </p>
      <p>
        Through transformer technology and large-scale training, LLMs have achieved remarkable proficiency in language tasks, making them valuable tools for automation, creativity, and knowledge work across numerous industries.
      </p>
    `,
    summary: `
      <p class="mb-3">
        <strong>Summary of LLM Responses:</strong>
      </p>
      <p class="mb-3">
        All models agree that <strong>LLM</strong> stands for <strong>Large Language Model</strong>—an AI system trained on vast text datasets to understand and generate human language. While each model presents the information with slightly different emphasis and wording, the core concepts remain consistent:
      </p>
      <ul class="list-disc list-inside mb-3 space-y-1 ml-4">
        <li><strong>Scale & Parameters:</strong> All responses highlight the massive parameter counts (billions to trillions) that enable complex language understanding</li>
        <li><strong>Versatility:</strong> Every model emphasizes LLMs' ability to perform multiple tasks: text generation, translation, coding, analysis, and more</li>
        <li><strong>Context Understanding:</strong> All models note the capability to maintain context across conversations and understand nuanced relationships</li>
        <li><strong>Architecture:</strong> Transformer-based architecture with attention mechanisms is consistently mentioned as the foundational technology</li>
      </ul>
      <p class="mb-3">
        <strong>Key Examples:</strong> GPT-4, Claude, Gemini, LLaMA, and Mistral are universally recognized as leading implementations. These models power modern AI applications including chatbots, coding assistants, content tools, and more.
      </p>
      <p>
        <strong>Consensus:</strong> While each model presents unique perspectives and terminology, they all converge on the fundamental understanding that LLMs represent a transformative technology enabling sophisticated human-AI interaction through advanced language processing capabilities.
      </p>
    `
  };

  // Handle LLM provider button clicks
  document.querySelectorAll('.llm-provider-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const provider = this.getAttribute('data-provider');
      // Find the parent container that holds all provider buttons
      const providerContainer = this.closest('.flex.items-center.gap-2.flex-wrap');
      const responseContent = document.getElementById('aiResponseContent');
      
      if (providerContainer && responseContent) {
        // Remove active class and styling from all buttons in this container
        providerContainer.querySelectorAll('.llm-provider-btn').forEach(b => {
          b.classList.remove('active');
          b.classList.remove('bg-gradient-to-r', 'from-oris-brand/10', 'to-oris-brand2/10', 'dark:from-oris-brand/20', 'dark:to-oris-brand2/20', 'border-oris-brand/50', 'dark:border-oris-brand/60', 'text-oris-brand', 'dark:text-oris-brand2');
          b.classList.add('border-slate-200/70', 'dark:border-oris-line/50', 'bg-white/50', 'dark:bg-white/5', 'text-slate-700', 'dark:text-oris-text');
        });
        
        // Add active class and styling to clicked button
        this.classList.add('active');
        this.classList.remove('border-slate-200/70', 'dark:border-oris-line/50', 'bg-white/50', 'dark:bg-white/5', 'text-slate-700', 'dark:text-oris-text');
        this.classList.add('bg-gradient-to-r', 'from-oris-brand/10', 'to-oris-brand2/10', 'dark:from-oris-brand/20', 'dark:to-oris-brand2/20', 'border-oris-brand/50', 'dark:border-oris-brand/60', 'text-oris-brand', 'dark:text-oris-brand2');
        
        // Update response content based on selected provider
        if (providerResponses[provider]) {
          responseContent.innerHTML = providerResponses[provider];
        }
        
        console.log('Selected provider:', provider);
      }
    });
  });

  /* ------------------------- Smooth Scroll ------------------------- */
  // Auto-scroll to bottom of chat on load
  const chatContainer = document.querySelector('.space-y-6');
  if (chatContainer) {
    setTimeout(() => {
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 100);
  }
});

