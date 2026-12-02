# todo

## now
- [x] fake data (artists + artworks json) so i can build ui first
- [x] featured section at the top (big images, admin picks)
- [x] main feed below featured (flow view = loose grid, list view = rows)
  - [x] flow grid
  - [x] list view + make the header toggle actually work
  - [x] fade between flow and list instead of just swapping
- [x] artwork card: image, title caps, artist, [ n ] count thing
- [x] click artwork -> image slides left, details panel opens beside it, esc / x closes
  - [x] panel component (title, artist, medium, size, price, year, description)
  - [x] like / follow / inquire links in the panel (signed out for now)
  - [x] hook panel up to the feed (esc closes)
  - [x] slide animation when it opens
- [x] artist page (clickable names)
  - [x] basic page w/ name, city, their works
  - [x] bio + follow link
  - [x] open panel from here too
  - [x] artist index page (/artists) listing everyone

## later
- [ ] db (prob sqlite + prisma first)
- [ ] auth (placeholder /login page is there), browsing stays public, sign in only to like / follow / inquire
- [ ] one account type, "i'm an artist" toggle turns on artist profile + uploads
- [ ] likes + follows
- [ ] inquire button -> message to artist
- [ ] admin page to pick featured works
- [ ] artist upload form
- [x] mobile pass
  - [x] flow/list toggle on phone
  - [x] detail panel stacks under the image
  - [x] check header + featured at 360px
- [x] 404 page
- [ ] deploy somewhere
- [x] about page needs a real contact thing (placeholder email for now, swap later)
- [x] artist page: sort their works too?
- [x] keyboard focus outlines (tabbing around had nothing visible)
- [x] sort feed (newest / price)
- [x] medium filter above the feed
- [x] click price again to flip high / low
  - [x] tighten the gap between filter and sort rows
  - [x] close the open panel when the filter changes
  - [x] show how many works match
  - [x] little clear link when a filter is on
  - [x] close the open panel when sort changes too
  - [x] oldest sort too
  - [x] flow/list choice sticks too
  - [x] list rows open the panel (title is a button now)
  - [x] panel in list view sits under the row now
  - [x] remember sort + filter when going back from an artist page
  - [x] sort by most liked
  - [x] search box (title / artist)
  - [x] empty message when nothing matches
  - [x] esc clears the search box
  - [x] search medium too
  - [x] search year + city too
  - [x] prev / next artist at the bottom of artist pages
  - [x] show artist's mediums on the /artists rows
  - [x] work count under the /artists heading
  - [x] footer link back to the feed
  - [x] sort a-z by title
  - [x] click a-z again to flip to z-a

## design notes for myself
- keep it plain. off white bg, black text, grey captions, no accent colors
- no rounded pill buttons, no gradients, no shadows, no emoji
- small uppercase labels, brackets like [ 3 ]
- the art is the color, ui stays out of the way
- motion slow and smooth, nothing bouncy
