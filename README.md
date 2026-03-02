QUESTION NO-1
1.What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

Answer----- getElementById(). It refers to Finds one element using its id. Since id is unique, it returns only one element.
getElementsByClassName()------It refers to Finds all elements with the same class name. It can return multiple elements.
querySelector()------ It refers to Uses CSS selector and returns the first matching element.
querySelectorAll()------- It refers to Uses CSS selector and returns all matching elements.

QUESTION NO-2

2. How do you create and insert a new element into the DOM?
   
Answer----- At First I have to use document.createElement() to create an element.
And then I have to use appendChild() to add it inside a parent element.

QUESTION NO-3

3. What is Event Bubbling? How does it work?

Answer----- For my point of view Event Bubbling means when an event happens on an element, it first runs on that element and then moves upward to its parent elements.

QUESTION NO-4

4. What is Event Delegation in JavaScript? Why is it useful?

Answer----- Event Delegation means adding an event listener to a parent element instead of adding it to each child separately.
Basically for less code ,works for dynamically added elements, better performance , so instead of adding event to many buttons etc.

QUESTION NO-5

5. What is the difference between preventDefault() and stopPropagation()?
   
Answer----- 1. preventDefault()---- It uses to stops the browser’s default behavior.
2. stopPropagation() ------ It uses to stops the event from moving up to parent elements.