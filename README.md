# Meeting Decision Log

![Screenshot of the example running in the browser](docs/preview.png)

Turn structured meeting notes into a decision log with owners and due dates for follow-up actions.

[Live demo](https://skdas20.github.io/meeting-decision-log/) · [Usage guide](docs/usage.md)

## How do I try the example?

Open the demo, select **Load example**, then **Build decision log**. The export separates decisions from tasks and identifies exactly who owns each action.

## Features

- Explicit owners and validated calendar dates.
- Separate decisions and actions in a portable handoff.
- Local processing and Markdown export with no sign-in.

## How do I run my own copy?

Use this GitHub template and clone your copy. Run `npm run build` using Node.js 24 and serve `out/` with any static server. There are no runtime packages.

## FAQ

**What are the limits?** This formats text you supply. It does not transcribe meetings, assign tasks in external systems, or notify people.

**Where is my data sent?** Text stays in this browser tab and clears when you reload. Download a copy before leaving.

**How do I hide the credit?** Clear **Show template credit**. It also removes the credit line from future exports. Please keep it if you can.

## Built with this template

- [Official example](https://skdas20.github.io/meeting-decision-log/)

Have an adaptation to share? Open a PR with a public link and a sentence describing it.

[MIT](LICENSE)
