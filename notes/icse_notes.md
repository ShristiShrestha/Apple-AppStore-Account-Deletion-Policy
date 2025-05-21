# For ICSE'26 account deletion background notes
- [Privacy and Copyright Protection in Generative AI: A Lifecycle Perspective](https://dl.acm.org/doi/pdf/10.1145/3644815.3644952#page=2.42)
  - International Conference on AI Engineering – Software Engineering for AI (CAIN)
  - deals with privacy (GDPR includes right to erasure Article 17) and copyright policies for Gen AI

- [An Empirical Study on the Effectiveness of Privacy Indicators](https://rocoli.github.io/pubs/guerra2023privacyindicators.pdf)
  - Journal first paper mentioned in ICSE'24, paper published in TSE
  - a study on the effectiveness of using the Privacy Indicators (PI) to inform the user every time an app accesses the
mobile device camera or microphone.

- [AidUI: Toward Automated Recognition of Dark Patterns in User Interfaces](https://arxiv.org/pdf/2303.06782)
  - AIDUI, a novel automated approach that uses computer vision and natural language processing techniques to recognize
a set of visual and textual cues in application screenshots that signify the presence of ten unique UI dark patterns, allowing for their detection, classification, and localization. 
  - Their approach uses three types of analysis for DP detection: spatial, color, and text 
    - Their approach benefited with these combined analysis
    - Check figure 3 for their classification of DPs
    - These are the aspects also we looked at in our account deletion dark design pattern

- [Static Analysis for Android GDPR Compliance Assurance](https://www.computer.org/csdl/proceedings-article/icse-companion/2023/226300a197/1OIKNM9plrq)
  - 2023 IEEE/ACM 45th International Conference on Software Engineering: Companion Proceedings (ICSE-Companion)
  -  Our main goal is to design a tool based approach that aids app developers and auditors in ensuring data protection in Android applications, based on automated static program analysis.
  
- [PTPDroid: Detecting Violated User Privacy Disclosures to Third-Parties of Android Apps](https://conf.researchr.org/program/icse-2023/program-icse-2023/)
  - we propose PTPDroid, a `flow-to-policy consistency checking approach` and an automated tool, to comprehensively uncover from the privacy policy the violated disclosures to third-parties.
- [GUILeak: Tracing Privacy Policy Claims on User Input Data for Android Applications](https://dl.acm.org/doi/pdf/10.1145/3180155.3180196)
  - we propose a novel approach that automatically detects privacy leaks of user-entered data for a given Android app and determines whether such leakage may violate the app’s privacy policy claims. 
- [Toward a Framework for Detecting Privacy Policy Violations in Android Application Code]()

- [How do App Vendors Respond to Subject Access Requests? A Longitudinal Privacy Study on iOS and Android Apps](https://dl.acm.org/doi/pdf/10.1145/3407023.3407057)
  - In The 15th International Conference on Availability, Reliability and Security (ARES 2020),
  
- [Exploring Privacy Practices of Female mHealth Apps in a Post-Roe World](https://discovery.ucl.ac.uk/id/eprint/10188933/1/chi24-626%20%281%29.pdf)
- While a single mechanism for account deletion that automatically triggers full data deletion is simpler, some users may wish to delete their health data while retaining their accounts or profiles, or may wish to recover their data in the future. This trade-off between simplicity and recoverability must be considered by designers who wish to engineer usable data deletion in their apps.

# 2024

- [An Empirical Study on Oculus Virtual Reality Applications: Security and Privacy Perspectives](https://conf.researchr.org/track/icse-2024/icse-2024-research-track?#event-overview)
    - In this paper, we develop a security and privacy assessment tool, namely the VR-SP detector for VR apps. 
  
- [Privacy and Copyright Protection in Generative AI: A Lifecycle Perspective](https://dl.acm.org/doi/pdf/10.1145/3644815.3644952#page=2.42)
  - International Conference on AI Engineering – Software Engineering for AI (CAIN)
  - The advent of Generative AI has marked a significant milestone in artificial intelligence, demonstrating remarkable capabilities in generating realistic images, texts, and data patterns. However, these advancements come with heightened concerns over data privacy and copyright infringement, primarily due to the reliance on vast datasets for model training. Traditional approaches like differential privacy, machine unlearning, and data poisoning only offer fragmented solutions to these complex issues. Our paper `delves into the multifaceted challenges of privacy and copyright protection within the data lifecycle`. We advocate for integrated approaches that combines technical innovation with ethical foresight, holistically addressing these concerns by investigating and devising solutions that are informed by the lifecycle perspective. This work aims to catalyze a broader discussion and inspire concerted efforts towards data privacy and copyright integrity in Generative AI.

- [Alexa, is the skill always safe? Uncover Lenient Skill Vetting Process and Protect User Privacy at Run Time](https://conf.researchr.org/program/icse-2024/program-icse-2024/)
  - Voice personal assistant (VPA) platforms (e.g., Amazon Alexa) allow developers to deploy their voice apps on third-party servers. However, this strategy introduces unexpected privacy risks to VPA customers. Malicious developers can dynamically change their app’s behaviors to circumvent the platform’s vetting process. This paper aims to systematically analyze Alexa’s voice app ecosystem (i.e., Alexa skills), focusing on behavior manipulation (also referred to as skill behavior change). We identify the root causes of malicious skills getting published and propose a defense solution to effectively protect users. First, we uncover Amazon’s skill vetting strategy and the privacy issues relevant to their vetting. We reveal that, in addition to the skill certification process before a skill gets published, Amazon also deploys a skill monitoring scheme after the skill is published. We further discover limitations of this monitoring scheme that have not been explored in previous research. Lastly, to address these issues, we propose a run-time skill monitoring approach to check the consistency of the skill behaviors when users interact with skills. Our findings suggest a call for action to improve the vetting process for VPA skills without placing a burden on skill developers and help developers adhere to policies.

- [PrivacyCAT: Privacy-Aware Code Analysis at Scale](https://conf.researchr.org/program/icse-2024/program-icse-2024/)
  - Static and dynamic code analyses have been widely adopted in industry to enhance software reliability, security, and performance by automatically detecting bugs in the code. In this paper, we introduce `PrivacyCAT`, a code analysis system developed and deployed at `WhatsApp` to protect user privacy. `PrivacyCAT automatically detects privacy defects in code at early stages` (before reaching production and affecting users), and therefore, it prevents such vulnerabilities from evolving into privacy incidents. PrivacyCAT comprises of a collection of static and dynamic taint analysers. 
    - We report on the technical development of PrivacyCAT and the results of two years of its large-scale industrial deployment at WhatsApp. We present our experience in designing its system architecture, and continuous integration process. We discuss the unique challenges encountered in developing and deploying such kind of analyses within an industrial context.
    - Since its deployment in 2021, PrivacyCAT has safeguarded data privacy in 74% of privacy site events (SEVs). It has prevented 493 potential privacy SEVs to land on WhatsApp codebase, helping developers keeping a high privacy standard for the code supporting over 2 billion WhatsApp users.

# 2023

- [An Empirical Study on the Effectiveness of Privacy Indicators](https://rocoli.github.io/pubs/guerra2023privacyindicators.pdf)
- Journal first paper mentioned in ICSE'24, paper published in TSE

- [AidUI: Toward Automated Recognition of Dark Patterns in User Interfaces](https://conf.researchr.org/track/icse-2023/icse-2023-technical-track?#event-overview)
- Past studies have illustrated the prevalence of UI dark patterns, or user interfaces that can lead end-users toward (unknowingly) taking actions that they may not have intended. Such deceptive UI designs can be either intentional (to benefit an online service) or unintentional (through complicit design practices) and can result in adverse effects on end users, such as oversharing personal information or financial loss. While significant research progress has been made toward the development of dark pattern taxonomies across different software domains, developers and users currently lack guidance to help recognize, avoid, and navigate these often subtle design motifs. However, automated recognition of dark patterns is a challenging task, as the instantiation of a single type of pattern can take many forms, leading to significant variability.

In this paper, we take the first step toward understanding the extent to which common UI dark patterns can be automatically recognized in modern software applications. To do this, we introduce AidUI, a novel automated approach that uses computer vision and natural language processing techniques to recognize a set of visual and textual cues in application screenshots that signify the presence of ten unique UI dark patterns, allowing for their detection, classification, and localization. To evaluate our approach, we have constructed ContextDP, the current largest dataset of fully-localized UI dark patterns that spans 175 mobile and 83 web UI screenshots containing 301 dark pattern instances. The results of our evaluation illustrate that AidUI achieves an overall precision of 0.66, recall of 0.67, F1-score of 0.65 in detecting dark pattern instances, reports few false positives, and is able to localize detected patterns with an IoU score of $\approx$ 0.84. Furthermore, a significant subset of our studied dark patterns can be detected quite reliably (F1 score of over 0.82), and future research directions may allow for improved detection of additional patterns. This work demonstrates the plausibility of developing tools to aid developers in recognizing and appropriately rectifying deceptive UI patterns.


- [PTPDroid: Detecting Violated User Privacy Disclosures to Third-Parties of Android Apps](https://conf.researchr.org/program/icse-2023/program-icse-2023/)
  - Android apps frequently access personal information to provide customized services. Since such information is sensitive in general, regulators require Android app vendors to publish privacy policies that describe what information is collected and why it is collected. Existing work mainly focuses on the types of the collected data but seldom considers the entities that collect user privacy, which could falsely classify problematic declarations about user privacy collected by third-parties into clear disclosures. To address this problem, we propose \textsf{PTPDroid}, a `flow-to-policy consistency checking approach and an automated tool, to comprehensively uncover from the privacy policy the violated disclosures to third-parties`. Our experiments on real-world apps demonstrate the effectiveness and superiority of \textsf{PTPDroid}, and our empirical study on 1,000 popular real-world apps reveals that violated user privacy disclosures to third-parties are prevalent in practice.


- [Demystifying Privacy Policy of Third-Party Libraries in Mobile Apps](https://conf.researchr.org/program/icse-2023/program-icse-2023/)
- The privacy of personal information has received significant attention in mobile software. Although previous researchers have designed some methods to identify the conflict between app behavior and privacy policies, little is known about investigating regulation requirements for third-party libraries (TPLs). The regulators enacted multiple regulations to regulate the usage of personal information for TPLs (e.g., the “California Consumer Privacy Act” requires businesses clearly notify consumers if they share consumers’ data with third parties or not). However, it remains challenging to analyze the legality of TPLs due to three reasons: 1) TPLs are mainly published on public repositories (e.g., Maven) instead of app market (e.g., Google play). The public repositories do not perform privacy compliance analysis for each TPL. 2) TPLs only provide independent functions or function sequences. They cannot run independently, which limits the application of performing dynamic analysis. 3) Since not all the functions of TPLs are related to users’ privacy, we must locate the functions of TPLs that access/process personal information before performing privacy compliance analysis. To overcome the above challenges, in this paper, we propose an automated system named ATPChecker to analyze whether the Android TPLs meet the privacy-related regulations or not. We construct a data set that contains 458 TPLs and 642 host apps. The privacy policies of 187 TPLs are collected and they are annotated with corpus labels. The privacy policies of all host apps are collected and 256 of them are manually annotated. Then, we analyze the bytecode of TPLs and host apps, design natural language processing systems to analyze privacy policies, and implement an expert system to identify the TPL usage-related regulation complaints. The experimental results show that 23% TPLs violate regulation requirements for providing privacy policies. Over 37% TPLs miss disclosing data usage in their privacy policies. Over 60% host apps share user data with TPLs while 65% of those host apps miss disclosing interactions with TPLs. Our findings remind developers to be mindful of TPL usage when developing apps or writing privacy policies to avoid violating regulations.

- [Understanding issues related to personal data and data protection in open source projects on GitHub](https://conf.researchr.org/program/icse-2023/program-icse-2023/)
- Data protection regulations such as the GDPR and the CCPA affect how software may handle the personal data of its users and how consent for handling of such data may be given. Prior literature focused on how this works in operation, but lacks a perspective of the impact on the software development process.

Within our work, we will address this gap and explore how software development itself is impacted. We want to understand which data protection-related issues are reported, who reports them, and how developers react to such issues.

We will conduct an exploratory study based on issues that are reported with respect to data protection in open source software on GitHub. We will determine the roles of the actors involved, the status of such issues, and we use inductive coding to understand the data protection issues. We qualitatively analyze the issues as part of the inductive coding and further explore the reasoning for resolutions. We quantitatively analyze the relation between the roles, resolutions, and data protection issues to understand correlations.

# 2022

- [Analyzing User Perspectives on Mobile App Privacy at Scale](https://conf.researchr.org/track/icse-2022/icse-2022-papers?#program)
- In this paper we `present a methodology to analyze users’ concerns and perspectives about privacy at scale`. We leverage NLP techniques to process millions of mobile app reviews and extract privacy concerns. Our methodology is composed of a binary classifier that distinguishes between privacy and non-privacy related reviews. We use clustering to gather reviews that discuss similar privacy concerns, and employ summarization metrics to extract representative sentences to summarize each cluster. We apply our methods on 287M reviews for about 2M apps across the 29 categories in Google Play to identify top privacy pain points in mobile apps. We identified approximately 440K privacy related reviews covering all 29 app categories. We show empirical evidence, first large-scale analysis, that confirms dominant privacy themes – concerns about apps requesting unnecessary permissions, collection of personal information, frustration with privacy controls, tracking and the selling of personal data. We also discuss the implication of our method and findings for developers and app stores.

# 2021

- [CHAMP: Characterizing Undesired App Behaviors from User Comments based on Market Policies](https://2021.icse-conferences.org/track/icse-2021-papers#event-overview)


# Other


- [Understanding Incentivized Mobile App Installs on Google Play Stor](https://arxiv.org/pdf/2010.01497)
- [Why are Android Apps Removed From Google Play? A Large-scale Empirical Study](https://lilicoding.github.io/papers/wang2018android.pdf)
- [Demystifying Removed Apps in iOS App Store](https://arxiv.org/pdf/2101.05100#page=1.34)
  

# Existing Literature 
- [How Are Your Zombie Accounts? Understanding Users’ Practices and Expectations on Mobile App Account Deletion](https://www.usenix.org/system/files/sec22-liu-yijing.pdf)
- 