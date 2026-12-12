# Email alerts for new chat messages

When a visitor sends you a chat message, you get an email with their name,
their email and their message. Hit Reply in your mail app to answer them by email,
or open the inbox page to answer in the chat.

To stop a chatty visitor from flooding you, you get at most one email per
conversation every 10 minutes.

Setup takes about 10 minutes and is free (Resend's free plan covers 100 emails a day).

## 1. Get a Resend API key
1. Go to https://resend.com and sign up **with the email address you want the alerts sent to**.
   Until you verify your own domain, Resend only delivers to the address you signed up with.
2. Open **API Keys** and click **Create API key**. Name it `portfolio`, choose "Sending access",
   and copy the key (it starts with `re_`). Keep it private.

## 2. Create the function in Supabase
1. In your Supabase project, open **Edge Functions**, then **Deploy a new function**, then **Via Editor**.
2. Name it `notify-owner`.
3. Delete the sample code and paste in everything from `supabase/functions/notify-owner/index.ts`.
4. Click **Deploy function**.

## 3. Add the two secrets
In **Edge Functions**, open **Secrets** and add:

| Name             | Value                                   |
|------------------|-----------------------------------------|
| `RESEND_API_KEY` | the `re_...` key from step 1            |
| `OWNER_EMAIL`    | the email you signed up to Resend with  |

## 4. Call the function on every new message
1. Open **Database**, then **Webhooks**. If asked, click **Enable webhooks**.
2. Click **Create a new hook** and fill it in:
   - Name: `notify-owner`
   - Table: `messages`
   - Events: **Insert** only
   - Type: **Supabase Edge Functions**
   - Edge Function: `notify-owner`, method `POST`
   - Turn on the option to add the auth header with the service key, if offered.
     Supabase fills this in for you; you never copy the key anywhere.
3. Click **Create webhook**.

## 5. Test it
Open your site in a private window, start a chat with any name and email, and send a message.
The email should arrive within a minute. If it doesn't:
- check your spam folder;
- in Supabase, open Edge Functions, then `notify-owner`, then **Logs**, and look for "Resend error".
