import { mkdirSync, writeFileSync } from "node:fs";

const letter = `Dear friend,

I know today stings in a way that is hard to explain to anyone who was not there. The shame is not really about the money. It is about feeling betrayed by your own hands, in the quiet right after you pressed send. I will not pretend I have not stood exactly where you are standing.

Here is the one thing my own first mistake taught me: I was not careless, I was in a hurry, because I did not want to feel left behind. Slowness is not cowardice. It is how you stay in the game.

You are still the same careful person you were yesterday; one bad hour does not rewrite you. Eat something. Sleep. Tomorrow, we look at it together, slowly.

With you,
Me
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter, "utf8");
console.log(letter);
