# Web Technology Lab Exercises

This repository contains HTML exercises for Web Technology Lab L49-L50.

## Files

- `lab-1 [4-12-2026]/index.html` — A basic personal webpage with a heading, introduction, image, subject and hobby lists, and a Google link.
- `lab-1 [4-12-2026]/form.html` — A student information form with name, email, age, gender, favourite subject, Submit, and Reset controls.

## Run in a browser

From the repository root, start a local server:

```bash
python3 -m http.server 8080 --directory "lab-1 [4-12-2026]"
```

Open either page:

- Webpage: <http://localhost:8080/>
- Student form: <http://localhost:8080/form.html>

Keep the terminal running while viewing the pages; press `Ctrl+C` to stop the server. In GitHub Codespaces, open port `8080` in the **Ports** tab and use its forwarded URL instead of `localhost`.

## Add screenshots and a GIF

Create a `screenshots` folder in the repository root and save your output images there. For example:

```text
screenshots/
├── index-output.png
└── form-submission.gif
```

Add these Markdown lines to display the files in this README (adjust the filenames if yours differ):

```markdown
![Output of index.html](screenshots/index-output.png)

![Form submission demonstration](screenshots/form-submission.gif)
```

