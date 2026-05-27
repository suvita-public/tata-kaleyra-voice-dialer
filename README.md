# Tata Kaleyra Voice Dialer

> A SurveyCTO field plug-in that initiates Tata Kaleyra click-to-call from within a SurveyCTO form, connecting the surveyor and respondent through a masked bridge call.

[![Download now](extras/download-button.png)](https://github.com/suvita-public/tata-kaleyra-voice-dialer/raw/main/tata-kaleyra-voice-dialer.fieldplugin.zip)

![Tata Kaleyra Voice Dialer plug-in UI showing surveyor and respondent numbers with a Dial button](extras/tata-kaleyra-call.png)

---

> **Wrong platform?** This plug-in is for **Tata Communications Kaleyra** accounts — the platform at `voice.kaleyra.com`. If your Kaleyra account is the self-serve platform at `kaleyra.io`, this plug-in will not work for you. Use the [Kaleyra.io Dialer](https://github.com/suvita-public/surveycto-kaleyra.io-dailer) instead.

---

## Description

This plug-in allows enumerators to place masked click-to-call calls directly from within a SurveyCTO form using [Tata Kaleyra](https://voice.kaleyra.com). When the enumerator taps **Dial**, Kaleyra calls the surveyor's number first and then bridges the call to the respondent — keeping both numbers private.

The plug-in supports the `text` field type and stores the API response as structured JSON in the field value, accumulating multiple call responses if the enumerator dials more than once in the same field.

---

## Features

- Initiates click-to-call via Tata Kaleyra's API directly from SurveyCTO Collect
- Calls the surveyor first, then bridges to the respondent — masks both numbers
- Validates Indian phone numbers (10-digit or 12-digit starting with 91)
- Accumulates multiple call responses in the same field — useful when a call needs to be retried
- Supports optional caller ID, retry count, and callback URL
- Optionally hides the respondent number from the enumerator using the `displaynumber` parameter
- Disables the Dial button while the call is being initiated to prevent duplicate requests
- Works on SurveyCTO Collect (Android). **Does not work on web forms** due to browser CORS restrictions on direct API calls.

---

## How to use

Download [tata-kaleyra-voice-dialer.fieldplugin.zip](https://github.com/suvita-public/tata-kaleyra-voice-dialer/raw/main/tata-kaleyra-voice-dialer.fieldplugin.zip) from this repository and attach it to your SurveyCTO form. Supply the correct parameters in the `appearance` column (see below).

Refer to the test form in [extras/test-form](https://github.com/suvita-public/tata-kaleyra-voice-dialer/tree/main/extras/test-form) for a ready-to-upload example.

---

## Required Parameters

| Parameter | Description |
|---|---|
| `apiKey` | Your Tata Kaleyra API key. Found in your account settings at `voice.kaleyra.com`. Note the capital K. |
| `fromNumber` | The surveyor's phone number. Should be 10 digits or 12 digits starting with 91. Pull this from a preloaded field or a previous input. |
| `toNumber` | The respondent's phone number. Same format as `fromNumber`. |

---

## Optional Parameters

| Parameter | Description |
|---|---|
| `callerid` | A specific caller ID to display to the respondent. If not provided, Kaleyra uses the default number on your account. |
| `retryCount` | Number of times Kaleyra should retry the call if the first attempt fails. |
| `callbackurl` | A URL Kaleyra will POST call status updates to after the call ends. |
| `displaynumber` | Set to `0` to hide the respondent's number from the enumerator on screen. Useful when pulling numbers from a preloaded dataset. |

---

## Example

```
custom-tata-kaleyra-dialer(
  apiKey='your-api-key',
  fromNumber=${surveyor_number},
  toNumber=${respondent_number}
)
```

---

## Tata Kaleyra API Credentials

Log in to your account at [voice.kaleyra.com](https://voice.kaleyra.com) and go to **Settings -> API**. You need your **API Key**.

> These credentials are passed as appearance parameters in the XLSForm. For production use, consider SurveyCTO server-managed parameters to avoid credentials appearing in the form file itself.

---

## Output Format

The plug-in stores responses as a JSON object with a `plugin_response` array. Each dial attempt appends a new entry, so multiple calls in the same session are all captured.

```json
{
    "plugin_response": [
        {
            "status": "success",
            "message": "Call initiated"
        }
    ]
}
```

If the API response cannot be parsed as JSON, it is stored as a `ParseError` entry so the field value never breaks downstream parsing.

---

## Project Structure

```
tata-kaleyra-voice-dialer.fieldplugin.zip
|-- manifest.json       # Plug-in metadata: name, author, version, supported field types
|-- template.html       # UI layout: surveyor/respondent numbers and Dial button
|-- script.js           # Core logic: validates numbers, calls Kaleyra API, saves response
`-- style.css           # Styling for the plug-in container, button, and response textarea
```

To edit the plug-in, unzip the file, make your changes, and re-zip all four files (not the folder — the four files directly) into a new `.fieldplugin.zip`.

---

## Limitations

- **Android only.** Web forms block direct API calls due to browser CORS policy.
- **Indian phone numbers only.** The plug-in validates for 10-digit or 12-digit numbers starting with 91. Numbers in other formats will return a validation error.
- **Tata Kaleyra only.** This plug-in uses the `api-voice.kaleyra.com` endpoint. It will not work with the self-serve Kaleyra.io platform. See the [Kaleyra.io Dialer](https://github.com/suvita-public/surveycto-kaleyra.io-dailer) for that platform.
- **No automatic dial.** The enumerator must tap the Dial button manually.
- **Requires SurveyCTO Collect 2.70.2+.** Older versions do not support custom field plug-ins.

---

## Contributing

Pull requests are welcome. To contribute:

1. Fork this repository
2. Create a branch: `git checkout -b your-feature-name`
3. Edit the source files inside the zip (unzip, edit, re-zip)
4. Test on a real SurveyCTO form on Android before submitting
5. Open a pull request with a clear description of what changed and why

For bugs or feature requests, open an issue on GitHub.

---

## More Resources

- **SurveyCTO field plug-in developer documentation**
  [https://github.com/surveycto/Field-plug-in-resources](https://github.com/surveycto/Field-plug-in-resources)

- **Using field plug-ins in SurveyCTO forms**
  [https://docs.surveycto.com/02-designing-forms/03-advanced-topics/06.using-field-plug-ins.html](https://docs.surveycto.com/02-designing-forms/03-advanced-topics/06.using-field-plug-ins.html)

- **Tata Kaleyra API documentation**
  [https://voice.kaleyra.com](https://voice.kaleyra.com)

- **Kaleyra.io Dialer** (for kaleyra.io users)
  [https://github.com/suvita-public/surveycto-kaleyra.io-dailer](https://github.com/suvita-public/surveycto-kaleyra.io-dailer)

---

## License

MIT License. See [LICENSE](LICENSE) for details.
