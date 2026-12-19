In this sprint, you’ll continue working on your Flash Cards project. This time you’ll focus on two main tasks:

    Generating the flashcard decks from a template.
    Implementing the carousel.

Let’s get started!

⚠ ️ The genie is out of the bottle: in the last chapter, we covered how to integrate GitHub Copilot into your workflow. But as you work through the tasks in this project, you won’t see Copilot mentioned anywhere. Should you use it?

Ultimately, it’s up to you, but for this project, we recommend writing all the code yourself and using Copilot mostly as a code reviewer and source of information. Ask it questions when you’re stuck. Ask it to help you debug things. Never accept any of its code suggestions without thoroughly understanding what they do. There are a few things you can do to help ensure that Copilot doesn't do too much.

    Make sure that inline completions are turned off.
    Set Copilot to Ask mode and keep it there (explained in the same lesson).
    Copy the copilot-instructions.md file from the task folder in the last chapter and add it to the root of your project folder.

Task 1. Opening your project in VS Code

In this part, you’ll keep working in the same project folder you used for Project 1 Part 1. Open that folder in VS Code. It already contains everything you built in Part 1, and that’s your starting point for this part.

💡 If your project folder is in your Downloads directory, we recommend moving it somewhere else before you start, since Downloads is meant for temporary files. Your desktop is fine for now.
Task 2. Setting up the scripts

    Create a js directory inside assets and create two files in it: index.js and carousel.js.
    Download the decks.js file and move it into assets/js, or create the file yourself and copy/paste the contents.
    Add a <script> tag to index.html that points to index.js. Give it type="module".
    Import the decks array into index.js. The syntax is the same as in the image gallery application.

Download: decks.js

Check your work by logging decks to the console inside index.js. Note the shape of the deck objects. This is the data you have to work with, and knowing the shape (the names of the properties and the kinds of data they store) tells you how to access and work with it.
Task 3. Render decks from the array

We’ll start with the deck cards, because that is the primary page in our application. Refer back to the tasks in the chapter on creating elements and adding them to the DOM. Don’t worry about the hash routing yet; we’ll get to that soon. 

Rendering the decks from the array is very similar to rendering images for our image gallery. You can use that code as a starting point. We don’t recommend copying/pasting the whole file. Instead, use it as a reference and for copying smaller chunks of code, like specific functions.
(3a) Rendering from the array

    Start by replacing the deck <li>s with a single template element.
    Select the template and the list elements. You can leave the deck_color_green class as a default background color. Remove all the text content.
    Create two functions: createDeckEl(item) and renderDeckEl(item). These functions do the same as the corresponding functions in our image gallery app:
        createDeckEl() clones the template, customizes it (for now, just add the deck title), and returns it.
        renderDeckEl() creates a deck element with createDeckEl() and prepends it to the deck list element.
    Iterate through the decks array with forEach(), passing it renderDeckEl as a callback.

Check your work

At this point, the decks from the array should be rendered on page load. If you run into trouble, remember to check the console for errors.
(3b) Interactivity

For now, the only interactivity we need to deal with is the delete button. When clicked, the deck should be removed from the DOM.
(3c) Deck colors

Remember when we wrote that color-mapping module? Now you can make use of it. 

    Download this colors.js file and add it to assets/js (or create the file yourself and copy/paste its contents). It contains three color-related functions you’ve written in tasks.
    Import the necessary function(s) into index.js.
    Each deck object stores its color as a hex string. Use the appropriate function to get the corresponding color name. Then use this color name to create the corresponding BEM modifier. ⇒ See Hint 1 in the toggle below

Download: colors.js
(3d) Card count

The deck objects have a cards property storing their array of cards. Get the length of this array and use it in a template literal to create the card count text.
Task 4. Routing

Use the hash routing pattern you learned in this lesson. The steps to follow will be similar, but there are a few preliminaries to handle first.

    Add a “404 Not Found” section to your HTML like the one from the image gallery. You can use the same HTML and CSS.
    Create an empty renderCarouselView(deck) function in carousel.js, export it in, and import it into index.js. You’ll fill in this function in a later step. Creating a “stub” of the function now will help you avoid errors.
    If you have a Carousel link in your header, remove it. We’ll be adding links to the decks themselves in a later step.
    Add appropriate IDs to your sections.

After these preliminaries, follow the hash routing instructions, but stop before doing the last part (i.e., the carousel). When setting up the navigation, the links should take you to #home, #home, and #about, respectively. The redundant links to the home view are acceptable. We’ll create the about view later.

Troubleshooting
If you run into issues, don’t forget to check the console for errors! One problem you’ll face is that the carousel section is not in the HTML. So, when you try to update carouselSection.style.display, you’ll get the familiar “can’t ready properties of null” error. You can simply comment this line of code out for now.

Check your work

At this point:

    The home view (i.e., the gallery) should render on page load, and whenever the URL ends in #home.
    The home view should render decks from the array, with correct colors, text, and functioning delete buttons.
    The “not found” view should render if the URL ends in anything other than #home.

Task 5. Injecting the deck into the carousel view

This carousel is similar to the image carousel, so you can use that code as a model. However, there are some important differences. The first is that our flash card carousel is a dynamic route, which means it will display cards from a different deck each time you visit. This is why the renderer function accepts a deck object as an argument, not the entire array of decks.

Here’s how we’ll tell it what deck to render:

    Add an <a> tag in your deck template, inside the <li>. Give it a class (deck__link would be appropriate) and href="#". Don’t give it any text content.
    Give it the following styles:

.deck {
  /* existing styles */
  position: relative;
}

.deck__link {
  position: absolute;
  inset: 0; 
  z-index: 1;
}

.deck__delete-btn {
  /* existing styles */
  z-index: 2;
}

    These styles (which you’ll learn how to use next sprint) make the entire deck a clickable link, while ensuring the delete button remains clickable.

    Now, on to the JavaScript. With our image carousel, we had it easy; the carousel hash was #carousel. But here, we basically need a separate carousel for each deck. We need to identify each deck somehow, which is exactly why each deck object has an id property.
    You can handle this within the function that creates the deck elements. Inside createDeckEl(), select the clone’s deck__link element and set its href to #carousel/${deckData.id}. Adjust deckData if you gave the parameter a different name. 

    Check your work

    If you click one of the decks, the URL should change to #carousel/the-deck-ID. It will take you to the 404 page for now. And if you put a breakpoint inside the deck link event listener, you should be able to see currentDeckID being set to the deck’s ID. **
    In the image carousel’s router, we had a condition checking if hash === "carousel". This won’t be sufficient.
        Now the condition needs to check if hash starts with carousel/. Note the trailing /.
        In that branch of the if block, you need to get the deck ID from the URL. You can do this with the string method split(). ⇒ See hint 2 in the toggle below
        You wrote a getDeckByID() function earlier in the sprint, and we’ve included it in the decks.js module. Use this in the router to get the deck with the matching ID.
    Pass the deck to renderCarouselView().

Check your work

Inside renderCarouselView(), log the deck parameter to the console. Go to the browser, open the console, and click one of the deck links. You should see the deck logged to the console, but you’ll still be on the home page.
Task 6. Implementing the carousel

First, copy the carousel <section> element and all its contents from carousel.html. Paste as a child of the <main> in index.html. You can delete carousel.html.

Use the image carousel code as a basis for the renderCarouselView() function. Copying and pasting the entire renderCarouselView() would be a good way to start. Here are some of the adjustments you’ll need to make.

    The parameter should be called deck, not images.
    You may have used display: flex on the carousel section. If so, then that’s what you need to set its display to when rendering the view.
    The top margin on the <main> element is different in this view, and we handled that with a modifier on the page__main-content element (we suggested page__main-content_location_carousel). Select this element in index.js, add the class when rendering the carousel view, and remove it when rendering the other views.
    You don’t need the carouselImage element. Instead, you need to select several additional elements: the section title, the card element, the card text element, and the flip button.
    Handle the card element’s color. 
        Use removeColorClasses() to remove any _color_ modifiers that are currently on the element. This will ensure a clean slate each time we render the carousel.
        Create modifiers in the CSS of the form card__carousel_color_*. You can copy and paste the deck_color_* modifiers and adjust it.
        Set the element’s color, using the hexToString() function to get the color’s name (as you did for the deck element).
    Now, let’s get the arrow buttons to switch the cards. You’ll need to update the left/right button event handlers and updateDisplay().
        In updateDisplay(), get the current card, using the currentIndex. Remember: the cards are in deck.cards.
        After that, set the text content of the card text element. Use the question property of the current card. ⇒ See hint 3 in toggle below
        Then update the arrow handlers to refer to the cards array, not images.
    Set the text content of the section title element. You can use the  getCarouselTitleString() function you created in the previous lesson.

Check your work

After this, the carousel should initially show the first card in the deck, and clicking the left/right buttons should cycle through the cards. The hover and disabled states should also be working as expected. If not, the first thing to look into is the classes and selectors that are being used.
Task 7. Implementing card flipping

Now we’re on to a task that might seem completely new, but doesn’t actually require you to use any new tools or concepts. It is all pretty basic JS and DOM manipulations. The main thing to recognize is that we need to track the current card’s “flipped status.” Here’s how we can implement it.

    Create a showingQuestion variable, right below currentIndex, and initialize it to true.
    Our design calls for the answers to be on a white background. So, create a carousel__card_color_white modifier that sets the background color to white.
    Set a click listener on the flip button. It needs to do two things:
        Negate showingQuestion (i.e., set it to true if it is false, and vice versa).
        Call updateDisplay().
    Inside updateDisplay(), add a new if..else block.
        If showingQuestion is true, set the card text to the question (like we already do) and remove the white color modifier.
        Otherwise, set the text to the answer and add the white color modifier.
    Last, we want to make sure that when we move to the next card to the left or right, we always display the question, not the answer. In the if blocks in both of those handlers, set showingQuestion to true.

Check your work
This is the last task, congratulations! You can check your work with the checklist below before submitting.

Hints

Checklist and project requirements 
Submit
Next
How was the project?
