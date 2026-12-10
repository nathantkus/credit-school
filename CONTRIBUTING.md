# Helping with Kiminai School

Thanks for wanting to make this better. The most useful help is pointing out mistakes.

## Report a mistake

Open an issue at https://github.com/nathantkus/credit-school/issues and include:

- the school and lesson (the lesson's title, or the address in your browser, like `#/l/m12-l3`)
- what is wrong, and what you think is right
- a source if you have one (a regulation, a form's instructions, official docs, a paper)

Facts that change over time (rates, rules, model names, prices) are dated in the lessons. A newer source is always welcome.

## Change a lesson yourself

1. Fork the repository and run it locally: `python3 -m http.server 4210`
2. Read `docs/AUTHORING.md` (and `docs/AUTHORING-TECH.md` for the Software and AI schools)
3. Edit the lesson in `content/modules/`
4. Run `node tools/validate.mjs`. It must finish with 0 errors
5. Open a pull request saying what you changed and why, with sources

By sending a change you agree that it is shared under the same licenses as the project: MIT for code, CC BY 4.0 for content.

## Ground rules

- Keep it visual: a figure, a worked example and a check in every lesson
- Plain words first, the industry term second
- Every person, company and number in an example stays fictional
- No advice dressed as fact: say what the rule is and where it comes from
