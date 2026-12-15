# PageSwap

Welcome to PageSwap, a second-hand book shop built with React and Express. Browse the books for sale, log in, and list your own book.

Some parts of the app are not working correctly or are incomplete.

Use the checklists to keep track of where you are. You have 50 minutes to complete all sections. If you get stuck, you can move on. You may solve in any order.

**Go over the 3 sections to help finish it up!**

☐ Run the backend in /backend

```
cd backend
npm i
npm run dev
```

☐ Run the frontend in /frontend

```
cd frontend
npm i
npm run dev
```

## Bug Reports

**Bug 1**

**Description**

The book list does not load.

**Steps to reproduce**

1. Start the backend and the frontend.
2. Open `http://localhost:5173` in Chrome.
3. If the login box is showing, click "Log in". The username `reader` and password `read123` are already filled in.
4. Look at the "Books for sale" section.

**Expected result**

The 3 books are listed.

**Actual result**

The page says the books could not load, and no books are shown.

**Bug 2**

**Description**

Listing a book does not work.

**Steps to reproduce**

1. Start the backend and the frontend.
2. Open `http://localhost:5173` in Chrome.
3. If you are not logged in, log in with username `reader` and password `read123`. Refreshing the page logs you out, so log in again if you refresh.
4. Type the title "Emma" and the author "Jane Austen".
5. Click "List book".

**Expected result**

The page says "Book listed!" and the book appears in the list.

**Actual result**

An error appears and the book is not listed.

**Bug 3**

**Description**

The tests fail on GitHub.

**Steps to reproduce**

1. Open the "Actions" tab of your fork. If GitHub says workflows are not being run on this forked repository, click "I understand my workflows, go ahead and enable them".
2. Push your code to your fork on GitHub.
3. Open the "Actions" tab of your fork again.
4. Open the latest run, "CI".

**Expected result**

The run is green and every test passes.

**Actual result**

The run is red and some tests fail.
