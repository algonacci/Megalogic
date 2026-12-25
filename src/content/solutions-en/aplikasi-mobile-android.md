---
urlSlug: android-app-development
title: Mobile and Android App Development
label: Mobile and Android apps
description: Build Android and mobile apps for field teams or customers. See the LPPOM MUI and Travens Mobile examples, then discuss your workflow with us.
intro: Megalogic builds mobile apps for work that follows people into the field or has to be finished straight from a phone. We start by asking who will use the app and which task it has to get done.
evidence: The LPPOM MUI app is a project in the Megalogic portfolio. Its screens show a halal product search by product name, manufacturer, or certificate number, along with service and news menus.
source:
  label: Read LPPOM's note on searching through Android
  url: https://halalmui.org/cek-titik-kritis-halal-camilan-lebaran-2/
preparation: Prepare the one task people most often complete on a phone, the devices your team uses, and signal conditions in the field. Bring the screens or forms you use now, if you have them.
faq:
  - question: Does Megalogic build Android and iOS apps?
    answer: The target platform is decided by the devices your users carry. Megalogic can discuss technology options for Android and other devices based on the project's needs. Mobile app examples in the Megalogic portfolio are LPPOM MUI and Travens Mobile.
  - question: Does a mobile app have to work without a signal?
    answer: Not always. On-device storage is worth discussing if field work often loses connection. Decide which data may be stored temporarily, when it is sent to the server, and how users confirm that a submission was received.
  - question: How does a mobile app connect to the data in a web app?
    answer: A mobile app can read and send data through the same service as the web app. This is discussed together with the available system documentation, who manages the data, and the user access rules.
  - question: Does every task need to become a mobile app?
    answer: No. If the work only happens at an office desk, a web app that opens on a phone may be enough. A mobile app makes more sense when the work needs the camera or location, or is done repeatedly away from the office.
---

## Pick the work that truly needs a phone

Phones suit work done on the move. Field officers may need to photograph crop conditions, log visits, or check task status before returning to the office. Customers may want to check service availability and see the status of their request without opening a computer.

In the Megalogic portfolio, <span lang="id">LPPOM MUI</span> is an Android app for searching halal products by product name, manufacturer, or certificate number. Travens Mobile shows destination recommendations, trip plans, and a payment screen. Both show how a single task can be organized into a few screens that are easy to reach on a phone.

## Features to discuss for a mobile app

- **Search and data lists.** Decide which keywords users usually type and what information should be visible before they open a single result.
- **Short forms.** Phone forms should follow the order of the work in the field. If the work uses the camera or location, the permission prompts and what happens when permission is denied need to be designed.
- **Status and notifications.** Users need to know whether their submission was received, is under review, or needs more details. Notifications can be discussed once the main flow is clear.
- **Temporary storage.** Store data on the device only when needed, then decide when it is sent and how users check the result.
- **Connection with the web app.** Office staff can use a web app to review the same data. Decide which parts may be read and changed from each device.

## Choose platform and technology based on your users

Ask which devices your team and customers actually use before picking a platform. If only a small share of users carry other devices, the release order can be discussed separately. Platform and technology choices are made once user needs are clear. The list of technologies Megalogic supports is on our home page.

Also bring sample data and the systems already running. If the mobile app will later need to read data from a web app or CRM, include any available API documentation. For integration needs, see [our API and system integration solution](/en/solutions/api-and-system-integration).

## Test on the devices people use every day

Run the first version on the phones your future users normally carry. Try filling in a form one-handed, open the keyboard, then check whether the next button is still within reach. Cut the connection in the middle of a submission and see what the app shows once it reconnects.

Also test data changes from the staff side. For example, an officer changes a status in the web app while a user has the same screen open on a phone. Write down what the user should see and when the change should appear.

## Examples and next steps

For more specific use cases, read [mobile apps for institutions](/en/solutions/certification-and-public-service-app) and [travel and booking apps](/en/solutions/travel-and-booking-app). The guide <a href="/blog/tahapan-pembuatan-aplikasi-mobile" hreflang="id">stages of building a mobile app</a> (in Indonesian) can help you prepare material for the discussion.

Prepare one task, a list of devices, and sample data. [Contact the Megalogic team](/en/contact) to discuss your mobile or Android app needs. [Consultation options and pricing](/en/pricing) are available if you need a written analysis.
