Give us another chance! An Analysis of Account Deletion Feature Requirement in Apple App Store Apps
---

This repository contains the supplementary dataset and the analysis conducted for this study. The repository is structured as follows: 

- [discovery of the account deletion feature](./Analysis/feature-discovery.xlsx) which includes
    - `variations in the naming` of the deletion option
    - `navigation paths` from the app's home page to the deletion option page
    - `distance of the deletion option` from the app's home page based on total number of clicks required to reach the option

- [completion process for account deletion](./Analysis/feature-completion.xlsx) which includes
    - `information provided to users` throughout the account deletion process, e.g. consequences of account deletion
    - `in-app notifications` acknowledging the user's request to deletion their account, e.g. in-app toasts *"Account deletion is in queue"*
    - `outside the app confirmation` of receiving user's request to deletion their account, e.g. email confirmation

- [classification of the account deletion feature implementation](./Analysis/deletion-feature.xlsx)
    - `granular designs` involved in the deletion feature implementation, e.g. sending the user a confirmation link
    - `deletion feature classification` on more broader categories with intermediate steps involved in the deletion (e.g. provide a reason for deletion)

- [classification of the account deletion UI into dark patterns](./Analysis/dark-patterns.xlsx)
    - detailed classification of dark deletion design patterns

- [account deletion screenshots](./Screenshots/)
    - contains all the screenshots of the apps showing account deletion from home page to the end of the deletion on the app (or external app like email app)