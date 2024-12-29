# Google's Policy on Account Deletion 

## Outside the app
- Users must have a readily discoverable option to initiate app account deletion from within your app and `outside of your app (for example, by visiting your website). A link to this web resource must be entered in the designated URL form field within Play Console`.
    - provide `a web link resource where users can request app account deletion and associated data deletion`. You have the opportunity to show users if you delete other data too.
- Note: The `console has two options: data deletion and account deletion` URLs for app publish setup. So the appstore listing for the app will show both URLs under Data Safety.

## Paper Draft 
Besides hosting the account deletion feature on apps, Google's policy also requires developers to provide a link on the console under Data Safety section before publishing an app. The policy states that the link resources should enable users to request account deletion (and associated data deletion). Under developer's console, it is mentioned that the link should prominently display the steps users should take to request account deletion and specify types of data kept or deleted including any retention period. In response, Google provides a "data deletion badge" on the Data Safety on the app's store listing with the provided link shown to users under "Account deletion" section. For each of our apps, we looked for the corresponding badge and the content of the provided deletion link. Our findings are as follows:

When it comes to offering a public URL for users to exercise account deletion outside the app, majority of our apps either partly fulfill the requirement or trick users just to bypass the requirement. Table~\ref{} summarizes different patterns our apps employ to fulfill the account deletion feature compliance outside the app. Four apps do not any links and two apps lead to their respective privacy policies that do not address account deletion at all, thereby violating the policy. 14 apps partly fulfill the condition by providing deletion steps within the app, without offering any solution to submit a deletion request outside the app. Two apps ask users to call the customer support, one app asks users to send an email clearly providing user information and the type of request to implement. One app provides a link takes to YouTube video showing account deletion procedure in the app. Only five apps fully comply with Google's additional link requirement, where the link leads to a page where users can read about the accoutn deletion process on the app as well as request for account deletion outside the using a form interface. 







# Google also requires account deletion feature

## [Policy announcement: April 5, 2023](https://support.google.com/googleplay/android-developer/answer/13411745)
- To give users more control over their data, we're introducing a new account deletion requirement under our User Data policy. If your app allows users to create an account, then it must also allow users to request for their account to be deleted in the app and through a web resource. 
- All developers must also update their Data safety form in Play Console, where some information may be displayed on your app’s Data safety section on Google Play. Learn more in our Help Center and blog.

## [Understanding Google Play’s app account deletion requirements](https://support.google.com/googleplay/android-developer/answer/13327111?sjid=3269338945200515978-NC)
- If your app enables account creation, you must:
    - provide users with an in-app path to delete their app accounts and associated data; and 
    - provide a web link resource where users can request app account deletion and associated data deletion. You have the opportunity to show users if you delete other data too.
- In early 2024, Google Play users will begin to see reflected changes in your store listing where they can:
    - view privacy control features your app offers with the refreshed data deletion badge in the Data safety section on your app’s store listing; and
    - control their data by following your links in the Data deletion area, where they can submit requests to delete their account and/or other data where applicable.

You can expand the section below to see how this may look to users in your store listing if you support account deletion.

![alt text](../img/google-acc-deletion-policy-timeline.png)

- Timeline Summary
    - announced the policy in April, 2023



### FAQs on Account Deletion feature

**-2. What if my app can be used without creating an app account?**
If your app offers account creation in any part of the app experience, then you still need to offer app account deletion even if some features can be accessed without an account.

**-1. Do users need to be able to complete their account deletion request solely within the app experience?**
A full end-to-end mobile first account deletion can be a great user experience. However, we understand that this may not yet be feasible for some developers, so we’re giving you options on how to meet this requirement. As an alternative, you can choose to provide a link within your app that takes users to your app account deletion web resource.

**0. What types of user data are in scope to be deleted?**
When you delete an app account based on a user’s request, you must also delete the user data associated with that app account. It is possible that your app may need to retain certain data for legitimate reasons such as security, fraud prevention or regulatory compliance.  Examples of user data include: personal and sensitive user data, personally identifiable information, financial and payment information, authentication information, phonebook, contacts, device location, SMS and call-related data, health data, Health Connect data, inventory of other apps on the device, microphone, camera, and other sensitive device or usage data. All user data indicated as collected in your data safety section is within scope. Those apps within highly regulated industries that require additional retention periods must clearly inform users within their data retention policies.

**1. Am I required to delete account data that was previously shared with a third party?**
If your app relies on service providers to process user data, you should delete the data from your own servers and request the service provider to do the same.

**2. How quickly should I fulfill users’ deletion requests?**
You should `let users know what to expect` and `complete their requests` within a reasonably quick `period of time`.  Make sure to check with your legal advisors as laws and regulations in some countries impose specific requirements and restrictions concerning data deletion and retention.

**3. Am I required to fill out account deletion questions within the Data safety form in Play Console?**
Yes, all developers will be prompted and required to answer a new set of questions in the Data safety form focused around deletion practices. If your app is within the scope of the policy requirements, you must disclose if your app provides account deletion and provide the web link within your Data safety form in Play Console. Some updates to your form will be reflected on your app store listing’s Data safety section.

**4. I offer a fully integrated in-app account deletion experience. Why do I still need to provide a link to a web resource?**
Some users may have already uninstalled your app or not be able to access your in-app experience for a variety of other reasons. We want to ensure that all users can still exercise control over their data by being able to go to the web link based deletion resource that developers provide. This means that your web resource should give users a way to request that their data be deleted without sending the user back to the app and requiring them to re-download it to submit their request.

**5. What are the requirements for the web link and resource?**
The weblink must be functional (for example, loads without error), relevant in scope (for example, the pathway to request account deletion should be prominently featured and easily discoverable on the page) and reference the app or developer name (that is, as it appears on your store listing in Google Play). The user must be able to request deletion of their account through the pathway. You can offer this in many ways, like an additional link that initiates account deletion, a customer service email or a form they can submit a request through. If the user needs to take additional steps before deleting their account (for example, canceling a subscription), this must be clearly outlined, and a support flow must be available for users to initiate. If you plan to use existing privacy or data retention policies to fulfill this requirement, the data deletion section should be highlighted and reasonably prominent (for example, through an anchor link).

**6. Are there any exemptions to this policy requirement?**
Permanently private and enterprise device management apps are exempt from this policy requirement. Please note if your app falls within a highly regulated industry (such as utilities, healthcare, or financial services, for example), it is permissible if you need to provide additional flows to facilitate account deletion requests to completion. As a reminder, accounts that are created and operated offline are not app accounts and do not fall within policy scope.

**7. What should my in-app deletion experience look like?**
The requirements for your in-app path to deletion should be intuitive for the user. Meaning, the pathway should be prominent (for example, within the account settings or a similar section). We recognize that there are many ways developers can implement this within their apps.

**8. What if my app functions on multiple non-mobile surfaces (for example: Android TV, Wear OS, or similar), how do these requirements apply?**
We understand that a non-mobile in-app account deletion experience can be challenging for both the developer and the user. That is why non-mobile apps do not have to provide an option to initiate app account deletion from within the app. They are still required to have a readily discoverable option to initiate account deletion outside the app (for example, by visiting your website), and they must enter a link to this web resource in the designated URL form field within Play Console. Common non-mobile app surface experiences can include those on: web, Android TV, Wear OS, and similar.


## [Account Deletion Requirement](https://support.google.com/googleplay/android-developer/answer/10144311?sjid=3269338945200515978-NC&visit_id=638700882132714009-3878812519&rd=1#account_deletion)
`If your app allows users to create an account from within your app, then it must also allow users to request for their account to be deleted`. Users must have a `readily discoverable option to initiate app account deletion from within your app` and outside of your app (for example, by visiting your website). `A link to this web resource must be entered in the designated URL form field within Play Console`.

When you delete an app account based on a user’s request, you `must also delete the user data associated with that app account`. Temporary account deactivation, disabling, or “freezing” the app account does not qualify as account deletion. If you need to retain certain data for legitimate reasons such as security, fraud prevention, or regulatory compliance, you must clearly inform users about your data retention practices (for example, within your privacy policy).

To learn more about account deletion policy requirements, please review this Help Center article. For additional information on updating your Data safety form, visit this article.