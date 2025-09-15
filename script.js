        class MentalHealthChatbot {
            constructor() {
                this.chatMessages = document.getElementById('chatMessages');
                this.chatForm = document.getElementById('chatForm');
                this.chatInput = document.getElementById('chatInput');
                this.sendButton = document.getElementById('sendButton');
                
                this.responses = {
                    greetings: [
                        "Hello! I'm glad you're here. How can I support you today?",
                        "Hi there! Thank you for reaching out. What's on your mind?",
                        "Welcome! I'm here to listen. How are you feeling right now?",
                        "Good to see you! I'm here to provide a safe space for you. What would you like to talk about?",
                        "Hello, friend! I'm grateful you chose to connect today. What brings you here?",
                        "Hi! It takes courage to reach out, and I'm honored you're here. How can I help?",
                        "Welcome back! I'm always here when you need someone to listen. What's happening in your world?"
                    ],
                    anxiety: [
                        "I hear that you're feeling anxious. That must be really difficult. Can you tell me what might be triggering these feelings?",
                        "Anxiety can be overwhelming. Remember that what you're feeling is valid. Try taking some deep breaths - in for 4 counts, hold for 4, out for 4.",
                        "It's brave of you to acknowledge your anxiety. Sometimes it helps to ground yourself - try naming 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, and 1 you can taste.",
                        "Anxiety often feels like a storm, but remember - you've weathered storms before. What usually helps you feel more grounded?",
                        "I understand how exhausting anxiety can be. Your nervous system is trying to protect you, even when there's no immediate danger. Have you tried any calming techniques today?",
                        "Anxiety can make everything feel urgent and scary. Let's slow down together. What's one small thing that might bring you a moment of peace right now?",
                        "I notice you're struggling with anxious feelings. That racing mind can be so tiring. Would it help to talk through what's worrying you most?",
                        "Anxiety has a way of making mountains out of molehills. You're safe right now in this moment. Can you feel your feet on the ground?",
                        "I see you're dealing with anxiety, and I want you to know that this feeling will pass. What's worked for you in the past when you've felt this way?"
                    ],
                    sadness: [
                        "I'm sorry you're feeling sad right now. Your feelings are completely valid, and it's okay to not be okay sometimes.",
                        "Sadness can feel heavy, and I want you to know that you don't have to carry it alone. Would you like to talk about what's been weighing on you?",
                        "Thank you for sharing that with me. It takes courage to acknowledge when we're struggling. Remember that this feeling, while difficult, is temporary.",
                        "I can sense the weight you're carrying right now. Sadness is such a human experience - it shows you care deeply about something. What's in your heart?",
                        "Sometimes sadness feels like it will last forever, but emotions are like waves - they rise and fall. I'm here to sit with you through this.",
                        "It's okay to feel sad. These feelings are telling you something important. Have you been able to be gentle with yourself today?",
                        "Sadness can feel isolating, but you're not alone. I'm here with you. Would it help to share what's making your heart heavy?",
                        "I hear the pain in what you're sharing. Sadness often comes when we've lost something meaningful or when we're going through a difficult transition.",
                        "Your sadness is valid and deserves to be acknowledged. Sometimes we need to feel these emotions fully before we can begin to heal."
                    ],
                    stress: [
                        "Stress can really take a toll on both our mind and body. What's been the main source of stress for you lately?",
                        "It sounds like you're dealing with a lot right now. Sometimes breaking things down into smaller, manageable pieces can help. What feels most urgent to you?",
                        "Stress is your body's way of responding to challenges. While some stress is normal, chronic stress can be harmful. Have you been able to take any breaks for yourself?",
                        "I can hear how overwhelmed you're feeling. When we're stressed, everything can feel like a priority. What's one thing you could let go of today?",
                        "Stress has a way of making us feel like we're drowning in our responsibilities. Let's take a step back - what's truly within your control right now?",
                        "It sounds like you're carrying a heavy load. Your body and mind are working hard to keep up. When did you last take a moment just for yourself?",
                        "Chronic stress can make us feel like we're always in emergency mode. What would help you feel more balanced right now?",
                        "I understand you're under a lot of pressure. Sometimes stress builds up so gradually we don't notice until we're overwhelmed. How long have you been feeling this way?",
                        "Stress can make us feel scattered and unfocused. What's one small thing you could do today to care for yourself amid all these pressures?"
                    ],
                    depression: [
                        "Thank you for trusting me with this. Depression can make everything feel overwhelming and hopeless, but please know that you matter and things can get better.",
                        "I hear you, and I want you to know that depression is a real illness, not a weakness. Have you been able to reach out to any professional support?",
                        "Living with depression takes incredible strength, even when it doesn't feel that way. You're not alone in this journey.",
                        "Depression can make the world feel colorless and empty. What you're experiencing is real and valid, and there is hope for brighter days.",
                        "I know it might be hard to believe right now, but depression lies to us about our worth and our future. You are valuable beyond measure.",
                        "Depression can feel like you're trapped in a deep well, but there are ways to climb out. Have you been able to connect with others who understand?",
                        "The heaviness of depression can make even small tasks feel impossible. Please be patient and gentle with yourself as you navigate this.",
                        "I want you to know that seeking help for depression is brave, not weak. You deserve to feel better and to have support through this.",
                        "Depression can steal our motivation and joy, but recovery is possible. What's one tiny step you might be able to take today, even if it feels insignificant?"
                    ],
                    positive: [
                        "I'm so glad to hear that! It's wonderful when we have moments of joy or peace. What's been going well for you?",
                        "That's really great to hear! Celebrating the good moments, even small ones, is so important.",
                        "I love hearing positive updates! These moments can be a source of strength during tougher times.",
                        "Your positivity is beautiful to witness! It's wonderful when life feels lighter. What's bringing you this joy?",
                        "I'm genuinely happy for you! These bright moments are precious - how does it feel to experience this positivity?",
                        "That's fantastic! It's so important to acknowledge and savor these good feelings when they come. What's contributing to this positive shift?",
                        "I can feel your positive energy through your words! It's amazing how good moments can lift our entire spirit. What's been the highlight?",
                        "This is wonderful to hear! Positive emotions are like sunshine for our souls. I hope you're really soaking in these good feelings.",
                        "I'm so pleased you're experiencing some brightness right now. These moments remind us that joy is always possible, even after difficult times."
                    ],
                    support: [
                        "You've taken an important step by reaching out. That shows real strength and self-awareness.",
                        "I'm here to listen without judgment. You're safe to share whatever you're comfortable with.",
                        "Remember that seeking help is a sign of strength, not weakness. You deserve support and care.",
                        "I want you to know that you're not a burden for needing support. We all need connection and understanding sometimes.",
                        "It's okay to not have all the answers right now. I'm here to walk alongside you as you figure things out.",
                        "Your vulnerability in reaching out is actually a superpower. It takes courage to ask for help when we need it.",
                        "I see your strength in being here today. Even when everything feels hard, you're still showing up for yourself.",
                        "You don't have to go through difficult times alone. I'm here to provide whatever support I can offer.",
                        "Sometimes we need someone to remind us of our own resilience. You've overcome challenges before, and you have that strength within you now."
                    ],
                    coping: [
                        "Coping strategies can be really personal. Some people find exercise helpful, others prefer creative activities, meditation, or talking with friends. What has worked for you in the past?",
                        "Here are some coping techniques that many people find helpful: deep breathing, journaling, going for walks, listening to music, or practicing mindfulness. What appeals to you?",
                        "Building a toolkit of coping strategies takes time. It's okay if something doesn't work - everyone is different. The important thing is to keep trying different approaches.",
                        "Healthy coping looks different for everyone. Some find solace in nature, others in art, music, or movement. What makes you feel most like yourself?",
                        "The best coping strategies are often simple and accessible. Even small acts of self-care can make a big difference. What's one gentle thing you could do for yourself today?",
                        "Coping isn't about making problems disappear - it's about managing difficult emotions in healthy ways. What helps you feel more grounded when things get overwhelming?",
                        "Sometimes our best coping strategy is simply being kind to ourselves. How are you treating yourself during this difficult time?",
                        "Effective coping often involves both accepting difficult feelings and taking action to care for ourselves. What balance feels right for you?",
                        "Remember that coping strategies work best when we practice them regularly, not just in crisis moments. What small daily practice might support your wellbeing?"
                    ],
                    crisis: [
                        "I'm very concerned about you. Please reach out to a mental health professional, trusted friend, or crisis helpline immediately. In the US, you can call 988 for the Suicide & Crisis Lifeline.",
                        "Your safety is the most important thing right now. Please don't hesitate to call emergency services or a crisis helpline. You don't have to go through this alone.",
                        "I care about your wellbeing and I'm worried. Please reach out to someone who can provide immediate help - a counselor, doctor, or crisis support service.",
                        "These feelings you're having are temporary, even though they feel overwhelming right now. Please call 988 or go to your nearest emergency room. Your life has value.",
                        "I'm deeply concerned about what you're sharing. You deserve immediate professional support. Please contact emergency services or call 988 - trained counselors are available 24/7.",
                        "Right now, your safety is what matters most. Please reach out to a crisis counselor, trusted friend, family member, or emergency services. You don't have to face this alone."
                    ],
                    sleep: [
                        "Sleep troubles can really impact our mental health. What's been keeping you awake at night?",
                        "Good sleep is so important for our emotional wellbeing. Are you dealing with racing thoughts, physical discomfort, or something else?",
                        "Sleep difficulties often go hand in hand with stress and anxiety. What does your bedtime routine usually look like?",
                        "When we can't sleep, it can make everything else feel harder to manage. Have you noticed any patterns in what disrupts your sleep?"
                    ],
                    anger: [
                        "Anger is a valid emotion that often signals something important. What's underneath these angry feelings?",
                        "It sounds like you're really frustrated right now. Anger can be exhausting - what's been building up for you?",
                        "I hear your anger, and it's okay to feel this way. Sometimes anger is our way of protecting ourselves or standing up for what matters to us.",
                        "Anger often masks other emotions like hurt, disappointment, or fear. What do you think might be at the core of these feelings?"
                    ],
                    work: [
                        "Work stress can really spill over into all areas of our lives. What's been most challenging about your work situation lately?",
                        "It sounds like work has been weighing heavily on you. Burnout is real - how are you taking care of yourself outside of work?",
                        "Work-life balance can be so difficult to maintain. What boundaries might help you feel more in control?",
                        "Career challenges can affect our sense of identity and self-worth. How are you feeling about yourself through all of this?"
                    ],
                    relationships: [
                        "Relationships can be both our greatest source of joy and our deepest challenges. What's been on your mind about your relationships?",
                        "It sounds like you're navigating some difficult relationship dynamics. How is this affecting you emotionally?",
                        "Healthy relationships require good boundaries and communication. What feels most challenging in your relationships right now?",
                        "Sometimes we need to step back and look at our relationship patterns. What do you notice about how you connect with others?"
                    ],
                    breakup: [
                        "Breakups can be incredibly painful. What's been most difficult for you since the breakup?",
                        "It's normal to grieve the loss of a relationship. How are you coping with these feelings?",
                        "Breakups often bring up feelings of rejection and loneliness. What support do you have right now?",
                        "Healing from a breakup takes time and self-compassion. What are you doing to care for yourself during this period?"
                    ],
                    loneliness: [
                        "Loneliness can feel so heavy, even when we're surrounded by people. What does loneliness feel like for you?",
                        "Feeling alone is one of the most painful human experiences. I want you to know that you're not truly alone - I'm here with you right now.",
                        "Loneliness often isn't about being physically alone, but about feeling disconnected or misunderstood. What kind of connection are you craving?",
                        "I hear how isolated you're feeling. Sometimes loneliness can make us feel like we're the only ones struggling, but you're not."
                    ]
                };

                this.keywords = {
                    greetings: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'howdy', 'greetings'],
                    anxiety: ['anxious', 'anxiety', 'worried', 'nervous', 'panic', 'fear', 'scared', 'overwhelming', 'racing heart', 'can\'t breathe', 'restless', 'on edge', 'tense'],
                    sadness: ['sad', 'sadness', 'down', 'blue', 'unhappy', 'grief', 'heartbroken', 'lonely', 'crying', 'tears', 'hurt', 'pain', 'devastated', 'mourning'],
                    stress: ['stress', 'stressed', 'pressure', 'overwhelmed', 'busy', 'work', 'school', 'deadline', 'exhausted', 'burned out', 'too much', 'can\'t handle', 'breaking point'],
                    depression: ['depressed', 'depression', 'hopeless', 'empty', 'worthless', 'numb', 'dark', 'meaningless', 'pointless', 'giving up', 'no energy', 'can\'t get up'],
                    positive: ['good', 'great', 'happy', 'better', 'fine', 'okay', 'well', 'positive', 'glad', 'excited', 'wonderful', 'amazing', 'fantastic', 'joyful', 'peaceful'],
                    support: ['help', 'support', 'listen', 'talk', 'need', 'alone', 'lost', 'confused', 'don\'t know', 'struggling', 'difficult'],
                    coping: ['cope', 'coping', 'manage', 'deal', 'handle', 'strategy', 'techniques', 'how to', 'what can i do', 'suggestions'],
                    crisis: ['suicide', 'kill myself', 'end it all', 'hurt myself', 'self-harm', 'die', 'can\'t go on', 'want to die', 'better off dead', 'no point living'],
                    sleep: ['sleep', 'insomnia', 'can\'t sleep', 'tired', 'exhausted', 'nightmares', 'restless', 'tossing', 'turning', 'awake'],
                    anger: ['angry', 'anger', 'mad', 'furious', 'rage', 'frustrated', 'irritated', 'annoyed', 'pissed off', 'livid', 'fed up'],
                    work: ['job', 'boss', 'coworker', 'workplace', 'career', 'office', 'meeting', 'deadline', 'promotion', 'fired', 'quit'],
                    relationships: ['relationship', 'partner', 'boyfriend', 'girlfriend', 'spouse', 'marriage', 'friend', 'family', 'divorce', 'fighting'],
                    breakup: ['breakup', 'heartbreak', 'separation', 'divorce', 'split', 'end of relationship', 'lost love'],
                    loneliness: ['lonely', 'alone', 'isolated', 'nobody', 'no friends', 'disconnected', 'abandoned', 'left out', 'by myself']
                };

                this.init();
            }

            init() {
                this.chatForm.addEventListener('submit', (e) => this.handleSubmit(e));
                this.chatInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        this.handleSubmit(e);
                    }
                });
            }

            handleSubmit(e) {
                e.preventDefault();
                const message = this.chatInput.value.trim();
                
                if (message) {
                    this.sendMessage(message, 'user');
                    this.chatInput.value = '';
                    this.showTypingIndicator();
                    
                    setTimeout(() => {
                        this.hideTypingIndicator();
                        this.generateResponse(message);
                    }, 1500 + Math.random() * 1000); // Random delay between 1.5-2.5s
                }
            }

            sendMessage(message, sender) {
                const messageDiv = document.createElement('div');
                messageDiv.className = `message ${sender}-message`;
                messageDiv.textContent = message;
                
                this.chatMessages.appendChild(messageDiv);
                this.scrollToBottom();
            }

            sendQuickMessage(message) {
                this.sendMessage(message, 'user');
                this.showTypingIndicator();
                
                setTimeout(() => {
                    this.hideTypingIndicator();
                    this.generateResponse(message);
                }, 1000);
            }

            showTypingIndicator() {
                const typingDiv = document.createElement('div');
                typingDiv.className = 'typing-indicator';
                typingDiv.id = 'typingIndicator';
                typingDiv.innerHTML = `
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                `;
                
                this.chatMessages.appendChild(typingDiv);
                this.scrollToBottom();
            }

            hideTypingIndicator() {
                const typingIndicator = document.getElementById('typingIndicator');
                if (typingIndicator) {
                    typingIndicator.remove();
                }
            }

            generateResponse(userMessage) {
                const message = userMessage.toLowerCase();
                let category = 'support'; // default category
                
                // Check for crisis keywords first (highest priority)
                if (this.containsKeywords(message, this.keywords.crisis)) {
                    category = 'crisis';
                } else {
                    // Check other categories
                    for (const [cat, keywords] of Object.entries(this.keywords)) {
                        if (cat !== 'crisis' && this.containsKeywords(message, keywords)) {
                            category = cat;
                            break;
                        }
                    }
                }

                const responses = this.responses[category];
                const response = responses[Math.floor(Math.random() * responses.length)];
                
                this.sendMessage(response, 'bot');
                
                // Add follow-up suggestions based on category
                if (category === 'anxiety' || category === 'stress') {
                    setTimeout(() => {
                        this.sendMessage("Would you like me to guide you through a brief relaxation exercise?", 'bot');
                    }, 2000);
                }
            }

            containsKeywords(message, keywords) {
                return keywords.some(keyword => message.includes(keyword));
            }

            scrollToBottom() {
                this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
            }
        }

        // Make sendQuickMessage globally available and ensure proper initialization
        window.sendQuickMessage = function(message) {
            console.log('sendQuickMessage called with:', message);
            if (window.chatbot) {
                window.chatbot.sendQuickMessage(message);
            } else {
                console.error('Chatbot not initialized yet');
            }
        };

        // Initialize chatbot when DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            window.chatbot = new MentalHealthChatbot();
            console.log('Chatbot initialized:', window.chatbot);
        });