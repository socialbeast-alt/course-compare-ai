# Guide

## Compare courses
1. Type what you want to learn, such as `python` or `web, react`.
2. Choose your level and budget in USD.
3. Tick two or more courses to see them side by side.

Use "Add a course you are considering" to compare real courses. They are saved only in your browser.

## How the score works
| Part | Points |
|---|---|
| Share of your goal words found in course topics | up to 45 |
| Level matches | 20 |
| Price within budget | 20 |
| Rating out of 5 | up to 15 |

## Add a course
Add an object to `courses.js`:
```js
{name:"Course name", level:"beginner", topics:["python"], price:0, hours:10, rating:4.0}
```
`level` is `beginner`, `intermediate` or `advanced`. Only add data you are allowed to reuse, and link the source in your pull request.

## Files
- `index.html`: the page
- `compare.js`: scoring and ranking
- `courses.js`: course data
- `test.js`: tests

## Limits
Goal matching uses whole words. `js`, `py` and `ml` are understood; other short forms are not.
