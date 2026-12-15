---
trigger: always_on
description: This folder is a CodePen Pen. How to see the built result.
---

# This folder is a CodePen Pen

"oi" (https://codepen.io/editor/Barbara-Cohen/pen/01a21afc-0ac6-7f81-a09f-92d3f5929cee). The CodePen extension wrote this file and rewrites it, so changes to it are lost.

Every file saved in this folder is pushed to CodePen, and CodePen builds the Pen: Sass, TypeScript, Markdown and whatever else its blocks process. Do not install dependencies, run a build or start a local server to see the result. CodePen has already built it.

## Editing files

Edit the files in this folder; the extension pushes each save and brings back what CodePen changes. Never change the Pen's files through CodePen's API or MCP tools: not `write_files`, `edit_files`, `restore_version`, or `update_pen_blocks` (it rewrites .codepen/pen.config.json). Each of those saves a version on CodePen that this folder did not make, and the person then has to resolve a conflict. There is no need for `read_files` either: the files here are the Pen's.

## The Pen's title, description, tags and privacy

These live on CodePen, not in any file in this folder. When the person asks about this Pen's tags, title or description, they mean the ones on CodePen. Do not add `<meta>` tags, keywords or a `<title>` to the HTML for it: that changes the page, not the Pen.

Change them with CodePen's MCP tool `update_pen`, giving it this Pen's URL as `pen_id`. Read the current ones first with `get_pen`. For tags, `tags_add` and `tags_remove` change some and keep the rest; `tags` replaces them all.

If you do not have CodePen's MCP tools, search your tools for them before giving up. In VS Code the CodePen extension offers them itself, as the MCP server named "CodePen"; the person may need to start it or turn its tools on in the chat's tool picker. Without them, suggest the title, description or tags you would use and tell the person they can either set them in the Pen's settings on codepen.io (https://codepen.io/editor/Barbara-Cohen/pen/01a21afc-0ac6-7f81-a09f-92d3f5929cee) or connect CodePen's MCP server so you can: its URL is https://mcp.codepen.io/mcp, and it asks them to sign in to CodePen when it is added.

## Changing the Pen itself

What is not a file goes through CodePen's MCP tools, when you have them and they are signed in to the account that owns this Pen. These leave the files alone, so they do not conflict with the extension:

- `update_pen`: the title, description, tags, privacy (`access`, and a password for Protected), the template flag and editor settings.
- `deploy_pen` and `undeploy_pen`, `manage_collection_pens`, `manage_collaborators`.
- Reading: `get_pen`, `list_versions`, `get_build`, `preview_pen`, `get_profile` (the plan's limits).

Do not delete this Pen with `delete_pen`: the folder would be linked to nothing. When CodePen refuses a change because of the owner's plan, such as a Private Pen on the Free plan, tell the person rather than trying another way.

## How a Pen is built

- The Blocks named in .codepen/pen.config.json build the Pen. A file a Block processes switches it on: adding a .scss file turns on Sass, a .ts file TypeScript, a .md file Markdown. CodePen then changes files under .codepen/ itself, and the extension brings those changes back here, so expect them to change after a save.
- To turn a Block on, add a file it processes and save. Do not write the Block's config file first: wait until the save is `synced`, and CodePen will have created the config file where the Block reads it (Sass's is .codepen/sass.config.json). Then change that file. A config file written under a guessed name or path is ignored.
- Files with `.old.` in their name, such as `sass.config.old.json`, are backups the codepen.io editor made of files a Block replaced. They are not part of the build. Do not edit them or make new ones.
- Each page is a complete HTML document that links its own stylesheets and scripts. CodePen adds none for you. Link the source file, such as `<link rel="stylesheet" href="./style.scss">`, and CodePen points the link at the compiled file.

## Checking your work

This Pen's preview can only be seen on codepen.io by someone signed in, so your browser tools cannot open it. Do not build it yourself to look at it.

If you have CodePen's MCP tools, `preview_pen` with this Pen's URL (https://codepen.io/editor/Barbara-Cohen/pen/01a21afc-0ac6-7f81-a09f-92d3f5929cee) returns a screenshot of the built Pen and what its console logged, when those tools are signed in to the account that owns the Pen. CodePen renders it on its side, so it works though the preview is not public. Wait until .codepen-status.json has `"state": "synced"` and an `updatedAt` later than your save before calling it.

Without those tools, rely on the build result below, and ask the person to look at the preview in their editor when you need eyes on it. They already have it open there, and it reloads by itself each time a save is built.

## Build results

.codepen-status.json says where the last save is: `waiting` (about to be pushed), `pushing`, `building`, `synced`, `failed`, `conflict` or `paused`. When it is `failed`, `message` and `problems` say what went wrong and in which file. Fix that first.

## Leave alone

- .codepen-sync.json and .codepen-status.json: the extension's own records.
- Files listed in .codepenignore, and folders like .cursor, .claude and node_modules, stay on this computer and never reach CodePen.
