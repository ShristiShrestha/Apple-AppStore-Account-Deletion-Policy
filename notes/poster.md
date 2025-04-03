# Introduction
Be mindful of the space of the poster. Include the important information, but be as straightforward as possible.
- This section gives you an overview of the research
    - Analyze the apps' compliance to the reqreuiment policy at UI level
- Start with the background: 
    - **What are you studying and why?**
        - `Background`: In April of 2023, Google announced a new account deletion requirement for apps in the Play Store that support account creation within or outside the app. The feature should be readily discoverable for users to initiate account deletion within or outside the app. Temporary account deactivation, disabling, or “freezing” the app account does not qualify as account deletion. If certain data types are required to be retained for legitimate reasons such as security, fraud prevention, users must be clearly informed of such data retention practices. Developers are also required to provide account deletion URL for their apps under the new Data deletion questions within Data Safety form in the Google Play Console. The link points to a resource that provides users with information on account deletion, like steps to request account deletion, specification of data deleted and retained, and additional retention period if existed. The link will then be shown in the app's listing page in the Playstore along with a badge for account deletion feature in the Data Safety section. 
    - **What is the importance of the research to the field or specific industry**
        -  Whether apps provide an account deletion feature within and outside the app as per the requirement
        - identify different design patterns implemented by developers to comply with the policy
        - By studying this policy, we aim to discern/identify
            - what is the extent with which the policy has been effective?
            - what are the good and bad sides of the policy?
    - **what can it contribute to the existing literature?** 
        - This study is the first one to investigate the compliance of apps to a new developer policy focused on user data rights. 
        - Google has previously exercised other policies on the playstore platform upon developers. For instance, such as 
            - privacy and data handling where developers must disclose how they collect, store, and use user data, and comply with privacy regulations such as CCPA and GDPR.
            - Another policy example is content regulation where Apps must not contain hate speech, violence, adult content, or misleading information. No promotion of illegal activities (e.g., drug use, piracy). 
            - Third example is monetization policy such as subscription  models should clearly disclose pricing and cancellation options. Ads must comply with guidelines (e.g., no deceptive ads, no forced clicks).
        - So, it is not new for developers to find themselves keeping a tab on app store policies. Account deletion policy is another new one, that it's been out there for a year now and has not been studied in terms of compliance yet. 
- Graphics
    - Google Play Console showing the data safety questions for adding account deletion URL
    - timeline of the policy from announcement
    - playstore screenshots of how it looks after the policy enforcement
        - PS: not available in the web playstore

# Research Objectives
- investigate account deletion feature designs of apps in playstore
-  

# Study Design (methodology)
- data collection
    - table for apps used for this study (5 apps * 10 domains = 50 total apps)
    - categories/apps selected based on what,
    - screenshot collection and when was it collected
- app UI analysis method
    - an example of how we labeled information shown to users on account deletion (lined web resource)
- outside app analysis method
    - an example of how we labeled information shown to users on account deletion (lined web resource)

- `graphics`
    - flow diagram

# Results
- account deletion feature option
    - inapp and link for outside app
    - special cases for in-app 
    - special cases for outside app
- discoverability of in-app deletion feature
- distinct types of information shown to users
    - in-app vs outside app (#apps)
- dark patterns examples
- account deletion patterns

# Future Works
- expanding the study on larger set of apps (>1K)
    - first for outside the app links, extracting using automatic scripts
- user study on the identified patterns, and to what extent they are satisfied with the current 
    - account deletion patterns
    - account deletion dark patterns

# Research Impact

# Conclusion

# References

# Acknowledgement
I want to thank my advisor for his unwaivering support throughout the research. 

# Poster Resources

## [Play Console Help - Account Deletion Requiremen](https://support.google.com/googleplay/android-developer/answer/10144311?sjid=2204949969047674841-NC&visit_id=638791609886248022-186761888&rd=1#account_deletion)
    - Users must have a readily discoverable option to initiate app account deletion from within your app and outside of your app (for example, by visiting your website). 
    - A link to this web resource must be entered in the designated URL form field within Play Console.
    - When you delete an app account based on a user’s request, you must also delete the user data associated with that app account. Temporary account deactivation, disabling, or “freezing” the app account does not qualify as account deletion. If you need to retain certain data for legitimate reasons such as security, fraud prevention, or regulatory compliance, you must clearly inform users about your data retention practices (for example, within your privacy policy).

## [Timeline information](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en)
We anticipate the following timeline for roll-out in Play Console and Google Play. Note that this is subject to change; updates will be posted in this article.

- In `early 2024`, Google Play users will begin to see reflected changes in your store listing where they can:
    - view privacy control features your app offers with the refreshed data deletion badge in the Data safety section on your app’s store listing; and
    - control their data by following your links in the Data deletion area, where they can submit requests to delete their account and/or other data where applicable.
You can expand the section below to see how this may look to users in your store listing if you support account deletion.

- `April 2023`: We `announced the new account deletion requirements` and `added the new Data deletion questions within your Data safety form`. You can find this form on the App content page in Play Console.
    - You can now fill out and submit the form to receive early feedback on identified issues. Complete these questions early to make sure your information is reviewed and approved before the feature launches to consumers next year.
    - If there are issues with your answers to the Data deletion questions in your Data safety form, new submissions and app updates will be rejected in Play Console. You can temporarily proceed with app and Data safety form updates by clearing your responses to the Data deletion questions.
- `December 7, 2023`: `Deadline` to complete the Data deletion questions. 
    - Without an extension (available now within Play Console), app updates will require completed Data deletion questions in your Data safety form. You will no longer be able to publish a new app or app update if these questions are incomplete or have unaddressed issues.
    - If you need more time to complete the Data deletion questions of the Data safety form, you can request an `extension to May 31, 2024`.
    - Early next year: Users can `start to see the new data deletion badge `and Data deletion area on your app’s store listing in Google Play.
    - The previous data deletion badge will be removed and no longer shown for all apps.
    - In order for your app to show the new badge, you must have an approved Data safety form, including the Data deletion questions in Play Console.
- `After May 31, 2024`: Non-compliant apps may face additional `enforcement actions` in the future, such as the removal of your app from Google Play.

