Give us another chance! An Analysis of Apple's Account Deletion Feature Requirement in Mobile Apps
---

This repository includes the supplementary dataset and the detailed analyses conducted in this study. Its structure is as follows: 

- [1. Discovery of the account deletion feature](./Analysis/feature-discovery.xlsx) which includes
    - `variations in the naming` of the deletion option
    - `navigation paths` from the app's home page to the deletion option page
    - `distance of the deletion option` from the app's home page based on total number of clicks required to reach the option

- [2. Completion process for account deletion](./Analysis/feature-completion.xlsx) which includes
    - `information provided to users` throughout the account deletion process, e.g. consequences of account deletion
    - `intermediate steps` involved in the deletion process, such as asking users for deleting their accounts, etc
    - `in-app notifications` acknowledging the user's request to deletion their account, e.g. in-app toasts *"Account deletion is in queue"*
    - `outside the app confirmation` of receiving user's request to deletion their account, e.g. email confirmation
    - `apps with account deletion issues` describes challenges in completing account deletion in six of our apps
    - `completion notes` describes messages from the app developers confirming the successful completion of the requested account deletion.

- [3. Classification of the account deletion feature implementation](./Analysis/deletion-feature.xlsx)
    - `granular designs` involved in the deletion feature implementation, e.g. sending the user a confirmation link
    - `deletion feature classification` on more broader categories with intermediate steps involved in the deletion (e.g. provide a reason for deletion)

- [4. Classification of the account deletion UI into dark patterns](./Analysis/dark-patterns.xlsx)
    - detailed classification of dark deletion design patterns

- [5. Account deletion screenshots](./Screenshots/)
    - contains all the screenshots of the apps showing account deletion from home page to the end of the deletion on the app (or external app like email app)