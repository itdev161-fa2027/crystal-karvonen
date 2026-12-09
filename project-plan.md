# Final Project Plan

## Milestone 1: Plan

Path: B

### Enhancement: Markdown display

What the user will see: The user will have the ability to add text changes to their posts. They can add bold, italic, and linked words as well as lists and headings, by using additional symbols in their text. They will be able to see a preview of what the post will look like before they post it. 

Back-end changes: None

Front-end changes: I will need to change PostDetail.jsx to show the body as markdown, PostForm.jsx to add the preview, and PostCard.jsx to show a plain text preview without the symbols. 
New packages: react-markdown, remark-gfm

What I will test: 
- A link typed in markdown is clickable
- Lists display correctly
- Editing a post keeps the formatting correct
- The preview updates as the user types


### Enhancement: Post categories

What the user will see: The user will be able to select a tag from a dropdown box that gives a rough idea of what their post is about. Then on the home page, they will be able to choose a category while viewing posts and filter all of the posts to only show posts with the selected category. Or they can choose to see all of the posts.

Back-end changes: Adding a category field to the Post schema and adding an enum with the categories. The POST and PUT routes will need to have category added to the validation. Will need to update GET /api/posts to filter by query parameter.

Front-end changes: Adding a category select dropdown to PostForm.jsx, I'll need to change PostCard.jsx and PostDetail.jsx to display the category. Adding filter buttons to Home.jsx. Updating getPosts in api.js to send the category.

New packages: None

What I will test: 
- Posts made before categories existed show as "uncategorized" and appear under All
- The server rejects categories that arent included in the enum list
- Picking a category that has no posts shows "no posts" instead of a blank page
- Changing a post's category when editing it saves and shows the new category

Categories: Technology, lifestyle, tutorial, other. Older posts without a category will show as 'uncategorized'

### Task List

1. Create the final-project branch and project-plan.md - [2] Done
2. Install react-markdown and remark-gfm - [2] Done
3. Render the post body as Markdown in PostDetail.jsx - [2] Done
4. Add the Markdown preview to PostForm.jsx - [2] 
5. Show a plain-text preview in PostCard.jsx - [2] 
6. Add the category field to the Post schema and routes - [3] 
7. Add the category select to PostForm.jsx - [3] 
8. Show the category in PostCard.jsx and PostDetail.jsx - [3] 
9. Add the category filter to Home.jsx and update getPosts in api.js - [3] 
10. Test everything, update the README, record the video - [4]

### Questions or Risks
I am unsure about the react libraries I have to install but I will read up on them.

## AI Usage

Tools: Claude
What I used them for: Needed help figuring out what to do with activities 8 and 9 because I thought I had already done them but I didn't, so I needed to do them and I did them in reverse order so merging everything was an absolute mess. Also used claude to write my css rules for the buttons because I'm pretty good at css and I just wanted to worry about other things.
How I checked the result: Trial and error, reading the error messages in the dev tools. I still had to fix some of the css rules, they weren't perfect. I don't have claude installed on my computer or anything so the most I could do was send it screenshots of the errors and it walked me through what to check and what to fix.

## Milestone 2: Progress

Task status:

1. Create the final-project branch and project-plan.md - done
2. Install react-markdown and remark-gfm - done
3. Render the post body as Markdown in PostDetail.jsx - done
4. Add the Markdown preview to PostForm.jsx - done
5. Show a plain-text preview in PostCard.jsx - done
6. Add the category field to the Post schema and routes - done
7. Add the category select to PostForm.jsx - done
8. Show the category in PostCard.jsx and PostDetail.jsx - done
9. Add the category filter to Home.jsx and update getPosts in api.js - done
10. Test everything, update the README, record the video - not started

What works now:
- Markdown on the post page: I dont remember which commit had this 
- Markdown preview in the form: "Added markdown preview"
- Plain-text card previews: "Added plain text preview on home page"
- Category field, validation, and filter on the server: Not sure
- Category dropdown and sending it to the server: "Add dropdown to select category"
- Category filter buttons on Home: "Finished category filter buttons"

Changes to the plan:
- Added the remove-markdown package for the card previews
- My new categories are Technology, Lifestyle, Entertainment, Travel, Food, Sports, and Other. Older posts show as Uncategorized
- Activities 8 and 9 had to be brought into my branch first

Problems:
- Activities 8 & 9 were missing from my branch, so the merge had a lot of conflicts. I had to go through each one and compare the old file to the new file and select which lines I needed to keep and which ones could be overwritten
- The merge duplicated the Home component which hid every post. I removed the duplicate.
- Older posts had no category, so editing them failed validation. I changed the form so it starts on Technology for those posts.
- The merge also messed up some imports so I had to go through every file and make sure there were no missing or duplicate imports

Remaining work: Run every check and record results, write the README section, record the video, and merge final-project into main


## Final: Test Results

- A link typed in markdown is clickable -[Pass]
- Lists display correctly -[Pass]
- Editing a post keeps the formatting correct -[Pass]
- The preview updates as the user types -[Pass]
- Posts made before categories existed show as "uncategorized" and appear under All -[Pass]
- The server rejects categories that arent included in the enum list -[Pass]
- Picking a category that has no posts shows "no posts" instead of a blank page -[Pass]
- Changing a post's category when editing it saves and shows the new category -[Pass]

Known issues: None

## AI Usage
Nothing additional


