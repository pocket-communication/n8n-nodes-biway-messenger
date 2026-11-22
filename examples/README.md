# Example workflows

Ready-to-import n8n workflows built with the Bi-way nodes and n8n's own nodes only. Each one opens
with a yellow note: how it works, its limits, its setup. White notes explain the main steps.

## Import a workflow

1. Install the `n8n-nodes-biway-messenger` community package (see the [main README](../README.md#installation)).
2. Open the JSON file on GitHub and download it (**Download raw file**), then in a new n8n workflow
   open the **⋯** menu › **Import from File…** (or copy the raw content and paste it on the canvas).
3. Select your credentials in the nodes that ask for one: **Bi-Way API**, and Google Sheets, SMTP,
   WooCommerce or Anthropic depending on the workflow.
4. Replace the placeholders, then publish the workflow.

Before you start: the workflows send by RCS, which needs an RCS agent launched by the French
operators (check it with the Bi-way node: **RCS Agent › Get Status**). Without one, set the channel
of their Bi-way nodes to your SMS channel, and Content to Text where they send a card; the buttons
are then left out.

Placeholders: `YOUR_SHEET_ID`, `team@example.com` and the other `@example.com` addresses,
`https://g.page/r/YOUR_PLACE_ID/review`, `https://tracking.example.com/`, `https://www.example.com`,
`YOUR_EVENT_ID`, `YOUR EVENT` and `YOUR VENUE`.

## The workflows

| Workflow | What it does | For |
|---|---|---|
| [Appointment reminder](appointment-reminder.json) | Every evening, reminds tomorrow's appointments from a Google Sheet by RCS with **Confirm**, **Cancel** and **Call me** buttons, or by SMS asking for YES or NO. A second entry point handles the answers: updates the sheet, answers the customer, emails the team for a cancellation or a call back. No online rebooking. | Practices, salons, garages, any business working by appointment |
| [Review request](review-request.json) | The day after a visit, asks for a rating from 1 to 5. Everyone who answers gets the link to your Google reviews; a 1 or 2 also gets an apology, and your team an email. Google does not allow asking only happy customers. | Shops, restaurants, services that live on their Google rating |
| [Order notifications](order-notifications.json) | When a WooCommerce order is completed, sends an RCS card with a **Track my parcel** button, or an SMS with the tracking link. | Online shops on WooCommerce |
| [Inbound reply to team inbox](inbound-to-team-inbox.json) | Emails every typed customer message to the billing, delivery or customer service inbox, chosen by keywords. | Teams answering customers from their usual inbox |
| [Form to welcome message](form-welcome-message.json) | An n8n form creates or updates the contact in Bi-way, recognized by phone number, and sends a welcome message. | Newsletters, loyalty programs, events |
| [Weezevent ticket holders](weezevent-ticket-holders.json) | Every 15 minutes, saves the new participants of a Weezevent event as contacts and sends them their practical information: an RCS card, or an email when the registration form does not ask for a phone number. | Event organizers selling on Weezevent (Weezevent API access needed) |
| [Branching survey](branching-survey.json) | Sends a survey written in a Google Sheet to a customer panel by RCS, after asking whether they agree to answer. Bi-way runs the branches, n8n files each answer, and an AI model reads typed replies: it files them, notes questions and callback requests for your team, or ends the survey for someone it does not concern. Every message is logged, and the team gets a daily summary. | Shops and services collecting customer feedback without a survey tool (Anthropic API key needed) |

## Using several workflows together

Bi-way sends every received message to every workflow that listens to it. **Appointment reminder** and
**Review request** each keep only their own answers; **Inbound reply to team inbox** skips button
taps, but it does email typed answers such as YES or a rating: extend its **Only typed messages**
filter if your team should not get them, typed survey answers included. **Branching survey** only
handles the people of its panel, and keywords are shared by the whole Bi-way account: give each survey
its own code in **Prepare the templates**. If you add your own buttons, give them keywords of their
own, and use the **Button Keywords** option of the trigger to start a workflow only for them.

## Branching survey: the Sheet

- **Questions**: one row per step, with `Step`, `Question`, `Type` (choice, open or end), `Choices` and
  `Next` (both separated by `|`); **Build the survey** fills `Template ID` and `Keywords`. The first row is
  the first message: the example asks whether people agree to answer. A row of the type end closes the
  survey: `END` sets the status Completed, another end row its own name (`DECLINED` gives Declined).
  Start from [the example](branching-survey-questions.csv).
- **Panel**: `Phone` (international format, column in plain text), `First name`, `Last name`, `Status`,
  `Notes`, `Updated`. A column per question, and `Call back`, appear with the first answers.
- **Log**: empty at first; n8n adds one line per message, both ways.
- **Conversations**: `=QUERY(Log!A:H, "select * where A is not null order by B, C, H", 1)` in A1 shows the
  Log by person, in order. In a Sheet with a decimal comma, write `;` instead of `,`.

## Screenshots

The workflows as they open in the n8n editor.

### Appointment reminder

![Appointment reminder: the daily reminder from Google Sheets, then the Bi-way Trigger receives the answer and a Switch routes it to the sheet, the customer and the team](images/appointment-reminder.png)

### Review request

![Review request: a daily request for a rating, then every rating gets the review link, and low ratings also alert the team](images/review-request.png)

### Order notifications

![Order notifications: WooCommerce trigger, completed orders only, tracking link, then the Bi-way card](images/order-notifications.png)

### Inbound reply to team inbox

![Inbound reply to team inbox: the Bi-way Trigger, typed messages only, then an email per team](images/inbound-to-team-inbox.png)

### Form to welcome message

![Form to welcome message: an n8n form, the contact saved in Bi-way, then the welcome message](images/form-welcome-message.png)

### Weezevent ticket holders

![Weezevent ticket holders: the Weezevent API call, the contact saved in Bi-way, then an RCS card or an email](images/weezevent-ticket-holders.png)

### Branching survey

![Branching survey: the build of the templates, the daily send to the panel, the Bi-way Trigger filing each answer, the AI reading typed replies, and the daily summary](images/branching-survey.png)
