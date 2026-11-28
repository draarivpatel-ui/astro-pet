# Security policy

AstroPet is a static browser companion and a local Tkinter desktop runner. It has no network service and no runtime package dependencies.

## Supported versions

| Version | Supported |
| --- | --- |
| Latest `main` | yes |

## Reporting a vulnerability

Report suspected security vulnerabilities privately through GitHub's security advisory form:

https://github.com/draarivpatel-ui/astro-pet/security/advisories/new

Do not open a public issue for a security problem. Include the affected file, the browser or operating system, steps to reproduce, and whether the issue affects the browser page, the desktop runner, or both.

We aim to acknowledge reports within 3 business days, complete an initial triage within 14 days, and release a fix or mitigation within 90 days when a report is confirmed. Please keep the report private while coordinated disclosure is underway.

## Scope

In scope are unsafe DOM injection paths, unexpected network access, untrusted-file handling in the desktop runner, and repository or workflow misconfiguration that could affect users. Denial of service caused only by a user stopping their own local companion is out of scope.
