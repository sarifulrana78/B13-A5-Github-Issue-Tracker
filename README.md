 
    - 1️⃣ What is the difference between var, let, and const?
      Answer-
       var:The old-school way. It’s a bit   messy because we can redeclare it and it leaks out of where it’s supposed to stay. Most devs avoid it now.

       let:The modern replacement for var. Using this when we know the value is going to change later (like a score in a game or a counter).
        
       const:Using this for things that should never change. If we try to reassign it, JavaScript will stop it. It’s the safest bet—use it by default unless we know the value needs to change.

    - 2️⃣ What is the spread operator (...)?
      Think of this as unpacking a suitcase. If we have an array (a list), the three dots ... take everything out of that list and spread them out individually.

    - 3️⃣ What is the difference between map(), filter(), and forEach()?
    Answer:
    These are all ways to loop through a list, but they have different "personalities":

     forEach(): It’s just a basic loop. It goes through every item, does something (like printing it), and then leaves. It doesn’t give  anything back.

    map(): It’s like a factory line. It takes  list, performs a specific action on every single item, and hands  back a brand new list with the transformed items.

    filter(): Just like a coffee filter. It looks at the list, keeps the items that pass a "test" (like "only numbers bigger than 10"), and gives  the new list with only those winners.

    - 4️⃣ What is an arrow function?
    Answer:
    This is just a sleek, modern way to write functions.

     Instead of typing the word function every single time, we use a "fat arrow" =>. It’s shorter to write and looks much cleaner. Plus, it handles the this keyword a bit more predictably, which saves us from a lot of headaches in bigger projects.

    - 5️⃣ What are template literals?
    Answer:
    This is a "fill-in-the-blanks" tool.

    Old way: You had to glue pieces of a sentence together using + signs. It was like a ransom note made of cut-out magazine letters.

    New way: You write the whole sentence naturally and just put ${} where the variable goes.

   Example: `My name is ${name}` instead of "My name is " + name.
    


