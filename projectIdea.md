TutorMint
Pitch
TutorMint is a mobile-first platform connecting learners with on-demand tutors for skills training. Users browse expert tutors by skill area and pay for one-on-one lessons using Celo stablecoins (cUSD) via the MiniPay wallet. By leveraging MiniPay’s phone-number wallets and ultra-low fees[1][2], TutorMint makes cross-border education payments fast and affordable, bringing real-time skill development to underserved users on low-bandwidth mobile devices.
Core Features
Onboarding & Wallet Setup: Sign up with phone number (using MiniPay’s phone-based address system) and link your MiniPay stablecoin wallet. (Users can add cUSD via MiniPay’s “Add Cash” deep link to fund their wallet[3].)
Tutor Profiles & Search: View tutor profiles (skills, ratings) and filter by subject. Profiles include short bios and hourly rates in stablecoins.
Booking & Scheduling: Book a lesson slot with a tutor. Learners and tutors agree on time via in-app chat or calendar. (Simple messaging is provided for coordination.)
Stablecoin Payments: Before a lesson, learners send the agreed amount of stablecoins from their MiniPay wallet to the tutor’s wallet. The app uses MiniPay integration for instant, low-cost transfers[1][4].
Lesson Tracking: After sessions, both sides confirm completion. Payments finalize instantly (no chargebacks) and updates appear in each user’s wallet balance. Learners can track lessons taken and tutors can view earnings.
Extended Features (if time permits)
Real-time Chat/Voice Calls: In-app voice or video call functionality for lessons.
Group Classes: Support small group sessions or live webinars with pooled stablecoin payment.
Micro-Scholarships: Automated rewards: e.g. learners earn small stablecoin “scholarships” for completing milestones (inspired by new on-chain learning reward models[5]).
Certifications & Badges: Issue NFT- or token-based certificates for completed courses.
Multi-currency & Fiat Ramp: Integrate currency conversion or local fiat on/off-ramps.
User Journey
1.Discover & Sign Up: User installs TutorMint (via Opera Mini or standalone app) and registers with their phone. The app automatically creates/links a MiniPay wallet (phone number address)[6].
2.Profile Setup: The user selects skills they want to learn (or list skills they teach) and uploads a profile.
3.Funding Wallet: If needed, the user taps “Add Funds”, triggering MiniPay’s add-cash screen[3] to deposit cUSD using a local bank, card, or mobile money on-ramp.
4.Find a Tutor: The user browses tutors by subject or popularity, reads short intros, and checks rates. They message a tutor to agree on a time.
5.Book & Pay: The user books a session slot. Before the lesson, they initiate a stablecoin transfer (e.g. 10 cUSD) through MiniPay’s wallet interface; thanks to sub-cent gas fees[1], this is seamless and inexpensive.
6.Attend Lesson: The tutor and learner connect (via chat/voice), complete the lesson, and confirm. The tutor’s MiniPay balance now includes the payment.
7.Review: Both can rate the session. The learner can optionally tip or leave a review, paying additional cUSD via MiniPay.
Tech Stack
Mobile Frontend: React Native for cross-platform iOS/Android app (Expo or bare workflow) with a clean, data-light UI.
Backend API: Node.js with Express and MongoDB (MERN stack) to manage users, sessions, and messaging.
Blockchain Integration: Celo blockchain (Celo ContractKit or WalletConnect) for stablecoin payments. Use Opera Mini’s MiniApp APIs or deep links to invoke MiniPay for wallet operations[3].
Authentication: Phone number login using Celo phone-to-address mapping (MiniPay’s model)[1].
Hosting: Cloud (e.g. Heroku or Vercel) for server; utilize Celo testnet faucet for development.
Alignment with Hackathon Criteria
Innovation: TutorMint is the first on-chain tutoring marketplace focused on emerging markets. It uses blockchain not as an end but as an enabler: by paying tutors directly in stablecoins, it eliminates expensive middlemen and unlocks micro-tutoring opportunities. This model draws on “learn-and-earn” and micro-scholarship ideas[5], making learning financially rewarding.
MiniPay Integration: Core flows revolve around MiniPay’s wallet. All payments happen via MiniPay (using phone-number addresses and sub-cent fees[1]), and the app can deep-link to MiniPay’s “Add Cash” screen[3]. This tight integration showcases MiniPay’s utility for everyday app flows.
Mobile UX: The design is mobile-first and data-light, ideal for low-bandwidth contexts. As one analyst notes, “mobile penetration—over 600 million unique users in Africa—fuels [e-learning] growth, and many learners rely on smartphones rather than laptops”[7]. TutorMint’s UI uses simple navigation and offline-friendly features to match this reality.
Real-World Utility: TutorMint addresses a concrete problem: affordable education payments in underbanked regions. By using Celo stablecoins, it leverages the low fees and global reach of blockchain payments[8]. Students pay tutors directly (no local currency needed, just a smartphone). As TransFi notes, stablecoins “make [education payments] particularly useful in countries with poor financial infrastructure”[8]. This is a practical solution with real impact: it could increase access to tutoring in areas where traditional payment systems or currency stability are barriers.
MVP Scope & Submission Strategy
Focus on Core Flow: Build the critical path end-to-end: user sign-up, tutor browse, booking, and payment. Skip non-essential features (e.g. video call, social sharing). This keeps the 2-week scope realistic.
Polished Mobile UX: Use ready-made UI kits and focus on clean layouts. Ensure forms are simple (few fields) and feedback (loading spinners, confirmations) is clear. Test on low-end Android to verify performance.
Demo Deployment: Prepare a demo video showing the app in Opera Mini (if possible) or on a phone, highlighting: user registration, adding funds (show MiniPay add-cash), booking a session, and making the stablecoin payment. Emphasize the smooth wallet experience.
Documentation: In the submission, explain how MiniPay integration works (e.g. “Clicking Pay invokes MiniPay for an on-chain transfer of cUSD[1]”). Include screenshots of the key flows. Make the case that the project meets all criteria: innovative use of blockchain for education, real utility in emerging markets, intuitive mobile UX, and full MiniPay integration.
Gradual Polish: If time allows, add minor polish such as offline caching of tutor profiles, notifications, or referral rewards. But the MVP should be fully functional: scheduling and payments must work reliably, and the UI should look cohesive.
By combining a compelling education marketplace with Celo’s MiniPay wallet, TutorMint offers a clear, feasible hackathon project: it can be built in a fortnight, solves a real problem, and checks all judging boxes for innovation, integration, UX, and utility[8][7].
Sources: MiniPay is a Celo-based stablecoin wallet integrated into Opera Mini[6][2]. It uses phone-number wallets and sub-cent fees[1]. Stablecoin payments greatly reduce costs and increase financial inclusion in education[8][5], especially in mobile-heavy markets[7].

[1] [6] Build on MiniPay - Celo Docs
https://docs.celo.org/build-on-celo/build-on-minipay/overview
[2] [4] One Year of MiniPay: What Can We Learn from Its Journey?
https://www.cryptoaltruists.com/blog/one-year-of-minipay-what-can-we-learn-from-its-journey
[3] MiniPay Deeplinks - Celo Docs
https://docs.celo.org/build-on-celo/build-on-minipay/deeplinks
[5] [8] Stablecoin Payments in Online Education: Tuition, Micro-Scholarships, and Creator Monetization | Transfi
https://www.transfi.com/blog/stablecoin-payments-in-online-education-tuition-micro-scholarships-and-creator-monetization
[7] Digital Education and E-Learning in Africa: Bridging the Skills Gap | World Economic Magazine
https://worldecomag.com/e-learning-africa-education-revolution/