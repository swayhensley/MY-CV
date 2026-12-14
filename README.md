# Hensley Omondi | Senior Cloud & DevOps Engineer

Personal portfolio and CV site. **Live:** https://my-cv-nine-smoky.vercel.app/

A single-page static site with no build step and no third-party scripts, so it loads fast and deploys anywhere.

## What it shows
- Experience, with the Unda Bet cloud and DevOps lead role, Granular IT and Nairobi Garments
- Production projects with the stack, what each one does and live links
- Skills grouped by area, plus the AWS and Terraform portfolio I am building
- Credentials, and a downloadable resume (`Hensley_Resume.pdf`)

## Structure
| File | Purpose |
| --- | --- |
| `index.html` | The page: semantic HTML, SEO metadata, Open Graph tags and JSON-LD |
| `styles.css` | Ledger-page design: red margin rule, dotted leaders, double-rule totals; responsive, with a print stylesheet |
| `script.js` | Keeps the footer year current (page works without it) |
| `fonts/` | Self-hosted Zilla Slab and Public Sans (SIL Open Font License) |
| `resume.html` / `Hensley_Resume.pdf` | Printable resume and its PDF export |
| `vercel.json` | Clean URLs, caching and security headers (CSP, frame and referrer policies) |

## Run locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Regenerate the resume PDF
```bash
google-chrome --headless --no-pdf-header-footer --print-to-pdf=Hensley_Resume.pdf resume.html
```

## Deploy
Connected to Vercel. Every pull request gets a preview deployment, and merging to `main` publishes to production.

## Contact
Hensleyomondi@gmail.com · [LinkedIn](https://www.linkedin.com/in/hensley-omondi/) · [GitHub](https://github.com/swayhensley)
