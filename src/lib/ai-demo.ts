import { parseAICommand } from "@/lib/ai";
import { initialTemplate } from "@/lib/model";

const examples = [
  "Change hero-title text to Grow your business faster",
  "Make hero-title blue",
  "Change hero-title background to #eeeeee",
  "Center align hero-title",
  "Set hero-title font size 56",
];

examples.forEach((prompt) => {
  console.log(
    prompt,
    parseAICommand(prompt, initialTemplate)
  );
});