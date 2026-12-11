# Security policy

## Reporting a vulnerability

Please report security problems privately. **Do not open a public issue, discussion or pull request.**

Use either:

- **GitHub private vulnerability reporting:** on the affected repository, go to **Security → Report a vulnerability**.
- **Email:** security@brishstack.com

Include:

- the affected package and version;
- what an attacker can do, and under which conditions;
- steps or a minimal example that reproduces it.

## What happens next

- We acknowledge your report within **3 working days**.
- We confirm or rule out the problem, and agree a disclosure date with you, within **10 working days**.
- Fixes are released as soon as they are ready, with a GitHub security advisory. We credit you in the advisory unless you ask us not to.

Please give us a reasonable chance to release a fix before disclosing the problem publicly.

## Supported versions

| Package version | Security fixes |
| --- | --- |
| Latest `0.x` minor release | Yes |
| Older `0.x` releases | No; please upgrade |

After `1.0.0`, the latest minor release of the current major version and of the previous major version receive security fixes.

## Scope

In scope: code published from BrishStack repositories, including `@brishstack/*` npm packages.

Out of scope: vulnerabilities in third-party dependencies of your own project, and issues that need an already-compromised machine or browser.
