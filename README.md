# crystal-karvonen

## Final Project Enhancement

### Enhancements Implemented

- Markdown support
- Categories and filter

### Video Demonstration

https://youtu.be/3LE4xMlpasE

### Features Added

- Drop down when making a post that allows user to select category for their post
- Filter buttons at the top of the page that allow the user to only see posts from a selected category
- Markdown support -- if a user types **word**, the word will be bolded on their post. They can also use headers, italics, lists, and links

### Technical Implementation

- Files changed- Home.jsx, EditPost.jsx, CreatePost.jsx, api.js, server.js, PostDetail.jsx, PostForm.jsx, PostCard.jsx.
- Packages added- remove-markdown, react-markdown, remark-gfm
- Biggest challenge- Knowing which files needed to be changed for each implementation. I used the google dev tools a lot to trace error messages and see which files were the issue. 

### New Dependencies

### New Dependencies

- react-markdown - Passes markdown text and renders it as react components
- remark-gfm - Adds GitHub Flavored Markdown (GFM) support for features like strikethroughs and tables
- remove-markdown - Strips markdown formatting syntax symbols to display plain text on post cards

### Setup Instructions

1. Install the back-end dependencies in the project root: `npm install`
2. Install the front-end dependencies: `cd client`, then `npm install`
3. Create a `.env` file in the project root with `MONGO_URI`, `JWT_SECRET`, and [any variables your enhancements add]
4. Start the back end in the project root: `npm run server`
5. Start the front end in a second terminal: `cd client`, then `npm run dev`
