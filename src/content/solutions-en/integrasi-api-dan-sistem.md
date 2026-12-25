---
urlSlug: api-and-system-integration
title: System Integration for CRM and CMS
label: System integration
description: Discuss connecting your website to your CRM or CMS. Prepare a sample data flow and API documentation so Megalogic can review the connection options.
intro: Megalogic can help sales teams and content managers integrate a web app with the CRM or CMS they already use.
evidence: In the Travens Mobile project in the Megalogic portfolio, the sign-in screen offers Google and Facebook account options. This image is an example of two services meeting on the user's side. For CRM and CMS needs, see the integration scope Megalogic covers.
source:
  label: See the integration scope on the Megalogic home page
  url: https://megalogic.id/en#features
preparation: Prepare the system names and versions, any available interface documentation, and made-up sample data before and after it is moved. Remove credentials and customer data from the consultation material.
faq:
  - question: Can every CRM or CMS be connected through an API?
    answer: It depends on which functions the vendor exposes and which permissions your company holds. Ask the vendor whether the data you need can be read or updated through the API on the plan you use.
  - question: What if staff update the same data in two apps?
    answer: Choose a reference app for each field. For example, the marketing team can manage offer titles in the CMS, while sales staff manage lead status in the CRM.
  - question: Do we need to provide system access for the first consultation?
    answer: Start with public documentation and sample data. Show the steps staff take and the result you expect. Access for testing can be discussed once the scope is clear.
  - question: How do we test a failed submission?
    answer: Prepare a scenario where the target app has not responded. Agree on the signal officers will see, how to check whether the data arrived, and the steps to resend it without creating duplicate records.
---

If you are looking for a ready-made CRM rather than an integration project, see [Omniflow-CRM](https://omniflow.id/en/modules/xrm).

## When website inquiries are still copied into the CRM

A prospective buyer fills in a form after reading an offer page. A staff member then opens the email, looks up the offer title in question, and copies the entries into the sales record. If the title on the website changes, staff may struggle to find the offer the buyer looked at yesterday.

Start the system integration discussion from one inquiry like that. Mark the fields entered by the visitor, the details that come from the content management system (CMS), and the decisions that only staff may enter in the customer relationship management system (CRM).

## Options to check before connecting systems

- **Field mapping.** Match the offer code on the website with data the target app recognizes. Check what happens if a visitor skips optional fields.
- **Direction of changes.** Decide whether the website only needs to send the inquiry or also needs to read back its handling status.
- **How data is exchanged.** If an application programming interface (API) is available, review its documentation, usage limits, and required permissions with the system vendor.
- **Handling exceptions.** Decide where staff can see pending submissions and when they need to contact the app's administrator.

Compare test results with the records staff normally create by hand. Also use the example of a past buyer asking about a new product, so the team can decide when an inquiry should be added to an existing contact.
